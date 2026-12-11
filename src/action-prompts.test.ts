import { describe, expect, it } from "vitest";
import { migrate } from "./migrations";
import { BeyondPaperV43Schema } from "./schemas/bypp.v43.schema";
import { BeyondPaperV44Schema } from "./schemas/bypp.v44.schema";

/**
 * v44 lets an action ask before it rolls: the Sword asks "One hand" or "Two
 * hands", the Attack asks for advantage, the Check for a modifier, the Shout
 * for its words.
 */

const document = (
  variables: unknown[],
  entities: unknown[],
  version: number,
) => ({
  version,
  format: "bypp",
  name: "Test Bundle",
  exportedAt: "2026-03-22T12:00:00.000Z",
  bundleVersion: "1.0.0",
  license: "CC-BY",
  licenseVersion: "4.0",
  attribution: { authorName: "Alice" },
  variables,
  entities,
});

const grip = {
  key: "grip",
  label: "Grip",
  kind: "choice",
  options: [
    { key: "one-hand", label: "One hand" },
    { key: "two-hands", label: "Two hands" },
  ],
};
const prompts = [
  grip,
  { key: "advantage", label: "Advantage", kind: "boolean", defaultBoolean: false },
  { key: "modifier", label: "Modifier", kind: "number", defaultNumber: -2 },
  { key: "words", label: "Words", kind: "text", defaultValue: "Charge!" },
];

const sword = (actionPrompts: unknown[]) => ({
  uid: "sword-strike",
  name: "Strike",
  datasetsUids: [],
  type: "roll",
  diceFormula: '<p>IF(<span data-variable="system-action-prompt-grip">$?Grip</span> = "two-hands", "1d10", "1d8")</p>',
  prompts: actionPrompts,
});

const mushroom = (actionPrompts: unknown[]) => ({
  uid: "mushroom",
  type: "item",
  name: "Mushroom",
  modes: [],
  isArchived: false,
  pagesOrder: [],
  tagsUid: [],
  actions: [
    {
      uid: "eat",
      label: { en: "Eat" },
      diceFormula: "<p>1d6</p>",
      prompts: actionPrompts,
    },
  ],
});

describe("v44 prompts", () => {
  it("an action and an entity's own action carry every kind of prompt", () => {
    const parsed = BeyondPaperV44Schema.parse(
      document([sword(prompts)], [mushroom(prompts)], 44),
    );
    const [strike] = parsed.variables;
    expect(strike?.type === "roll" ? strike.prompts : null).toEqual(prompts);
    expect(parsed.entities[0]?.actions[0]?.prompts).toEqual(prompts);
  });

  it("an action that asks nothing leaves prompts out", () => {
    const { prompts: _prompts, ...plain } = sword([]);
    const [strike] = BeyondPaperV44Schema.parse(document([plain], [], 44))
      .variables;
    expect(strike?.type === "roll" ? strike.prompts : null).toBeUndefined();
  });

  it.each(["Two hands", "two_hands", "two-", "-two", "two--hands", "épée", ""])(
    "refuses %j as an option's key: a formula could not match it",
    (key) => {
      const bad = { ...grip, options: [{ key, label: "Two hands" }] };
      expect(
        BeyondPaperV44Schema.safeParse(document([sword([bad])], [], 44))
          .success,
      ).toBe(false);
    },
  );

  it("refuses a prompt without a key", () => {
    expect(
      BeyondPaperV44Schema.safeParse(
        document([sword([{ ...grip, key: "" }])], [], 44),
      ).success,
    ).toBe(false);
  });

  it("v43 → v44 asks nothing", () => {
    const { prompts: _prompts, ...plain } = sword([]);
    const up = migrate(document([plain], [], 43), 44);
    expect(BeyondPaperV44Schema.parse(up).variables[0]).not.toHaveProperty(
      "prompts",
    );
  });

  it("v44 → v43 drops the prompts and keeps the formulas reading them", () => {
    const down = BeyondPaperV43Schema.parse(
      migrate(document([sword(prompts)], [mushroom(prompts)], 44), 43),
    );
    const [strike] = down.variables;
    expect(strike).not.toHaveProperty("prompts");
    expect(strike?.type === "roll" ? strike.diceFormula : "").toContain(
      "system-action-prompt-grip",
    );
    expect(down.entities[0]?.actions[0]).not.toHaveProperty("prompts");
  });
});
