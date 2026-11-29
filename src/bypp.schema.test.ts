import { describe, it, expect } from "vitest";
import { BeyondPaperSchema, type BeyondPaper } from "./bypp.schema";
import { BeyondPaperV32Schema } from "./schemas/bypp.v32.schema";
import { BeyondPaperV37Schema } from "./schemas/bypp.v37.schema";
import { isByppIconName } from "./icons";

describe("BeyondPaperSchema", () => {
  const validMinimal: BeyondPaper = {
    version: 39,
    format: "bypp",
    name: "Test Bundle",
    exportedAt: "2026-03-22T12:00:00.000Z",
    bundleVersion: "1.0.0",
    license: "CC-BY",
    licenseVersion: "4.0",
    attribution: { authorName: "Alice" },
    requires: [],
    dialects: [],
    entities: [],
    pages: [],
    chunks: [],
    datasets: [],
    variables: [],
    widgets: [],
    sheets: [],
    dataTables: [],
    randomTables: [],
    tags: [],
    tagCategories: [],
    scenes: [],
    sceneMaps: [],
    sceneBackgrounds: [],
    assets: [],
  };

  it("parses a valid minimal bundle", () => {
    const result = BeyondPaperSchema.safeParse(validMinimal);
    expect(result.success).toBe(true);
  });

  it("parses a bundle that omits every content array", () => {
    const result = BeyondPaperSchema.safeParse({
      version: 39,
      format: "bypp",
      name: "Empty Bundle",
      exportedAt: "2026-03-22T12:00:00.000Z",
      bundleVersion: "1.0.0",
      license: "CC-BY",
      licenseVersion: "4.0",
      attribution: { authorName: "Alice" },
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.entities).toEqual([]);
      expect(result.data.assets).toEqual([]);
      expect(result.data.sceneMaps).toEqual([]);
    }
  });

  it("rejects invalid version", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      version: 99,
    });
    expect(result.success).toBe(false);
  });

  it("rejects invalid format", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      format: "pdf",
    });
    expect(result.success).toBe(false);
  });

  it("parses a bundle with entities of various types", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      entities: [
        {
          uid: "entity-1",
          type: "character",
          name: "Gandalf",
          displayName: "Gandalf the Grey",
          description: "A wizard",
          tagsUid: ["tag-1"],
          pagesOrder: ["page-1"],
          sheetOverrides: { "ds-1": "sheet-1" },
        },
        {
          uid: "entity-3",
          type: "place",
          name: "Rivendell",
          displayName: "Imladris",
          description: "The Last Homely House",
          pagesOrder: ["page-2"],
          scenesUids: ["scene-1"],
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("parses a group entity with populated ranks + charactersUids", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      entities: [
        {
          uid: "entity-2",
          type: "group",
          name: "The Fellowship",
          ranks: [
            {
              label: "Leader",
              characters: [{ entityUid: "entity-1", label: "Gandalf" }],
            },
            {
              label: "Members",
              characters: [
                { entityUid: "entity-3", label: "Frodo" },
                { entityUid: "entity-4", label: "Sam" },
              ],
            },
          ],
          charactersUids: ["entity-1", "entity-3", "entity-4"],
        },
      ],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      const group = result.data.entities[0];
      expect(group.type).toBe("group");
      if (group.type === "group") {
        expect(group.ranks).toHaveLength(2);
        expect(group.charactersUids).toEqual([
          "entity-1",
          "entity-3",
          "entity-4",
        ]);
      }
    }
  });

  it("parses an entity that omits every optional / defaulted field", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      entities: [
        // displayName, description, tagsUid, pagesOrder, isArchived,
        // sheetOverrides, scenesUids, ranks, charactersUids all omitted.
        { uid: "entity-1", type: "character", name: "Bare" },
        { uid: "entity-2", type: "group", name: "Empty group" },
        { uid: "entity-3", type: "place", name: "Empty place" },
      ],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      const character = result.data.entities[0];
      expect(character.isArchived).toBe(false);
      expect(character.tagsUid).toEqual([]);
      expect(character.pagesOrder).toEqual([]);

      const group = result.data.entities[1];
      if (group.type === "group") {
        expect(group.ranks).toEqual([]);
        expect(group.charactersUids).toEqual([]);
      }

      const place = result.data.entities[2];
      if (place.type === "place") {
        expect(place.scenesUids).toEqual([]);
      }
    }
  });

  it("parses chunks of all types", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      chunks: [
        {
          uid: "c-1",
          type: "text",
          content: "<p>Hello world</p>",
          mentionedEntitiesUids: ["entity-1"],
        },
        {
          uid: "c-2",
          type: "text",
          content: "<p>Resolved against entity-1</p>",
          wrappedInEntityUid: "entity-1",
        },
        {
          uid: "c-3",
          type: "gallery",
          assetUids: ["asset-1", "asset-2"],
        },
        {
          uid: "c-4",
          type: "random",
          randomTableUid: "rt-1",
          folded: true,
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("parses random tables with placeholder-mapped nested refs and a dice formula override (v7)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      randomTables: [
        {
          uid: "rt-1",
          title: "Encounter",
          diceFormula: "2d6",
          rows: [
            { uid: "row-1", range: 2, content: "Goblins" },
            {
              uid: "row-2",
              range: 1,
              content: "You find $weapon next to $loot",
              randomTableRefs: { $weapon: "rt-2", $loot: "rt-3" },
            },
          ],
        },
        // diceFormula omitted -> reader derives it.
        { uid: "rt-2", title: "Weapons", rows: [] },
        { uid: "rt-3", title: "Loot", rows: [] },
      ],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.randomTables[0].diceFormula).toBe("2d6");
      expect(result.data.randomTables[0].rows[1].randomTableRefs).toEqual({
        $weapon: "rt-2",
        $loot: "rt-3",
      });
      expect(result.data.randomTables[1].diceFormula).toBeUndefined();
    }
  });

  it("parses variables of all types", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      variables: [
        { uid: "v-1", name: "HP", type: "number", datasetsUids: ["ds-1"] },
        {
          uid: "v-2",
          name: "Bio",
          type: "text",
          datasetsUids: ["ds-1"],
          maxChars: 500,
        },
        {
          uid: "v-3",
          name: "Alive",
          type: "boolean",
          datasetsUids: ["ds-1"],
          defaultValue: true,
        },
        {
          uid: "v-4",
          name: "Class",
          type: "choice",
          datasetsUids: ["ds-1"],
          options: [{ uid: "opt-1", label: { en: "Wizard", fr: "Magicien" } }],
          isMultiple: false,
        },
        {
          uid: "v-5",
          name: "Total",
          type: "formula",
          datasetsUids: ["ds-1"],
          formula: "HP + 10",
        },
        {
          uid: "v-6",
          name: "Attack",
          type: "roll",
          datasetsUids: ["ds-1"],
          diceFormula: "1d20+5",
        },
        {
          uid: "v-7",
          name: "Portrait",
          type: "image",
          datasetsUids: ["ds-1"],
        },
        {
          uid: "v-8",
          name: "Race speed",
          type: "dataTableDirectLookup",
          datasetsUids: ["ds-1"],
          dataTableUid: "dt-1",
          columnUid: "col-1",
          rowUids: ["row-1", "row-2"],
          multiAggregator: "sum",
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("parses assets of all types", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      assets: [
        {
          uid: "a-1",
          name: "Map",
          type: "image",
          dimensions: { width: 1920, height: 1080 },
          originalUrl: "https://example.com/map.jpg",
        },
        {
          uid: "a-2",
          name: "Intro",
          type: "video",
          dimensions: { width: 1280, height: 720 },
          videoUrl: "https://example.com/intro.mp4",
        },
        {
          uid: "a-3",
          name: "Theme",
          type: "audio",
          audioUrl: "https://example.com/theme.mp3",
          audioDurationSeconds: 180,
          audioExt: "mp3",
        },
        {
          uid: "a-4",
          name: "YouTube Track",
          type: "audio-external",
          provider: "youtube",
          externalId: "abc123",
          thumbnailUrl: "https://example.com/thumb.jpg",
          durationSeconds: 240,
        },
        {
          uid: "a-5",
          name: "Character Art",
          type: "entity",
          entityUid: "entity-1",
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("parses scene maps with grid data and the sourceFormat annotation", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      sceneMaps: [
        {
          uid: "sm-1",
          name: "Dungeon Level 1",
          type: "customImage",
          grid: {
            type: "square",
            size: 70,
            sizeInUnit: 5,
            measureUnit: "ft",
            lineWidth: 1,
            color: "#333333",
            offset: { x: 0, z: 0 },
          },
          originalUrl: "https://example.com/dungeon.jpg",
          sourceFormat: "dd2vtt",
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("parses widgets of all types, including entityImage (v5)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [
        { uid: "w-1", name: "w-1", type: "empty" },
        {
          uid: "w-2",
          name: "w-2",
          type: "bigNumber",
          variableUid: "v-1",
          unit: "hp",
        },
        { uid: "w-3", name: "w-3", type: "plainText", variableUid: "v-2" },
        { uid: "w-4", name: "w-4", type: "toggle", variableUid: "v-3" },
        { uid: "w-5", name: "w-5", type: "bulletList", variableUid: "v-4" },
        { uid: "w-6", name: "w-6", type: "inlineList", variableUid: "v-4" },
        { uid: "w-7", name: "w-7", type: "pips", variableUid: "v-1", max: 3 },
        {
          uid: "w-8",
          name: "w-8",
          type: "bar",
          variableUid: "v-1",
          orientation: "ltr",
        },
        {
          uid: "w-9",
          name: "w-9",
          type: "entityImage",
          formatSlug: "closeup",
          objectFit: "cover",
        },
        // thumbnail rendition + a different object-fit.
        {
          uid: "w-9b",
          name: "w-9b",
          type: "entityImage",
          formatSlug: "thumbnail",
          objectFit: "contain",
        },
        // entityImage with no rendering hints — reader picks defaults.
        { uid: "w-10", name: "w-10", type: "entityImage" },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects a widget with an unknown type", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [{ uid: "w-1", name: "w-1", type: "hologram" }],
    });
    expect(result.success).toBe(false);
  });

  it("rejects an entityImage widget with an out-of-set formatSlug", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [
        { uid: "w-1", name: "w-1", type: "entityImage", formatSlug: "thumb" },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects an entityImage widget with an invalid objectFit", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [
        { uid: "w-1", name: "w-1", type: "entityImage", objectFit: "stretch" },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects an entity with a non-url image URL", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      entities: [
        {
          uid: "e-1",
          type: "character",
          name: "BadUrl",
          originalUrl: "not a url",
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects an audio-external asset that uses the legacy youtubeVideoId field", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      assets: [
        {
          uid: "a-1",
          name: "Old shape",
          type: "audio-external",
          youtubeVideoId: "abc",
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  // ─── v8 style additions (border + background + sheet cascade) ──────────

  it("parses a widget whose style carries border + a background image (v8)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [
        {
          uid: "w-1",
          name: "w-1",
          type: "empty",
          style: {
            color: "black",
            borderWidth: 2,
            borderStyle: "solid",
            borderColor: "#fff",
            borderRadius: "8px",
            background: { assetUid: "a-bg", objectFit: "contain" },
          },
        },
      ],
      assets: [
        {
          uid: "a-bg",
          name: "bg",
          type: "image",
          dimensions: { width: 100, height: 100 },
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects a background with an invalid objectFit (v8)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [
        {
          uid: "w-1",
          name: "w-1",
          type: "empty",
          style: { background: { assetUid: "a", objectFit: "stretch" } },
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("parses a sheet carrying a style cascade (v8)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      sheets: [
        {
          uid: "s-1",
          widgetUids: [],
          styles: {
            global: { color: "black" },
            bigNumber: { fontScale: 2 },
          },
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  // ─── v9 wheel widget ──────────────────────────────────────────────────

  it("parses a wheel widget (values are derived from the bound variable) (v9)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [
        {
          uid: "w-1",
          name: "w-1",
          type: "wheel",
          variableUid: "v-1",
          readingPosition: "right",
          labelOrientation: "radial",
          radius: 0.8,
        },
        // Rendering hints all optional.
        { uid: "w-2", name: "w-2", type: "wheel", variableUid: "v-2" },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("parses number variables with min/max/step (v9)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      variables: [
        {
          uid: "v-1",
          name: "HP",
          type: "number",
          datasetsUids: [],
          min: 1,
          max: 20,
          step: 1,
        },
        {
          uid: "v-2",
          name: "AC",
          type: "number",
          datasetsUids: [],
          defaultValue: 10,
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects a number variable whose max is not numeric (v9)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      variables: [
        { uid: "v-1", name: "HP", type: "number", datasetsUids: [], max: "20" },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("parses a cascading style rotation on a widget and a sheet target (v9)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [
        { uid: "w-1", name: "w-1", type: "empty", style: { rotation: 45 } },
      ],
      sheets: [
        {
          uid: "s-1",
          widgetUids: [],
          styles: { global: { rotation: -90 }, bigNumber: { color: "red" } },
        },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects a non-numeric style rotation (v9)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      widgets: [
        {
          uid: "w-1",
          name: "w-1",
          type: "empty",
          style: { rotation: "45deg" },
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  // ─── v13 per-file credit ──────────────────────────────────────────────
  // Read against the frozen v32 schema: v33 replaced it with `artistCredit`
  // (see `artists.test.ts`).

  it("parses a credit on every media-bearing category (v13)", () => {
    const result = BeyondPaperV32Schema.safeParse({
      ...validMinimal,
      version: 32,
      assets: [
        {
          uid: "a-1",
          name: "Map",
          type: "image",
          dimensions: { width: 100, height: 100 },
          credit: {
            name: "Ada Cartwright",
            url: "https://example.com/ada",
            license: "CC-BY",
          },
        },
        {
          uid: "a-2",
          name: "Theme",
          type: "audio",
          audioUrl: "https://example.com/theme.mp3",
          credit: { name: "Bo Rivers", license: "CC0" },
        },
        {
          uid: "a-3",
          name: "Intro",
          type: "video",
          dimensions: { width: 100, height: 100 },
          videoUrl: "https://example.com/intro.mp4",
          credit: { name: "Cy Nolan" },
        },
      ],
      entities: [
        {
          uid: "e-1",
          type: "character",
          name: "Gandalf",
          credit: { name: "Dee Marsh", license: "ARR" },
        },
      ],
      widgets: [
        {
          uid: "w-1",
          name: "w-1",
          type: "empty",
          credit: { name: "Eli Frost" },
        },
        {
          uid: "w-2",
          name: "w-2",
          type: "actionRoll",
          credit: { name: "Eli Frost" },
        },
      ],
      sheets: [{ uid: "s-1", widgetUids: [], credit: { name: "Fay Orrin" } }],
      sceneMaps: [
        {
          uid: "sm-1",
          name: "Dungeon",
          type: "customImage",
          grid: {
            type: "square",
            size: 70,
            sizeInUnit: 5,
            measureUnit: "ft",
            lineWidth: 1,
            color: "#333333",
            offset: { x: 0, z: 0 },
          },
          credit: { name: "Gil Vane", license: "CC-BY-NC" },
        },
        // Video-backed maps carry credit too — an animated map is somebody's
        // work exactly as much as a still one.
        {
          uid: "sm-2",
          name: "Storm",
          type: "customVideo",
          grid: {
            type: "square",
            size: 70,
            sizeInUnit: 5,
            measureUnit: "ft",
            lineWidth: 1,
            color: "#333333",
            offset: { x: 0, z: 0 },
          },
          videoUrl: "https://example.com/storm.mp4",
          credit: { name: "Gil Vane" },
        },
      ],
      sceneBackgrounds: [
        {
          uid: "sb-1",
          name: "Tavern",
          type: "customImage",
          credit: { name: "Hana Loew" },
        },
        {
          uid: "sb-2",
          name: "Rain",
          type: "customVideo",
          videoUrl: "https://example.com/rain.mp4",
          credit: { name: "Hana Loew" },
        },
      ],
    });
    if (!result.success) console.error(result.error.format());
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.assets[0].credit).toEqual({
        name: "Ada Cartwright",
        url: "https://example.com/ada",
        license: "CC-BY",
      });
      // A file's licence may be freer than the bundle's, and vice versa.
      expect(result.data.assets[1].credit?.license).toBe("CC0");
      expect(result.data.entities[0].credit?.license).toBe("ARR");
      expect(result.data.sceneMaps[1].credit?.name).toBe("Gil Vane");
      expect(result.data.sceneBackgrounds[1].credit?.name).toBe("Hana Loew");
      expect(result.data.sheets[0].credit?.name).toBe("Fay Orrin");
      expect(result.data.widgets[1].credit?.name).toBe("Eli Frost");
    }
  });

  it("leaves credit absent when the producer omits it (v13)", () => {
    const result = BeyondPaperV32Schema.safeParse({
      ...validMinimal,
      version: 32,
      assets: [
        {
          uid: "a-1",
          name: "Map",
          type: "image",
          dimensions: { width: 100, height: 100 },
        },
      ],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.assets[0].credit).toBeUndefined();
    }
  });

  it("rejects a credit with no name (v13)", () => {
    const result = BeyondPaperV32Schema.safeParse({
      ...validMinimal,
      version: 32,
      assets: [
        {
          uid: "a-1",
          name: "Map",
          type: "image",
          dimensions: { width: 100, height: 100 },
          credit: { url: "https://example.com/ada" },
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects a credit whose name is the empty string (v13)", () => {
    const result = BeyondPaperV32Schema.safeParse({
      ...validMinimal,
      version: 32,
      assets: [
        {
          uid: "a-1",
          name: "Map",
          type: "image",
          dimensions: { width: 100, height: 100 },
          credit: { name: "" },
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects a credit with a licence outside the CC enum (v13)", () => {
    const result = BeyondPaperV32Schema.safeParse({
      ...validMinimal,
      version: 32,
      assets: [
        {
          uid: "a-1",
          name: "Map",
          type: "image",
          dimensions: { width: 100, height: 100 },
          credit: { name: "Ada", license: "WTFPL" },
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  it("rejects a credit whose url is not a url (v13)", () => {
    const result = BeyondPaperV32Schema.safeParse({
      ...validMinimal,
      version: 32,
      assets: [
        {
          uid: "a-1",
          name: "Map",
          type: "image",
          dimensions: { width: 100, height: 100 },
          credit: { name: "Ada", url: "ada dot com" },
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  // ─── v16 variable icon, until v37 (v38 groups by dataset category) ────

  it("parses a variable that names an icon, on every kind of variant (v16)", () => {
    const result = BeyondPaperV37Schema.safeParse({
      ...validMinimal,
      version: 37,
      variables: [
        {
          uid: "v-1",
          name: "Strength",
          icon: "hand-fist",
          type: "number",
          datasetsUids: ["ds-1"],
          min: 1,
          max: 20,
        },
        {
          uid: "v-2",
          name: "Background",
          icon: "scroll",
          type: "text",
          datasetsUids: ["ds-1"],
        },
        {
          uid: "v-3",
          name: "Longsword",
          icon: "sword",
          type: "roll",
          datasetsUids: ["ds-1"],
          diceFormula: "1d20+5",
        },
        {
          uid: "v-4",
          name: "Portrait",
          icon: "user",
          type: "image",
          datasetsUids: ["ds-1"],
        },
      ],
    });
    if (!result.success) console.error(result.error.format());
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.variables[0].icon).toBe("hand-fist");
      expect(result.data.variables[2].icon).toBe("sword");
    }
  });

  it("lets variables share an icon — that is the grouping key (v16)", () => {
    const result = BeyondPaperV37Schema.safeParse({
      ...validMinimal,
      version: 37,
      variables: [
        {
          uid: "v-1",
          name: "Athletics",
          icon: "dumbbell",
          type: "number",
          datasetsUids: ["ds-1"],
        },
        {
          uid: "v-2",
          name: "Acrobatics",
          icon: "dumbbell",
          type: "number",
          datasetsUids: ["ds-1"],
        },
        // No icon at all — ungrouped, which is what every pre-v16 variable is.
        {
          uid: "v-3",
          name: "Notes",
          type: "text",
          datasetsUids: ["ds-1"],
        },
      ],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.variables.map((v) => v.icon)).toEqual([
        "dumbbell",
        "dumbbell",
        undefined,
      ]);
    }
  });

  it("rejects a variable whose icon is not a string (v16)", () => {
    const result = BeyondPaperV37Schema.safeParse({
      ...validMinimal,
      version: 37,
      variables: [
        {
          uid: "v-1",
          name: "Strength",
          icon: 7,
          type: "number",
          datasetsUids: ["ds-1"],
        },
      ],
    });
    expect(result.success).toBe(false);
  });

  // ─── v17 tag & tag-category icon ──────────────────────────────────────

  it("parses a tag and a tag category that name an icon (v17)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      tags: [
        { uid: "tag-1", name: "Weapon", icon: "sword", categoryUid: "tc-1" },
      ],
      tagCategories: [{ uid: "tc-1", name: "Gear", icon: "bag" }],
    });
    if (!result.success) console.error(result.error.format());
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.tags[0].icon).toBe("sword");
      expect(result.data.tagCategories[0].icon).toBe("bag");
    }
  });

  it("parses a tag and a category that name no icon (v17)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      tags: [{ uid: "tag-1", name: "Weapon" }],
      tagCategories: [{ uid: "tc-1", name: "Gear" }],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.tags[0].icon).toBeUndefined();
      expect(result.data.tagCategories[0].icon).toBeUndefined();
    }
  });

  it("rejects a tag whose icon is not a string (v17)", () => {
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      tags: [{ uid: "tag-1", name: "Weapon", icon: 7 }],
    });
    expect(result.success).toBe(false);
  });

  // The catalog is a vocabulary, not a validator: a name outside it must still
  // parse, or a producer with a richer icon set could not describe its own
  // content — the reason every icon field is a loose string in the first place.
  it("accepts an icon name outside the reference catalog (v17)", () => {
    expect(isByppIconName("a-name-no-catalog-has")).toBe(false);
    const result = BeyondPaperSchema.safeParse({
      ...validMinimal,
      tags: [{ uid: "tag-1", name: "Weapon", icon: "a-name-no-catalog-has" }],
    });
    expect(result.success).toBe(true);
  });
});
