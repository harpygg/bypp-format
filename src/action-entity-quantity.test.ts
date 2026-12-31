import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV50Schema } from "./schemas/bypp.v50.schema";
import { BeyondPaperV51Schema } from "./schemas/bypp.v51.schema";

/**
 * v51: an action says how many of an item it gives or takes. The Fighter's
 * "Starting equipment" gives a Longbow and 20 Arrows, "Purchase" as many
 * Arrows as the player answers.
 */

const PROMPTED =
  '<p><span data-variable="system-action-prompt-quantity">$?Quantity</span></p>';

const line = (entityUid: string, quantity?: unknown) => ({
  kind: "add",
  variableUid: "system-inventory",
  entityUids: [entityUid],
  ...(quantity === undefined ? {} : { quantity }),
});

/** The same action, its Arrows counted or not, at its top and in an outcome. */
const equipment = (twenty?: string, prompted?: string) => {
  const entityLists = [line("longbow"), line("arrow", twenty)];
  return {
    uid: "equipment",
    entityLists,
    log: "<p>Ready.</p>",
    prompts: [{ key: "quantity", label: "Quantity", kind: "number" }],
    zone: {
      entityLists,
      outcomes: [
        {
          label: { en: "Lucky" },
          kind: "always",
          zone: {
            log: "<p>More!</p>",
            outcomes: [
              {
                kind: "otherwise",
                zone: { entityLists: [line("arrow", prompted)] },
              },
            ],
          },
        },
      ],
    },
  };
};

const document = (version: number, action: object) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-12-31T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  variables: [
    { ...action, type: "roll", name: "Equipment", datasetsUids: [] },
    { uid: "xp", type: "number", name: "XP", datasetsUids: [] },
  ],
  entities: [
    {
      uid: "fighter",
      type: "aspect",
      name: "Fighter",
      actions: [{ ...action, label: { en: "Equipment" } }],
    },
  ],
});

const counted = equipment("20", PROMPTED);

describe("v51 quantity", () => {
  it("is carried by a sheet's action and an entity's own, in every outcome", () => {
    const { variables, entities } = BeyondPaperV51Schema.parse(
      document(51, counted),
    );
    expect(variables[0]).toMatchObject(counted);
    expect(entities[0].actions[0]).toMatchObject(counted);
  });

  it("is absent unless written", () => {
    const parsed = BeyondPaperV51Schema.parse(document(51, equipment()));
    expect(JSON.stringify(parsed)).not.toContain('"quantity":');
  });

  it.each([["a number", 20], ["null", null]])(
    "is a formula, so it refuses %s",
    (_, quantity) => {
      const action = { uid: "a", entityLists: [line("arrow", quantity)] };
      expect(
        BeyondPaperV51Schema.safeParse(document(51, action)).success,
      ).toBe(false);
    },
  );
});

describe("v50 ↔ v51", () => {
  it("v50 → v51 counts nothing", () => {
    const up = migrate(document(50, equipment()), 51);
    expect(BeyondPaperV51Schema.parse(up)).toEqual({
      ...BeyondPaperV50Schema.parse(document(50, equipment())),
      version: 51,
    });
  });

  it("v51 → v50 takes it off every line, and only it", () => {
    const down = migrate(document(51, counted), 50);
    expect(JSON.stringify(down)).not.toContain('"quantity":');
    expect(down).toEqual(
      BeyondPaperV50Schema.parse(document(50, equipment())),
    );
  });

  it("v51 → v50 adds no empty section to an action without lines", () => {
    const plain = { uid: "a", log: "<p>Hello.</p>" };
    const down = migrate(document(51, plain), 50);
    expect(down).toEqual(BeyondPaperV50Schema.parse(document(50, plain)));
  });
});
