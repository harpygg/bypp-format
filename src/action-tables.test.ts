import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV44Schema } from "./schemas/bypp.v44.schema";
import { BeyondPaperV47Schema } from "./schemas/bypp.v47.schema";
import { BeyondPaperV48Schema } from "./schemas/bypp.v48.schema";

/**
 * v48 lets an action roll a random table, at its top and in any outcome: the
 * Spell rolls its 1d20; its "Fumble" rolls "Magical mishaps", and a row whose
 * key is `sanity-loss` leads further, to a table of its own.
 */

const mishaps = { key: "tbl", label: "Mishap", randomTableUid: "mishaps" };
const omens = { key: "omen", label: "", randomTableUid: "omens" };
const cast = { key: "cast", label: "Cast", diceFormula: "<p>1d20</p>" };
const loss = { key: "loss", label: "Loss", diceFormula: "<p>1d4</p>" };
const drawnKey =
  '<p><span data-variable="system-action-table-row-key-tbl">$Key</span></p>';
const update = { variableUid: "sanity", formula: "<p>2</p>" };
const requirement = {
  left: drawnKey,
  comparator: "eq",
  right: '<p>"sanity-loss"</p>',
  hidden: true,
};

/** The same tree with its tables, or as v47 can say it: without, all else kept. */
const zoneOf = (withTables: boolean) => {
  const table = (value: object) => (withTables ? { table: value } : {});
  return {
    roll: cast,
    ...table(omens),
    log: "<p>Cast</p>",
    outcomes: [
      {
        label: { en: "Fumble", fr: "Maladresse" },
        kind: "always",
        zone: {
          ...table(mishaps),
          updates: [update],
          outcomes: [
            {
              label: { en: "Sanity" },
              kind: "requirements",
              requirements: [requirement],
              zone: {
                roll: loss,
                ...table(omens),
                outcomes: [
                  { kind: "always", zone: { ...table(mishaps), log: "<p>!</p>" } },
                ],
              },
            },
            { kind: "otherwise", zone: {} },
          ],
        },
      },
    ],
  };
};

const spell = (zone?: object) => ({
  uid: "spell",
  name: "Spell",
  datasetsUids: [],
  type: "roll",
  diceFormula: cast.diceFormula,
  rolls: [cast],
  log: "<p>Cast</p>",
  ...(zone ? { zone } : {}),
});

const wand = (zone?: object) => ({
  uid: "wand",
  type: "item",
  name: "Wand",
  actions: [
    { uid: "zap", label: { en: "Zap" }, rolls: [cast], ...(zone ? { zone } : {}) },
  ],
});

const tableOf = (withKey: boolean) => ({
  uid: "mishaps",
  title: "Magical mishaps",
  diceFormula: "1d20",
  rows: [
    {
      uid: "r1",
      range: 2,
      content: "You see $1",
      randomTableRefs: { $1: "omens" },
      ...(withKey ? { key: "sanity-loss" } : {}),
    },
    { uid: "r2", range: 1, content: "Nothing" },
  ],
});

const document = (version: number, content: object) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  ...content,
});

const whole = document(48, {
  variables: [spell(zoneOf(true))],
  entities: [wand(zoneOf(true))],
  randomTables: [tableOf(true)],
});

describe("v48 action tables", () => {
  it("an action and an entity's own action roll tables, at any depth", () => {
    const parsed = BeyondPaperV48Schema.parse(whole);
    expect(parsed.variables[0]).toEqual(spell(zoneOf(true)));
    expect(parsed.entities[0]?.actions[0]?.zone).toEqual(zoneOf(true));
  });

  it("a row has a key, or none", () => {
    const [table] = BeyondPaperV48Schema.parse(whole).randomTables;
    expect(table).toEqual(tableOf(true));
    expect(table?.rows[1]).not.toHaveProperty("key");
  });

  it.each(["key", "label", "randomTableUid"])(
    "refuses a table without its %s",
    (field) => {
      const { [field]: _missing, ...table } = mishaps as Record<string, string>;
      const doc = document(48, { variables: [spell({ table })] });
      expect(BeyondPaperV48Schema.safeParse(doc).success).toBe(false);
    },
  );

  it("v48 → v47 drops every table and every key, and nothing else", () => {
    const inV47 = BeyondPaperV47Schema.parse(
      document(47, {
        variables: [spell(zoneOf(false))],
        entities: [wand(zoneOf(false))],
        randomTables: [tableOf(false)],
      }),
    );
    // Not parsed: a strict look at what the migrator itself writes.
    expect(migrate(whole, 47)).toEqual(inV47);
  });

  it("v48 → v47 leaves no zone behind an action that only rolls a table", () => {
    const written = { roll: cast, table: mishaps, log: "<p>Cast</p>" };
    for (const zone of [written, { table: mishaps }]) {
      const doc = { variables: [spell(zone)], entities: [wand(zone)] };
      const down = BeyondPaperV47Schema.parse(migrate(document(48, doc), 47));
      expect(down.variables[0]).toEqual(spell());
      expect(down.entities[0]?.actions[0]).not.toHaveProperty("zone");
    }
  });

  it("v48 → v47 adds no zone to an action that has none", () => {
    const down = BeyondPaperV47Schema.parse(
      migrate(document(48, { variables: [spell()], entities: [wand()] }), 47),
    );
    expect(down.variables[0]).not.toHaveProperty("zone");
    expect(down.entities[0]?.actions[0]).not.toHaveProperty("zone");
  });

  it("v48 → v44 keeps the top written flat", () => {
    const [variable] = BeyondPaperV44Schema.parse(migrate(whole, 44)).variables;
    expect(variable).toEqual(spell());
  });

  it("v47 → v48 keeps an action's outcomes and invents no table nor key", () => {
    const up = BeyondPaperV48Schema.parse(
      migrate(
        document(47, {
          variables: [spell(zoneOf(false))],
          randomTables: [tableOf(false)],
        }),
        48,
      ),
    );
    expect(up.variables[0]).toEqual(spell(zoneOf(false)));
    expect(up.randomTables[0]).toEqual(tableOf(false));
  });
});
