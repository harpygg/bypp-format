import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV45Schema } from "./schemas/bypp.v45.schema";
import { BeyondPaperV46Schema } from "./schemas/bypp.v46.schema";

/** v46: a big number may hide its maximum, "12" rather than "12 / 20". */

const hitPoints = {
  uid: "hp",
  name: "Hit Points",
  area: { width: 80, height: 80 },
  type: "bigNumber",
  variableUid: "hit-points",
  max: 20,
};

const document = (widgets: unknown[], version: number) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  widgets,
});

describe("v46 big number's maximum", () => {
  it.each([true, false])("carries showMax: %s", (showMax) => {
    const widget = { ...hitPoints, showMax };
    expect(
      BeyondPaperV46Schema.parse(document([widget], 46)).widgets[0],
    ).toMatchObject({ max: 20, showMax });
  });

  it("v45 → v46 leaves it out, so the maximum shows", () => {
    const up = migrate(document([hitPoints], 45), 46);
    expect(BeyondPaperV46Schema.parse(up).widgets[0]).not.toHaveProperty(
      "showMax",
    );
  });

  it("v46 → v45 drops it and keeps the maximum itself", () => {
    const down = migrate(document([{ ...hitPoints, showMax: false }], 46), 45);
    expect(down).not.toHaveProperty("widgets.0.showMax");
    expect(BeyondPaperV45Schema.parse(down).widgets[0]).toMatchObject({
      type: "bigNumber",
      max: 20,
    });
  });
});
