import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV39Schema } from "./schemas/bypp.v39.schema";
import { BeyondPaperV40Schema } from "./schemas/bypp.v40.schema";

/**
 * What a bundle shows in play (v40): the preset's « Combat », HP as a bar on
 * its own lane and AC on the portrait's top-left arc; and what v39 keeps.
 */

const base = (version: number) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
});

const hpBar = {
  uid: "hp-bar",
  name: "Hit Points",
  type: "bar",
  variableUid: "hp",
  slot: { kind: "lane", laneUid: "combat-lane", weight: 10 },
};
const acValue = {
  uid: "ac-value",
  name: "Armor Class",
  type: "bigNumber",
  variableUid: "ac",
  slot: { kind: "portrait", place: "top-left", weight: 10, audience: "all" },
};
const combat = {
  uid: "combat",
  name: "Combat",
  targets: ["character"],
  lanes: [{ uid: "combat-lane", weight: 10 }],
  widgetUids: ["hp-bar", "ac-value"],
};
const v40 = {
  ...base(40),
  attributesSets: [combat],
  widgets: [hpBar, acValue],
};

describe("attributes sets (v40)", () => {
  it("keeps a set, its lanes and its widgets' slots", () => {
    const parsed = BeyondPaperV40Schema.parse(v40);
    expect(parsed.attributesSets[0]).toMatchObject(combat);
    expect(parsed.widgets.map(({ slot }) => slot)).toEqual([
      hpBar.slot,
      acValue.slot,
    ]);
  });

  it("reads a slot of a kind it doesn't know: a reader skips it", () => {
    const parsed = BeyondPaperV40Schema.parse({
      ...v40,
      widgets: [{ ...hpBar, slot: { kind: "aura", weight: 1 } }],
    });
    expect(parsed.widgets[0]?.slot?.kind).toBe("aura");
  });

  it("goes down to v39 without its sets nor their widgets", () => {
    const sheetWidget = { uid: "str", name: "Strength", type: "bigNumber", variableUid: "str" };
    const v39 = BeyondPaperV39Schema.parse(
      migrate(
        structuredClone({ ...v40, widgets: [...v40.widgets, sheetWidget] }),
        39,
      ),
    );
    expect(v39.widgets.map(({ uid }) => uid)).toEqual(["str"]);
    expect(v39).not.toHaveProperty("attributesSets");
  });

  it("comes up from v39 without a dataset's lanes: dropped, not turned into a set", () => {
    const laneWidget = {
      uid: "hp-lane",
      name: "Hit Points",
      type: "bar",
      variableUid: "hp",
      lane: { index: 0, weight: 0 },
    };
    const v39 = {
      ...base(39),
      datasets: [
        {
          uid: "character",
          name: "Character",
          targets: ["character"],
          laneWidgetUids: ["hp-lane"],
        },
      ],
      widgets: [
        laneWidget,
        { uid: "str", name: "Strength", type: "bigNumber", variableUid: "str" },
      ],
    };
    const up = BeyondPaperV40Schema.parse(migrate(structuredClone(v39), 40));
    expect(up.widgets.map(({ uid }) => uid)).toEqual(["str"]);
    expect(up.datasets[0]).not.toHaveProperty("laneWidgetUids");
    expect(up.attributesSets).toEqual([]);
  });
});
