import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV33Schema } from "./schemas/bypp.v33.schema";
import { BeyondPaperV34Schema } from "./schemas/bypp.v34.schema";

/**
 * v34 lets an entity name its own icon and that icon's tint, drawn when it has
 * no image: the blade of Blinchester's lightning, orange.
 */

const document = (entities: unknown[], version: number) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  entities,
});

const blade = {
  uid: "blade",
  type: "item",
  name: "Blade of Blinchester",
  subtypeUid: "weapons",
};

describe("entity icons (v34)", () => {
  it("parses an entity naming its icon and tint", () => {
    const parsed = BeyondPaperV34Schema.parse(
      document([{ ...blade, icon: "bolt-lightning", hue: 30 }], 34),
    );
    expect(parsed.entities[0]).toMatchObject({
      icon: "bolt-lightning",
      hue: 30,
    });
  });

  it("parses an entity with neither, as every v33 one", () => {
    const parsed = BeyondPaperV34Schema.parse(document([blade], 34));
    expect(parsed.entities[0]).not.toHaveProperty("icon");
    expect(parsed.entities[0]).not.toHaveProperty("hue");
  });

  it("takes a null hue for the reader's default colour", () => {
    const parsed = BeyondPaperV34Schema.parse(
      document([{ ...blade, icon: "bolt-lightning", hue: null }], 34),
    );
    expect(parsed.entities[0]?.hue).toBeNull();
  });

  it("keeps a tint of 0, a hue and not its absence", () => {
    const parsed = BeyondPaperV34Schema.parse(
      document([{ ...blade, hue: 0 }], 34),
    );
    expect(parsed.entities[0]?.hue).toBe(0);
  });

  it("upgrades a v33 entity without synthesizing an icon", () => {
    const upgraded = BeyondPaperV34Schema.parse(
      migrate(document([blade], 33), 34),
    );
    expect(upgraded.version).toBe(34);
    expect(upgraded.entities[0]).not.toHaveProperty("icon");
    expect(upgraded.entities[0]).not.toHaveProperty("hue");
  });

  it("drops icon and tint going back to v33, and keeps the entity", () => {
    const downgraded = BeyondPaperV33Schema.parse(
      migrate(
        document([{ ...blade, icon: "bolt-lightning", hue: 30 }], 34),
        33,
      ),
    );
    expect(downgraded.version).toBe(33);
    expect(downgraded.entities).toHaveLength(1);
    expect(downgraded.entities[0]).not.toHaveProperty("icon");
    expect(downgraded.entities[0]).not.toHaveProperty("hue");
  });
});
