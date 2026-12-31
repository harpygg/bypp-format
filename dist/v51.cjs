"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/v51.ts
var v51_exports = {};
__export(v51_exports, {
  ActionEntityListLineSchema: () => ActionEntityListLineV51Schema,
  ActionListLineSchema: () => ActionListLineV42Schema,
  ActionOutcomeSchema: () => ActionOutcomeV51Schema,
  ActionPromptOptionSchema: () => ActionPromptOptionV44Schema,
  ActionPromptSchema: () => ActionPromptV44Schema,
  ActionRequirementSchema: () => ActionRequirementV45Schema,
  ActionRollSchema: () => ActionRollV26Schema,
  ActionSectionsSchema: () => ActionSectionsV51Schema,
  ActionTableSchema: () => ActionTableV48Schema,
  ActionZoneSchema: () => ActionZoneV51Schema,
  ArtistCreditSchema: () => ArtistCreditV1Schema,
  ArtistSchema: () => ArtistV33Schema,
  AspectEntitySchema: () => AspectEntityV19Schema,
  AssetSchema: () => AssetV4Schema,
  AttributesSetLaneSchema: () => AttributesSetLaneV40Schema,
  AttributesSetSchema: () => AttributesSetV40Schema,
  BYPP_FORMAT_VERSION: () => BYPP_FORMAT_VERSION2,
  BeyondPaperSchema: () => BeyondPaperV51Schema,
  BundleCreditSchema: () => BundleCreditV29Schema,
  BundleImageSchema: () => BundleImageV15Schema,
  ByppFileUrlSchema: () => ByppFileUrlV1Schema,
  CategoryByDatasetSchema: () => CategoryByDatasetV16Schema,
  CharacterEntitySchema: () => CharacterEntityV19Schema,
  ChoiceOptionSchema: () => ChoiceOptionV27Schema,
  ChoiceVariableSchema: () => ChoiceVariableV22Schema,
  ChunkDataTableSchema: () => ChunkDataTableV49Schema,
  ChunkMarkdownSchema: () => ChunkMarkdownV12Schema,
  ChunkSchema: () => ChunkV49Schema,
  CreditSchema: () => CreditV1Schema,
  CurrencySchema: () => CurrencyV47Schema,
  DataTableComparatorSchema: () => DataTableComparatorV49Schema,
  DataTableConditionSchema: () => DataTableConditionV49Schema,
  DataTableNumberConditionSchema: () => DataTableNumberConditionV49Schema,
  DataTableSchema: () => DataTableV4Schema,
  DatasetCategorySchema: () => DatasetCategoryV7Schema,
  DatasetConditionSchema: () => DatasetConditionV6Schema,
  DatasetSchema: () => DatasetV9Schema,
  DialectSchema: () => DialectV3Schema,
  EntityActionSchema: () => EntityActionV8Schema,
  EntityModeSchema: () => EntityModeV35Schema,
  EntitySchema: () => EntityV19Schema,
  EntityShortcutRowSchema: () => EntityShortcutRowV31Schema,
  EntityShortcutSchema: () => EntityShortcutV31Schema,
  EntitySpawnRefVariableSchema: () => EntitySpawnRefVariableV22Schema,
  EntitySpawnSchema: () => EntitySpawnV3Schema,
  EntitySubtypeSchema: () => EntitySubtypeV43Schema,
  EntityTypeSchema: () => EntityTypeV14Schema,
  ItemEntitySchema: () => ItemEntityV19Schema,
  ItemKindSchema: () => ItemKindV47Schema,
  ListOptionSchema: () => ListOptionV35Schema,
  ModeListUpdateSchema: () => ModeListUpdateV35Schema,
  NumberVariableSchema: () => NumberVariableV22Schema,
  PageSchema: () => PageV1Schema,
  PipsLayoutSchema: () => PipsLayoutV15Schema,
  RandomTableRowSchema: () => RandomTableRowV48Schema,
  RandomTableSchema: () => RandomTableV48Schema,
  RequirementSchema: () => RequirementV1Schema,
  RequirementSourceSchema: () => RequirementSourceV1Schema,
  RollVariableSchema: () => RollVariableV23Schema,
  SceneBackgroundSchema: () => SceneBackgroundV5Schema,
  SceneMapSchema: () => SceneMapV5Schema,
  SceneSchema: () => SceneV2Schema,
  SheetSchema: () => SheetV9Schema,
  ShortcutActionFromSchema: () => ShortcutActionFromV31Schema,
  SidesSchema: () => SidesV6Schema,
  SpawnOwnerSchema: () => SpawnOwnerV2Schema,
  SpawnRefGameDisplaySchema: () => SpawnRefGameDisplayV14Schema,
  StackOrderEntrySchema: () => StackOrderEntryV31Schema,
  StyleSchema: () => StyleV6Schema,
  SystemVariableUidSchema: () => SystemVariableUidV47Schema,
  TagCategorySchema: () => TagCategoryV2Schema,
  TagSchema: () => TagV3Schema,
  ThemeSchema: () => ThemeV25Schema,
  ThemeStyleSchema: () => ThemeStyleV25Schema,
  ThemeTagStyleSchema: () => ThemeTagStyleV25Schema,
  VariableSchema: () => VariableV23Schema,
  VariableUpdateSchema: () => VariableUpdateV26Schema,
  VehicleEntitySchema: () => VehicleEntityV19Schema,
  WidgetBigNumberSchema: () => WidgetBigNumberV46Schema,
  WidgetPipsSchema: () => WidgetPipsV18Schema,
  WidgetSchema: () => WidgetV46Schema,
  WidgetSlotSchema: () => WidgetSlotV18Schema,
  WithArtistCreditSchema: () => WithArtistCreditV1Schema,
  WithIconSchema: () => WithIconV1Schema
});
module.exports = __toCommonJS(v51_exports);

// src/schemas/bypp.v51.schema.ts
var import_v3153 = require("zod/v3");

// src/models/artist.v33.schema.ts
var import_v334 = require("zod/v3");

// src/schemas/bypp.v3.schema.ts
var import_v333 = require("zod/v3");

// src/models/asset.v1.schema.ts
var import_v36 = require("zod/v3");

// src/mixins/with-audio-urls.v1.schema.ts
var import_v3 = require("zod/v3");
var WithAudioUrlsV1Schema = import_v3.z.object({
  audioUrl: import_v3.z.string().optional(),
  audioDurationSeconds: import_v3.z.number().optional(),
  audioExt: import_v3.z.enum(["mp3", "ogg"]).optional()
});

// src/mixins/with-images-urls.v1.schema.ts
var import_v32 = require("zod/v3");
var WithImagesUrlsV1Schema = import_v32.z.object({
  originalUrl: import_v32.z.string().optional(),
  thumbnailUrl: import_v32.z.string().optional(),
  squareUrl: import_v32.z.string().optional(),
  closeupUrl: import_v32.z.string().optional()
});

// src/mixins/with-name.v1.schema.ts
var import_v33 = require("zod/v3");
var WithNameV1Schema = import_v33.z.object({
  name: import_v33.z.string()
});

// src/mixins/with-video-urls.v1.schema.ts
var import_v34 = require("zod/v3");
var ImageDimensionsV1Schema = import_v34.z.object({
  width: import_v34.z.number(),
  height: import_v34.z.number()
});
var WithVideoUrlsV1Schema = import_v34.z.object({
  videoUrl: import_v34.z.string().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/uid.ts
var import_v35 = require("zod/v3");
var EntityUidSchema = import_v35.z.string();
var PageUidSchema = import_v35.z.string();
var ChunkUidSchema = import_v35.z.string();
var DatasetUidSchema = import_v35.z.string();
var VariableUidSchema = import_v35.z.string();
var WidgetUidSchema = import_v35.z.string();
var RandomTableUidSchema = import_v35.z.string();
var RandomTableRowUidSchema = import_v35.z.string();
var TagUidSchema = import_v35.z.string();
var TagCategoryUidSchema = import_v35.z.string();
var SceneUidSchema = import_v35.z.string();
var SceneMapUidSchema = import_v35.z.string();
var SceneBackgroundUidSchema = import_v35.z.string();
var AssetUidSchema = import_v35.z.string();
var DialectUidSchema = import_v35.z.string();
var SheetUidSchema = import_v35.z.string();
var EntityTokenUidSchema = import_v35.z.string();
var VariableChoiceUidSchema = import_v35.z.string();
var DataTableUidSchema = import_v35.z.string();
var DataTableRowUidSchema = import_v35.z.string();
var DataTableColumnUidSchema = import_v35.z.string();
var EntityActionUidSchema = import_v35.z.string();
var EntitySpawnUidSchema = import_v35.z.string();
var EntitySubtypeUidSchema = import_v35.z.string();
var EntityModeUidSchema = import_v35.z.string();
var DatasetCategoryUidSchema = import_v35.z.string();
var ArtistUidSchema = import_v35.z.string();
var AttributesSetUidSchema = import_v35.z.string();
var AttributesSetLaneUidSchema = import_v35.z.string();

// src/models/asset.v1.schema.ts
var AssetBaseV1Schema = import_v36.z.object({ uid: AssetUidSchema }).merge(WithNameV1Schema);
var ImageAssetV1Schema = AssetBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_v36.z.literal("image"),
  dimensions: ImageDimensionsV1Schema
});
var VideoAssetV1Schema = AssetBaseV1Schema.merge(
  WithVideoUrlsV1Schema
).extend({
  type: import_v36.z.literal("video"),
  dimensions: ImageDimensionsV1Schema
});
var AudioAssetV1Schema = AssetBaseV1Schema.merge(
  WithAudioUrlsV1Schema
).extend({
  type: import_v36.z.literal("audio")
});
var AudioExternalAssetV1Schema = AssetBaseV1Schema.extend({
  type: import_v36.z.literal("audio-external"),
  youtubeVideoId: import_v36.z.string(),
  thumbnailUrl: import_v36.z.string(),
  durationSeconds: import_v36.z.number()
});
var EntityAssetV1Schema = AssetBaseV1Schema.extend({
  type: import_v36.z.literal("entity"),
  entityUid: EntityUidSchema
});
var AssetV1Schema = import_v36.z.discriminatedUnion("type", [
  ImageAssetV1Schema,
  VideoAssetV1Schema,
  AudioAssetV1Schema,
  AudioExternalAssetV1Schema,
  EntityAssetV1Schema
]);

// src/models/chunk.v1.schema.ts
var import_v37 = require("zod/v3");
var ChunkBlockStyleV1Schema = import_v37.z.enum([
  "gm-tips",
  "more-info",
  "warning",
  "quote",
  "note",
  "tip",
  "info",
  "rule"
]);
var ChunkHeadingModeV1Schema = import_v37.z.enum(["inside", "outside"]);
var ChunkHeadingLevelV1Schema = import_v37.z.union([
  import_v37.z.literal(1),
  import_v37.z.literal(2),
  import_v37.z.literal(3),
  import_v37.z.literal(4)
]);
var ChunkBaseV1Schema = import_v37.z.object({
  uid: ChunkUidSchema,
  name: import_v37.z.string().nullable().optional(),
  blockStyle: ChunkBlockStyleV1Schema.nullable().optional(),
  headingLevel: ChunkHeadingLevelV1Schema.nullable().optional(),
  headingMode: ChunkHeadingModeV1Schema.nullable().optional()
});
var ChunkTextV1Schema = ChunkBaseV1Schema.extend({
  type: import_v37.z.literal("text"),
  content: import_v37.z.string(),
  mentionedEntitiesUids: import_v37.z.array(EntityUidSchema).optional()
});
var ChunkTextProxyV1Schema = ChunkBaseV1Schema.extend({
  type: import_v37.z.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV1Schema = ChunkBaseV1Schema.extend({
  type: import_v37.z.literal("gallery"),
  assetUids: import_v37.z.array(AssetUidSchema)
});
var ChunkRandomV1Schema = ChunkBaseV1Schema.extend({
  type: import_v37.z.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: import_v37.z.boolean().optional()
});
var ChunkV1Schema = import_v37.z.discriminatedUnion("type", [
  ChunkTextV1Schema,
  ChunkTextProxyV1Schema,
  ChunkGalleryV1Schema,
  ChunkRandomV1Schema
]);

// src/models/data-table.v2.schema.ts
var import_v311 = require("zod/v3");

// src/mixins/translatable-text.v2.schema.ts
var import_v38 = require("zod/v3");
var TranslatableTextV2Schema = import_v38.z.record(import_v38.z.string(), import_v38.z.string());

// src/mixins/with-localized-name.v2.schema.ts
var import_v39 = require("zod/v3");
var WithLocalizedNameV2Schema = import_v39.z.object({
  name: TranslatableTextV2Schema
});

// src/models/variable.v1.schema.ts
var import_v310 = require("zod/v3");
var ChoiceOptionV1Schema = import_v310.z.object({
  uid: VariableChoiceUidSchema,
  label: import_v310.z.string(),
  icon: import_v310.z.string().optional(),
  value: import_v310.z.number().optional()
});
var VariableBaseV1Schema = import_v310.z.object({ uid: VariableUidSchema }).merge(WithNameV1Schema).extend({
  datasetsUids: import_v310.z.array(DatasetUidSchema),
  isMandatory: import_v310.z.boolean().optional(),
  isHiddenFromSheet: import_v310.z.boolean().optional(),
  label: import_v310.z.string().optional()
});
var NumberVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("number"),
  defaultValue: import_v310.z.number().optional()
});
var TextVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("text"),
  maxChars: import_v310.z.number().optional(),
  defaultValue: import_v310.z.string().optional()
});
var BooleanVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("boolean"),
  defaultValue: import_v310.z.boolean().optional()
});
var ChoiceVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("choice"),
  options: import_v310.z.array(ChoiceOptionV1Schema).optional(),
  isMultiple: import_v310.z.boolean().optional(),
  hasNumericValue: import_v310.z.boolean().optional(),
  hasIcon: import_v310.z.boolean().optional(),
  defaultOptionUids: import_v310.z.array(VariableChoiceUidSchema).optional()
});
var FormulaVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("formula"),
  formula: import_v310.z.string().optional(),
  depsVariablesUid: import_v310.z.array(VariableUidSchema).optional()
});
var IconCompoSlotConfigV1Schema = import_v310.z.object({
  icon: import_v310.z.string().nullable(),
  size: import_v310.z.number().optional(),
  rotate: import_v310.z.number().optional(),
  revert: import_v310.z.boolean().optional()
});
var IconCompoV1Schema = import_v310.z.record(
  import_v310.z.string(),
  IconCompoSlotConfigV1Schema
);
var ActionVisualV1Schema = import_v310.z.discriminatedUnion("type", [
  import_v310.z.object({ type: import_v310.z.literal("awesome"), icon: import_v310.z.string() }),
  import_v310.z.object({ type: import_v310.z.literal("compo"), icons: IconCompoV1Schema })
]);
var RollVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_v310.z.literal("roll"),
  diceFormula: import_v310.z.string().optional(),
  depsVariablesUid: import_v310.z.array(VariableUidSchema).optional(),
  visual: ActionVisualV1Schema.optional(),
  hue: import_v310.z.number().nullable().optional()
});
var VariableV1Schema = import_v310.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema
]);

// src/models/data-table.v2.schema.ts
var DataTableColumnBaseV2Schema = import_v311.z.object({
  uid: DataTableColumnUidSchema,
  label: TranslatableTextV2Schema.optional(),
  icon: import_v311.z.string().optional(),
  isMandatory: import_v311.z.boolean().optional()
});
var DataTableColumnNumberV2Schema = DataTableColumnBaseV2Schema.extend(
  {
    type: import_v311.z.literal("number"),
    defaultNumber: import_v311.z.number().optional()
  }
);
var DataTableColumnTextV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("text"),
  maxChars: import_v311.z.number().optional(),
  defaultValue: import_v311.z.string().optional()
});
var DataTableColumnBooleanV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("boolean"),
  defaultBoolean: import_v311.z.boolean().optional()
});
var DataTableColumnChoiceV2Schema = DataTableColumnBaseV2Schema.extend(
  {
    type: import_v311.z.literal("choice"),
    options: import_v311.z.array(ChoiceOptionV1Schema).optional(),
    isMultiple: import_v311.z.boolean().optional(),
    hasNumericValue: import_v311.z.boolean().optional(),
    hasIcon: import_v311.z.boolean().optional()
  }
);
var DataTableColumnIconV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("icon"),
  defaultIcon: import_v311.z.string().optional()
});
var DataTableColumnTranslatableTextV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("translatableText"),
  defaultValue: TranslatableTextV2Schema.optional()
});
var DataTableColumnDataTableRefV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("dataTableRef"),
  dataTableUid: DataTableUidSchema.optional(),
  labelColumnUid: DataTableColumnUidSchema.optional(),
  valueColumnUid: DataTableColumnUidSchema.optional(),
  iconColumnUid: DataTableColumnUidSchema.optional(),
  isMultiple: import_v311.z.boolean().optional(),
  defaultRowUids: import_v311.z.array(DataTableRowUidSchema).optional()
});
var DataTableColumnDataTableLookupV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_v311.z.literal("dataTableLookup"),
  sourceColumnUid: DataTableColumnUidSchema.optional(),
  dataTableUid: DataTableUidSchema.optional(),
  columnUid: DataTableColumnUidSchema.optional(),
  chainedLabelColumnUids: import_v311.z.array(DataTableColumnUidSchema).optional(),
  multiAggregator: import_v311.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_v311.z.string().optional()
});
var DataTableColumnV2Schema = import_v311.z.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV2Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableCellValueV2Schema = import_v311.z.union([
  import_v311.z.string(),
  import_v311.z.number(),
  import_v311.z.boolean(),
  import_v311.z.array(import_v311.z.string()),
  TranslatableTextV2Schema,
  import_v311.z.null()
]);
var DataTableRowV2Schema = import_v311.z.object({
  uid: DataTableRowUidSchema,
  data: import_v311.z.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV2Schema = import_v311.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_v311.z.string().nullable().optional(),
  weight: import_v311.z.number().optional(),
  adminOnly: import_v311.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_v311.z.array(DataTableColumnV2Schema),
  rows: import_v311.z.array(DataTableRowV2Schema)
});

// src/models/dataset.v1.schema.ts
var import_v318 = require("zod/v3");

// src/models/entity.v1.schema.ts
var import_v317 = require("zod/v3");

// src/mixins/with-archive.v1.schema.ts
var import_v312 = require("zod/v3");
var WithArchiveV1Schema = import_v312.z.object({
  isArchived: import_v312.z.boolean()
});

// src/mixins/with-assets.v1.schema.ts
var import_v313 = require("zod/v3");
var WithAssetsV1Schema = import_v313.z.object({
  assetUids: import_v313.z.array(AssetUidSchema).optional()
});

// src/mixins/with-data.v1.schema.ts
var import_v314 = require("zod/v3");
var VariableDataValueV1Schema = import_v314.z.union([
  import_v314.z.string(),
  import_v314.z.number(),
  import_v314.z.boolean(),
  import_v314.z.array(VariableChoiceUidSchema),
  import_v314.z.null()
]);
var VariablesDataRecordV1Schema = import_v314.z.record(
  VariableUidSchema,
  VariableDataValueV1Schema
);
var WithDataV1Schema = import_v314.z.object({
  data: VariablesDataRecordV1Schema.optional()
});

// src/mixins/with-pages.v1.schema.ts
var import_v315 = require("zod/v3");
var WithPagesV1Schema = import_v315.z.object({
  pagesOrder: import_v315.z.array(PageUidSchema)
});

// src/mixins/with-scenes.v1.schema.ts
var import_v316 = require("zod/v3");
var WithScenesV1Schema = import_v316.z.object({
  scenesUids: import_v316.z.array(SceneUidSchema)
});

// src/models/entity.v1.schema.ts
var EntityTypeV1Schema = import_v317.z.enum([
  "character",
  "creature",
  "place",
  "group",
  "item",
  "ability",
  "event",
  "story",
  "note"
]);
var GroupRankCharacterV1Schema = import_v317.z.object({
  entityUid: EntityUidSchema,
  label: import_v317.z.string()
});
var GroupRankV1Schema = import_v317.z.object({
  label: import_v317.z.string(),
  characters: import_v317.z.array(GroupRankCharacterV1Schema)
});
var EntityBaseV1Schema = import_v317.z.object({
  uid: EntityUidSchema,
  displayName: import_v317.z.string().nullable(),
  description: import_v317.z.string().nullable(),
  tagsUid: import_v317.z.array(TagUidSchema),
  sheetOverrides: import_v317.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV1Schema).merge(WithArchiveV1Schema).merge(WithPagesV1Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("character")
});
var CreatureEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("creature")
});
var GroupEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("group"),
  ranks: import_v317.z.array(GroupRankV1Schema),
  charactersUids: import_v317.z.array(EntityUidSchema)
});
var PlaceEntityV1Schema = EntityBaseV1Schema.merge(
  WithScenesV1Schema
).extend({ type: import_v317.z.literal("place") });
var ItemEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("item")
});
var NoteEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("note")
});
var AbilityEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("ability")
});
var StoryEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("story")
});
var EventEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_v317.z.literal("event")
});
var EntityV1Schema = import_v317.z.discriminatedUnion("type", [
  CharacterEntityV1Schema,
  CreatureEntityV1Schema,
  GroupEntityV1Schema,
  PlaceEntityV1Schema,
  ItemEntityV1Schema,
  NoteEntityV1Schema,
  AbilityEntityV1Schema,
  StoryEntityV1Schema,
  EventEntityV1Schema
]);

// src/models/dataset.v1.schema.ts
var DatasetTargetV1Schema = import_v318.z.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV1Schema = import_v318.z.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: import_v318.z.number().optional(),
  targets: import_v318.z.array(DatasetTargetV1Schema),
  targetTagsGroup: import_v318.z.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dialect.v1.schema.ts
var import_v319 = require("zod/v3");
var DialectFontV1Schema = import_v319.z.object({
  fontFamily: import_v319.z.string(),
  fontUrl: import_v319.z.string()
});
var DialectV1Schema = import_v319.z.object({
  uid: DialectUidSchema,
  name: import_v319.z.string(),
  font: DialectFontV1Schema,
  order: import_v319.z.number().optional(),
  spokenByEntitiesUids: import_v319.z.array(EntityUidSchema)
});

// src/models/page.v1.schema.ts
var import_v320 = require("zod/v3");
var PageStandardV1Schema = import_v320.z.object({ uid: PageUidSchema }).merge(WithNameV1Schema).extend({
  type: import_v320.z.literal("standard"),
  chunksOrder: import_v320.z.array(ChunkUidSchema)
});
var PageEntityV1Schema = import_v320.z.object({
  uid: PageUidSchema,
  type: import_v320.z.literal("entity"),
  entityUid: EntityUidSchema
});
var PageV1Schema = import_v320.z.discriminatedUnion("type", [
  PageStandardV1Schema,
  PageEntityV1Schema
]);

// src/models/random-table.v1.schema.ts
var import_v321 = require("zod/v3");
var RandomTableRowV1Schema = import_v321.z.object({
  uid: RandomTableRowUidSchema,
  range: import_v321.z.number(),
  content: import_v321.z.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV1Schema = import_v321.z.object({
  uid: RandomTableUidSchema,
  title: import_v321.z.string(),
  rows: import_v321.z.array(RandomTableRowV1Schema)
});

// src/models/scene.v1.schema.ts
var import_v322 = require("zod/v3");
var SceneGameModeV1Schema = import_v322.z.enum(["2d_vtt", "3d_vtt", "totm"]);
var SceneV1Schema = import_v322.z.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.nullable().optional(),
  backgroundUid: SceneBackgroundUidSchema.nullable().optional(),
  lightPositionX: import_v322.z.number().optional(),
  lightPositionY: import_v322.z.number().optional(),
  lightPositionZ: import_v322.z.number().optional(),
  lightIntensity: import_v322.z.number().optional(),
  lightColor: import_v322.z.string().optional(),
  useCustomLightPosition: import_v322.z.boolean().optional(),
  indoorLight: import_v322.z.boolean().optional(),
  weather: import_v322.z.enum(["none", "fog", "dark"]).nullable().optional(),
  gameMode: SceneGameModeV1Schema.optional()
});

// src/models/scene-background.v1.schema.ts
var import_v323 = require("zod/v3");
var SceneBackgroundBaseV1Schema = import_v323.z.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: import_v323.z.number().optional()
});
var CustomImageSceneBackgroundV1Schema = SceneBackgroundBaseV1Schema.merge(WithImagesUrlsV1Schema).extend({
  type: import_v323.z.literal("customImage")
});
var CustomVideoSceneBackgroundV1Schema = SceneBackgroundBaseV1Schema.merge(WithVideoUrlsV1Schema).extend({
  type: import_v323.z.literal("customVideo")
});
var SceneBackgroundV1Schema = import_v323.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV1Schema,
  CustomVideoSceneBackgroundV1Schema
]);

// src/models/scene-map.v1.schema.ts
var import_v324 = require("zod/v3");
var GridDataV1Schema = import_v324.z.object({
  type: import_v324.z.enum(["square", "hexv", "hexh"]),
  size: import_v324.z.number(),
  sizeInUnit: import_v324.z.number(),
  measureUnit: import_v324.z.string(),
  lineWidth: import_v324.z.number(),
  color: import_v324.z.string().nullable().optional(),
  offset: import_v324.z.object({ x: import_v324.z.number(), z: import_v324.z.number() })
});
var SceneMapBaseV1Schema = import_v324.z.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema
});
var CustomImageSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_v324.z.literal("customImage")
});
var CustomVideoSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithVideoUrlsV1Schema
).extend({
  type: import_v324.z.literal("customVideo")
});
var Dd2VttSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_v324.z.literal("dd2vtt")
});
var SceneMapV1Schema = import_v324.z.discriminatedUnion("type", [
  CustomImageSceneMapV1Schema,
  CustomVideoSceneMapV1Schema,
  Dd2VttSceneMapV1Schema
]);

// src/models/sheet.v2.schema.ts
var import_v325 = require("zod/v3");
var SheetV2Schema = import_v325.z.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV1Schema).extend({
  name: import_v325.z.string().nullable().optional(),
  widgetUids: import_v325.z.array(WidgetUidSchema),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/tag.v1.schema.ts
var import_v326 = require("zod/v3");
var TagV1Schema = import_v326.z.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.nullable(),
  useAsFolder: import_v326.z.boolean()
});

// src/models/tag-category.v1.schema.ts
var import_v327 = require("zod/v3");
var TagCategoryV1Schema = import_v327.z.object({ uid: TagCategoryUidSchema }).merge(WithNameV1Schema);

// src/models/variable.v2.schema.ts
var import_v328 = require("zod/v3");
var DataTableRefVariableV2Schema = VariableBaseV1Schema.extend({
  type: import_v328.z.literal("dataTableRef"),
  dataTableUid: DataTableUidSchema.optional(),
  labelColumnUid: DataTableColumnUidSchema.optional(),
  valueColumnUid: DataTableColumnUidSchema.optional(),
  iconColumnUid: DataTableColumnUidSchema.optional(),
  isMultiple: import_v328.z.boolean().optional(),
  defaultRowUids: import_v328.z.array(DataTableRowUidSchema).optional()
});
var DataTableLookupVariableV2Schema = VariableBaseV1Schema.extend({
  type: import_v328.z.literal("dataTableLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  dataTableUid: DataTableUidSchema.optional(),
  columnUid: DataTableColumnUidSchema.optional(),
  chainedLabelColumnUids: import_v328.z.array(DataTableColumnUidSchema).optional(),
  multiAggregator: import_v328.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_v328.z.string().optional()
});
var VariableV2Schema = import_v328.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema
]);

// src/models/widget.v1.schema.ts
var import_v332 = require("zod/v3");

// src/mixins/with-area.v1.schema.ts
var import_v329 = require("zod/v3");
var WithAreaV1Schema = import_v329.z.object({
  area: import_v329.z.object({
    width: import_v329.z.number(),
    height: import_v329.z.number()
  }).nullable().optional()
});

// src/mixins/with-position.v1.schema.ts
var import_v330 = require("zod/v3");
var WithPositionV1Schema = import_v330.z.object({
  position: import_v330.z.object({
    left: import_v330.z.number(),
    top: import_v330.z.number()
  }).nullable().optional()
});

// src/mixins/with-style.v1.schema.ts
var import_v331 = require("zod/v3");
var StyleV1Schema = import_v331.z.object({
  justifyContent: import_v331.z.string().optional(),
  alignItems: import_v331.z.string().optional(),
  flexDirection: import_v331.z.string().optional(),
  lineHeight: import_v331.z.number().optional(),
  fontFamilyId: import_v331.z.string().optional(),
  fontScale: import_v331.z.number().optional(),
  color: import_v331.z.string().optional(),
  paddingTop: import_v331.z.number().optional(),
  paddingRight: import_v331.z.number().optional(),
  paddingBottom: import_v331.z.number().optional(),
  paddingLeft: import_v331.z.number().optional()
}).nullable().optional();
var WithStyleV1Schema = import_v331.z.object({
  style: StyleV1Schema
});

// src/models/widget.v1.schema.ts
var WidgetBaseV1Schema = import_v332.z.object({ uid: WidgetUidSchema }).merge(WithNameV1Schema).merge(WithAreaV1Schema).merge(WithPositionV1Schema).merge(WithStyleV1Schema).extend({
  variableUid: VariableUidSchema.optional()
});
var WidgetEmptyV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("empty")
});
var WidgetBigNumberV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("bigNumber"),
  min: import_v332.z.number().optional(),
  max: import_v332.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional(),
  unit: import_v332.z.string().optional()
});
var WidgetPlainTextV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("plainText")
});
var WidgetToggleV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("toggle"),
  toggleIconType: import_v332.z.string().optional()
});
var WidgetBulletListV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("bulletList"),
  listVisibility: import_v332.z.string().optional(),
  listStyleBulletBreakline: import_v332.z.boolean().optional(),
  listStyleBulletType: import_v332.z.string().optional(),
  listStyleBulletGap: import_v332.z.number().optional(),
  listStyleBulletIconGap: import_v332.z.number().optional(),
  listOptionStyle: import_v332.z.string().optional()
});
var WidgetInlineListV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("inlineList"),
  listStyleTextSeparator: import_v332.z.string().optional(),
  listVisibility: import_v332.z.string().optional(),
  listOptionStyle: import_v332.z.string().optional()
});
var WidgetPipsV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("pips"),
  icon: import_v332.z.string().optional(),
  gapX: import_v332.z.number().optional(),
  gapY: import_v332.z.number().optional(),
  max: import_v332.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var BarOrientationV1Schema = import_v332.z.enum(["ltr", "rtl", "ttb", "btt"]);
var WidgetBarV1Schema = WidgetBaseV1Schema.extend({
  type: import_v332.z.literal("bar"),
  min: import_v332.z.number().optional(),
  max: import_v332.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional(),
  unit: import_v332.z.string().optional(),
  orientation: BarOrientationV1Schema.optional(),
  barColor: import_v332.z.string().optional(),
  bgColor: import_v332.z.string().optional(),
  showValue: import_v332.z.boolean().optional()
});
var WidgetV1Schema = import_v332.z.discriminatedUnion("type", [
  WidgetEmptyV1Schema,
  WidgetBigNumberV1Schema,
  WidgetPlainTextV1Schema,
  WidgetToggleV1Schema,
  WidgetBulletListV1Schema,
  WidgetInlineListV1Schema,
  WidgetPipsV1Schema,
  WidgetBarV1Schema
]);

// src/schemas/bypp.v3.schema.ts
var CcLicenseV3Schema = import_v333.z.enum([
  "CC0",
  "CC-BY",
  "CC-BY-SA",
  "CC-BY-NC",
  "CC-BY-NC-SA",
  "CC-BY-ND",
  "CC-BY-NC-ND",
  "ARR"
]);
var AttributionV3Schema = import_v333.z.object({
  authorName: import_v333.z.string().min(1),
  authorUrl: import_v333.z.string().url().optional(),
  sourceUrl: import_v333.z.string().url().optional()
});
var ParentAttributionV3Schema = import_v333.z.object({
  artifactName: import_v333.z.string().min(1),
  authorName: import_v333.z.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: import_v333.z.string().url().optional()
});
var BeyondPaperV3Schema = import_v333.z.object({
  // Format metadata
  version: import_v333.z.literal(3),
  format: import_v333.z.literal("bypp"),
  // Bundle metadata
  name: import_v333.z.string(),
  exportedAt: import_v333.z.string(),
  bundleVersion: import_v333.z.string(),
  // Licensing & attribution (new in v3)
  license: CcLicenseV3Schema,
  licenseVersion: import_v333.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV3Schema.optional(),
  creatorLinks: import_v333.z.array(import_v333.z.string().url()).optional(),
  // Content
  dialects: import_v333.z.array(DialectV1Schema),
  entities: import_v333.z.array(EntityV1Schema),
  pages: import_v333.z.array(PageV1Schema),
  chunks: import_v333.z.array(ChunkV1Schema),
  datasets: import_v333.z.array(DatasetV1Schema),
  variables: import_v333.z.array(VariableV2Schema),
  widgets: import_v333.z.array(WidgetV1Schema),
  sheets: import_v333.z.array(SheetV2Schema),
  dataTables: import_v333.z.array(DataTableV2Schema),
  randomTables: import_v333.z.array(RandomTableV1Schema),
  tags: import_v333.z.array(TagV1Schema),
  tagCategories: import_v333.z.array(TagCategoryV1Schema),
  scenes: import_v333.z.array(SceneV1Schema),
  sceneMaps: import_v333.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_v333.z.array(SceneBackgroundV1Schema),
  assets: import_v333.z.array(AssetV1Schema)
});

// src/models/artist.v33.schema.ts
var ArtistV33Schema = import_v334.z.object({
  uid: ArtistUidSchema,
  name: import_v334.z.string().min(1),
  url: import_v334.z.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});

// src/models/asset.v4.schema.ts
var import_v342 = require("zod/v3");

// src/mixins/with-artist-credit.v1.schema.ts
var import_v335 = require("zod/v3");
var ArtistCreditV1Schema = import_v335.z.object({
  artistUid: ArtistUidSchema,
  license: CcLicenseV3Schema.optional()
});
var WithArtistCreditV1Schema = import_v335.z.object({
  artistCredit: ArtistCreditV1Schema.optional()
});

// src/models/asset.v3.schema.ts
var import_v341 = require("zod/v3");

// src/mixins/with-credit.v1.schema.ts
var import_v336 = require("zod/v3");
var CreditV1Schema = import_v336.z.object({
  name: import_v336.z.string().min(1),
  url: import_v336.z.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});
var WithCreditV1Schema = import_v336.z.object({
  credit: CreditV1Schema.optional()
});

// src/models/asset.v2.schema.ts
var import_v340 = require("zod/v3");

// src/mixins/with-audio-urls.v2.schema.ts
var import_v337 = require("zod/v3");
var WithAudioUrlsV2Schema = import_v337.z.object({
  audioUrl: import_v337.z.string().url().optional(),
  audioDurationSeconds: import_v337.z.number().optional(),
  audioExt: import_v337.z.string().optional()
});

// src/mixins/with-images-urls.v2.schema.ts
var import_v338 = require("zod/v3");
var WithImagesUrlsV2Schema = import_v338.z.object({
  originalUrl: import_v338.z.string().url().optional(),
  thumbnailUrl: import_v338.z.string().url().optional(),
  squareUrl: import_v338.z.string().url().optional(),
  closeupUrl: import_v338.z.string().url().optional()
});

// src/mixins/with-video-urls.v2.schema.ts
var import_v339 = require("zod/v3");
var WithVideoUrlsV2Schema = import_v339.z.object({
  videoUrl: import_v339.z.string().url().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/models/asset.v2.schema.ts
var AssetBaseV2Schema = import_v340.z.object({ uid: AssetUidSchema }).merge(WithNameV1Schema);
var ImageAssetV2Schema = AssetBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: import_v340.z.literal("image"),
  dimensions: ImageDimensionsV1Schema
});
var VideoAssetV2Schema = AssetBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_v340.z.literal("video"),
  dimensions: ImageDimensionsV1Schema
});
var AudioAssetV2Schema = AssetBaseV2Schema.merge(
  WithAudioUrlsV2Schema
).extend({
  type: import_v340.z.literal("audio")
});
var AudioExternalAssetV2Schema = AssetBaseV2Schema.extend({
  type: import_v340.z.literal("audio-external"),
  provider: import_v340.z.string(),
  externalId: import_v340.z.string(),
  thumbnailUrl: import_v340.z.string().url().optional(),
  durationSeconds: import_v340.z.number().optional()
});
var EntityAssetV2Schema = AssetBaseV2Schema.extend({
  type: import_v340.z.literal("entity"),
  entityUid: EntityUidSchema
});
var AssetV2Schema = import_v340.z.discriminatedUnion("type", [
  ImageAssetV2Schema,
  VideoAssetV2Schema,
  AudioAssetV2Schema,
  AudioExternalAssetV2Schema,
  EntityAssetV2Schema
]);

// src/models/asset.v3.schema.ts
var AssetBaseV3Schema = AssetBaseV2Schema.merge(WithCreditV1Schema);
var ImageAssetV3Schema = ImageAssetV2Schema.merge(WithCreditV1Schema);
var VideoAssetV3Schema = VideoAssetV2Schema.merge(WithCreditV1Schema);
var AudioAssetV3Schema = AudioAssetV2Schema.merge(WithCreditV1Schema);
var AudioExternalAssetV3Schema = AudioExternalAssetV2Schema.merge(
  WithCreditV1Schema
);
var EntityAssetV3Schema = EntityAssetV2Schema.merge(WithCreditV1Schema);
var AssetV3Schema = import_v341.z.discriminatedUnion("type", [
  ImageAssetV3Schema,
  VideoAssetV3Schema,
  AudioAssetV3Schema,
  AudioExternalAssetV3Schema,
  EntityAssetV3Schema
]);

// src/models/asset.v4.schema.ts
var NO_CREDIT = { credit: true };
var AssetBaseV4Schema = AssetBaseV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var ImageAssetV4Schema = ImageAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var VideoAssetV4Schema = VideoAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var AudioAssetV4Schema = AudioAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var AudioExternalAssetV4Schema = AudioExternalAssetV3Schema.omit(
  NO_CREDIT
).merge(WithArtistCreditV1Schema);
var EntityAssetV4Schema = EntityAssetV3Schema.omit(NO_CREDIT).merge(
  WithArtistCreditV1Schema
);
var AssetV4Schema = import_v342.z.discriminatedUnion("type", [
  ImageAssetV4Schema,
  VideoAssetV4Schema,
  AudioAssetV4Schema,
  AudioExternalAssetV4Schema,
  EntityAssetV4Schema
]);

// src/models/bundle-credit.v29.schema.ts
var import_v343 = require("zod/v3");
var BundleCreditV29Schema = CreditV1Schema.extend({
  role: import_v343.z.string().min(1).optional()
});

// src/mixins/with-images-urls.v3.schema.ts
var WithImagesUrlsV3Schema = WithImagesUrlsV2Schema.extend({
  dimensions: ImageDimensionsV1Schema.optional()
});

// src/models/bundle-image.v15.schema.ts
var BundleImageV15Schema = WithImagesUrlsV3Schema.merge(
  WithArtistCreditV1Schema
);

// src/models/chunk.v49.schema.ts
var import_v366 = require("zod/v3");

// src/models/action-outcome.v45.schema.ts
var import_v361 = require("zod/v3");

// src/models/variable.v10.schema.ts
var import_v350 = require("zod/v3");

// src/models/variable.v8.schema.ts
var import_v348 = require("zod/v3");

// src/mixins/with-icon.v1.schema.ts
var import_v344 = require("zod/v3");
var WithIconV1Schema = import_v344.z.object({
  icon: import_v344.z.string().optional()
});

// src/models/variable.v5.schema.ts
var import_v345 = require("zod/v3");
var ImageVariableV5Schema = VariableBaseV1Schema.extend({
  type: import_v345.z.literal("image")
});
var VariableV5Schema = import_v345.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema,
  ImageVariableV5Schema
]);

// src/models/variable.v6.schema.ts
var import_v346 = require("zod/v3");
var DataTableDirectLookupVariableV6Schema = VariableBaseV1Schema.extend(
  {
    type: import_v346.z.literal("dataTableDirectLookup"),
    dataTableUid: DataTableUidSchema.optional(),
    columnUid: DataTableColumnUidSchema.optional(),
    rowUids: import_v346.z.array(DataTableRowUidSchema).optional(),
    chainedLabelColumnUids: import_v346.z.array(DataTableColumnUidSchema).optional(),
    multiAggregator: import_v346.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
    multiSeparator: import_v346.z.string().optional()
  }
);
var VariableV6Schema = import_v346.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema,
  ImageVariableV5Schema,
  DataTableDirectLookupVariableV6Schema
]);

// src/models/variable.v7.schema.ts
var import_v347 = require("zod/v3");
var NumberVariableV2Schema = NumberVariableV1Schema.extend({
  min: import_v347.z.number().optional(),
  max: import_v347.z.number().optional(),
  step: import_v347.z.number().optional()
});
var VariableV7Schema = import_v347.z.discriminatedUnion("type", [
  NumberVariableV2Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema,
  ImageVariableV5Schema,
  DataTableDirectLookupVariableV6Schema
]);

// src/models/variable.v8.schema.ts
var VariableBaseV8Schema = VariableBaseV1Schema.merge(WithIconV1Schema);
var NumberVariableV8Schema = NumberVariableV2Schema.merge(WithIconV1Schema);
var TextVariableV8Schema = TextVariableV1Schema.merge(WithIconV1Schema);
var BooleanVariableV8Schema = BooleanVariableV1Schema.merge(WithIconV1Schema);
var ChoiceVariableV8Schema = ChoiceVariableV1Schema.merge(WithIconV1Schema);
var FormulaVariableV8Schema = FormulaVariableV1Schema.merge(WithIconV1Schema);
var RollVariableV8Schema = RollVariableV1Schema.merge(WithIconV1Schema);
var DataTableRefVariableV8Schema = DataTableRefVariableV2Schema.merge(WithIconV1Schema);
var DataTableLookupVariableV8Schema = DataTableLookupVariableV2Schema.merge(WithIconV1Schema);
var ImageVariableV8Schema = ImageVariableV5Schema.merge(WithIconV1Schema);
var DataTableDirectLookupVariableV8Schema = DataTableDirectLookupVariableV6Schema.merge(WithIconV1Schema);
var VariableV8Schema = import_v348.z.discriminatedUnion("type", [
  NumberVariableV8Schema,
  TextVariableV8Schema,
  BooleanVariableV8Schema,
  ChoiceVariableV8Schema,
  FormulaVariableV8Schema,
  RollVariableV8Schema,
  DataTableRefVariableV8Schema,
  DataTableLookupVariableV8Schema,
  ImageVariableV8Schema,
  DataTableDirectLookupVariableV8Schema
]);

// src/models/variable.v9.schema.ts
var import_v349 = require("zod/v3");
var EntityRefVariableV9Schema = VariableBaseV8Schema.extend({
  type: import_v349.z.literal("entityRef"),
  sourceVariableUid: VariableUidSchema.optional(),
  targetsTypes: import_v349.z.array(import_v349.z.string()).optional(),
  targetsTags: import_v349.z.array(TagUidSchema).optional(),
  targetTagsGroup: import_v349.z.enum(["every", "some"]).optional(),
  max: import_v349.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var EntityLookupVariableV9Schema = VariableBaseV8Schema.extend({
  type: import_v349.z.literal("entityLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  keyVariableUid: VariableUidSchema.optional(),
  labelVariableUid: VariableUidSchema.optional(),
  multiAggregator: import_v349.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_v349.z.string().optional()
});
var VariableV9Schema = import_v349.z.discriminatedUnion("type", [
  NumberVariableV8Schema,
  TextVariableV8Schema,
  BooleanVariableV8Schema,
  ChoiceVariableV8Schema,
  FormulaVariableV8Schema,
  RollVariableV8Schema,
  DataTableRefVariableV8Schema,
  DataTableLookupVariableV8Schema,
  ImageVariableV8Schema,
  DataTableDirectLookupVariableV8Schema,
  EntityRefVariableV9Schema,
  EntityLookupVariableV9Schema
]);

// src/models/variable.v10.schema.ts
var VariableUpdateV26Schema = import_v350.z.object({
  variableUid: VariableUidSchema,
  formula: import_v350.z.string()
});
var ActionRollV26Schema = import_v350.z.object({
  key: import_v350.z.string(),
  label: import_v350.z.string(),
  diceFormula: import_v350.z.string()
});
var ActionSectionsV26Schema = import_v350.z.object({
  rolls: import_v350.z.array(ActionRollV26Schema).optional(),
  updates: import_v350.z.array(VariableUpdateV26Schema).optional(),
  log: import_v350.z.string().optional()
});
var RollVariableV10Schema = RollVariableV8Schema.merge(
  ActionSectionsV26Schema
);
var VariableV10Schema = import_v350.z.discriminatedUnion("type", [
  NumberVariableV8Schema,
  TextVariableV8Schema,
  BooleanVariableV8Schema,
  ChoiceVariableV8Schema,
  FormulaVariableV8Schema,
  RollVariableV10Schema,
  DataTableRefVariableV8Schema,
  DataTableLookupVariableV8Schema,
  ImageVariableV8Schema,
  DataTableDirectLookupVariableV8Schema,
  EntityRefVariableV9Schema,
  EntityLookupVariableV9Schema
]);

// src/models/variable.v18.schema.ts
var import_v360 = require("zod/v3");

// src/models/entity-mode.v35.schema.ts
var import_v352 = require("zod/v3");

// src/models/entity-mode.v31.schema.ts
var import_v351 = require("zod/v3");
var EntityModeV31Schema = import_v351.z.object({
  uid: EntityModeUidSchema,
  label: TranslatableTextV2Schema,
  icon: import_v351.z.string().optional(),
  arrival: import_v351.z.enum(["off", "on"]),
  locked: import_v351.z.literal(true).optional(),
  gameDisplay: import_v351.z.object({ color: import_v351.z.string() }).optional(),
  updates: import_v351.z.array(VariableUpdateV26Schema).default([])
});
var StackOrderEntryV31Schema = import_v351.z.object({
  spawnUid: EntitySpawnUidSchema,
  modeUid: EntityModeUidSchema
});

// src/models/entity-mode.v35.schema.ts
var ListOptionV35Schema = import_v352.z.union([
  VariableChoiceUidSchema,
  DataTableRowUidSchema
]);
var ModeListUpdateV35Schema = import_v352.z.discriminatedUnion("kind", [
  import_v352.z.object({
    kind: import_v352.z.literal("add"),
    variableUid: VariableUidSchema,
    options: import_v352.z.array(ListOptionV35Schema)
  }),
  import_v352.z.object({
    kind: import_v352.z.literal("remove"),
    variableUid: VariableUidSchema,
    options: import_v352.z.array(ListOptionV35Schema)
  }),
  import_v352.z.object({
    kind: import_v352.z.literal("choose"),
    key: import_v352.z.string(),
    variableUid: VariableUidSchema,
    count: import_v352.z.number().int().positive(),
    options: import_v352.z.array(ListOptionV35Schema)
  })
]);
var EntityModeV35Schema = EntityModeV31Schema.extend({
  lists: import_v352.z.array(ModeListUpdateV35Schema).optional()
});

// src/models/variable.v16.schema.ts
var import_v358 = require("zod/v3");

// src/models/variable.v11.schema.ts
var import_v353 = require("zod/v3");
var VariableLabelV27Schema = import_v353.z.object({
  label: TranslatableTextV2Schema.optional()
});
var ChoiceOptionV27Schema = ChoiceOptionV1Schema.extend({
  label: TranslatableTextV2Schema
});
var NumberVariableV11Schema = NumberVariableV8Schema.merge(
  VariableLabelV27Schema
);
var TextVariableV11Schema = TextVariableV8Schema.merge(
  VariableLabelV27Schema
);
var BooleanVariableV11Schema = BooleanVariableV8Schema.merge(
  VariableLabelV27Schema
);
var ChoiceVariableV11Schema = ChoiceVariableV8Schema.merge(
  VariableLabelV27Schema
).extend({
  options: import_v353.z.array(ChoiceOptionV27Schema).optional()
});
var FormulaVariableV11Schema = FormulaVariableV8Schema.merge(
  VariableLabelV27Schema
);
var RollVariableV11Schema = RollVariableV10Schema.merge(
  VariableLabelV27Schema
);
var DataTableRefVariableV11Schema = DataTableRefVariableV8Schema.merge(
  VariableLabelV27Schema
);
var DataTableLookupVariableV11Schema = DataTableLookupVariableV8Schema.merge(VariableLabelV27Schema);
var ImageVariableV11Schema = ImageVariableV8Schema.merge(
  VariableLabelV27Schema
);
var DataTableDirectLookupVariableV11Schema = DataTableDirectLookupVariableV8Schema.merge(VariableLabelV27Schema);
var EntityRefVariableV11Schema = EntityRefVariableV9Schema.merge(
  VariableLabelV27Schema
);
var EntityLookupVariableV11Schema = EntityLookupVariableV9Schema.merge(
  VariableLabelV27Schema
);
var VariableV11Schema = import_v353.z.discriminatedUnion("type", [
  NumberVariableV11Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV11Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema
]);

// src/models/variable.v14.schema.ts
var import_v356 = require("zod/v3");

// src/models/variable.v12.schema.ts
var import_v354 = require("zod/v3");
var EntitySpawnRefVariableV12Schema = EntityRefVariableV9Schema.merge(
  VariableLabelV27Schema
).extend({
  type: import_v354.z.literal("entitySpawnRef")
});
var VariableV12Schema = import_v354.z.discriminatedUnion("type", [
  NumberVariableV11Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV11Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV12Schema
]);

// src/models/variable.v13.schema.ts
var import_v355 = require("zod/v3");
var NumberVariableV13Schema = NumberVariableV11Schema.extend({
  maxVariable: VariableUidSchema.nullable().optional()
});
var VariableV13Schema = import_v355.z.discriminatedUnion("type", [
  NumberVariableV13Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV11Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV12Schema
]);

// src/models/variable.v14.schema.ts
var GameDisplayShapeV14Schema = import_v356.z.object({
  kind: import_v356.z.string(),
  visibility: import_v356.z.string()
});
var GameDisplayPortraitV14Schema = import_v356.z.object({
  kind: import_v356.z.string(),
  place: import_v356.z.string()
});
var NumberGameDisplayV14Schema = import_v356.z.object({
  color: import_v356.z.string(),
  icon: import_v356.z.string().optional(),
  audience: import_v356.z.string().optional(),
  pipsIcon: import_v356.z.string().optional(),
  strip: GameDisplayShapeV14Schema.optional(),
  token: GameDisplayShapeV14Schema.optional(),
  portrait: GameDisplayPortraitV14Schema.optional()
});
var FormulaGameDisplayV14Schema = NumberGameDisplayV14Schema.extend({
  max: import_v356.z.number().optional(),
  maxVariable: VariableUidSchema.optional()
});
var SpawnRefGameDisplayV14Schema = import_v356.z.object({
  places: import_v356.z.object({
    strip: import_v356.z.string().optional(),
    token: import_v356.z.string().optional(),
    portrait: import_v356.z.boolean().optional()
  }).optional(),
  audience: import_v356.z.string().optional()
});
var NumberVariableV14Schema = NumberVariableV13Schema.extend({
  gameDisplay: NumberGameDisplayV14Schema.optional()
});
var FormulaVariableV14Schema = FormulaVariableV11Schema.extend({
  gameDisplay: FormulaGameDisplayV14Schema.optional()
});
var EntitySpawnRefVariableV14Schema = EntitySpawnRefVariableV12Schema.extend({
  gameDisplay: SpawnRefGameDisplayV14Schema.optional()
});
var VariableV14Schema = import_v356.z.discriminatedUnion("type", [
  NumberVariableV14Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV14Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV14Schema
]);

// src/models/variable.v15.schema.ts
var import_v357 = require("zod/v3");
var NumberVariableV15Schema = NumberVariableV14Schema.extend({
  refresh: import_v357.z.string().optional()
});
var VariableV15Schema = import_v357.z.discriminatedUnion("type", [
  NumberVariableV15Schema,
  TextVariableV11Schema,
  BooleanVariableV11Schema,
  ChoiceVariableV11Schema,
  FormulaVariableV14Schema,
  RollVariableV11Schema,
  DataTableRefVariableV11Schema,
  DataTableLookupVariableV11Schema,
  ImageVariableV11Schema,
  DataTableDirectLookupVariableV11Schema,
  EntityRefVariableV11Schema,
  EntityLookupVariableV11Schema,
  EntitySpawnRefVariableV14Schema
]);

// src/models/variable.v16.schema.ts
var CategoryByDatasetV16Schema = import_v358.z.record(
  import_v358.z.string(),
  DatasetCategoryUidSchema
);
var ranked = { categoryByDataset: CategoryByDatasetV16Schema.optional() };
var NumberVariableV16Schema = NumberVariableV15Schema.omit({
  icon: true
}).extend(ranked);
var TextVariableV16Schema = TextVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var BooleanVariableV16Schema = BooleanVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var ChoiceVariableV16Schema = ChoiceVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var FormulaVariableV16Schema = FormulaVariableV14Schema.omit({
  icon: true
}).extend(ranked);
var RollVariableV16Schema = RollVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var DataTableRefVariableV16Schema = DataTableRefVariableV11Schema.omit({ icon: true }).extend(ranked);
var DataTableLookupVariableV16Schema = DataTableLookupVariableV11Schema.omit({ icon: true }).extend(ranked);
var ImageVariableV16Schema = ImageVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var DataTableDirectLookupVariableV16Schema = DataTableDirectLookupVariableV11Schema.omit({ icon: true }).extend(ranked);
var EntityRefVariableV16Schema = EntityRefVariableV11Schema.omit({
  icon: true
}).extend(ranked);
var EntityLookupVariableV16Schema = EntityLookupVariableV11Schema.omit(
  { icon: true }
).extend(ranked);
var EntitySpawnRefVariableV16Schema = EntitySpawnRefVariableV14Schema.omit({ icon: true }).extend(ranked);
var VariableV16Schema = import_v358.z.discriminatedUnion("type", [
  NumberVariableV16Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV16Schema,
  RollVariableV16Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v17.schema.ts
var import_v359 = require("zod/v3");
var NumberVariableV17Schema = NumberVariableV16Schema.omit({
  gameDisplay: true
});
var FormulaVariableV17Schema = FormulaVariableV16Schema.omit({
  gameDisplay: true
});
var VariableV17Schema = import_v359.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV16Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v18.schema.ts
var ActionListLineV42Schema = import_v360.z.object({
  kind: import_v360.z.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  options: import_v360.z.array(ListOptionV35Schema)
});
var ActionEntityListLineV42Schema = import_v360.z.object({
  kind: import_v360.z.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  entityUids: import_v360.z.array(EntityUidSchema)
});
var ActionSectionsV42Schema = ActionSectionsV26Schema.extend({
  lists: import_v360.z.array(ActionListLineV42Schema).optional(),
  entityLists: import_v360.z.array(ActionEntityListLineV42Schema).optional()
});
var RollVariableV18Schema = RollVariableV16Schema.extend({
  lists: import_v360.z.array(ActionListLineV42Schema).optional(),
  entityLists: import_v360.z.array(ActionEntityListLineV42Schema).optional()
});
var VariableV18Schema = import_v360.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV18Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/action-outcome.v45.schema.ts
var ActionRequirementComparatorV45Schema = import_v361.z.enum([
  "eq",
  "ne",
  "lt",
  "le",
  "gt",
  "ge",
  "contains"
]);
var ActionRequirementV45Schema = import_v361.z.object({
  left: import_v361.z.string(),
  comparator: ActionRequirementComparatorV45Schema,
  right: import_v361.z.string(),
  hidden: import_v361.z.boolean().optional()
});
var ActionOutcomeKindV45Schema = import_v361.z.enum([
  "requirements",
  "otherwise",
  "always"
]);
var ActionZoneV45Schema = import_v361.z.lazy(
  () => import_v361.z.object({
    roll: ActionRollV26Schema.optional(),
    updates: import_v361.z.array(VariableUpdateV26Schema).optional(),
    lists: import_v361.z.array(ActionListLineV42Schema).optional(),
    entityLists: import_v361.z.array(ActionEntityListLineV42Schema).optional(),
    log: import_v361.z.string().optional(),
    outcomes: import_v361.z.array(ActionOutcomeV45Schema).optional()
  })
);
var ActionOutcomeV45Schema = import_v361.z.lazy(
  () => import_v361.z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: import_v361.z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV45Schema
  })
);
var withActionZoneV45 = { zone: ActionZoneV45Schema.optional() };

// src/models/chunk.v2.schema.ts
var import_v362 = require("zod/v3");
var ChunkBaseV2Schema = import_v362.z.object({
  uid: ChunkUidSchema,
  name: import_v362.z.string().optional(),
  blockStyle: ChunkBlockStyleV1Schema.optional(),
  headingLevel: ChunkHeadingLevelV1Schema.optional(),
  headingMode: ChunkHeadingModeV1Schema.optional()
});
var ChunkTextV2Schema = ChunkBaseV2Schema.extend({
  type: import_v362.z.literal("text"),
  content: import_v362.z.string(),
  mentionedEntitiesUids: import_v362.z.array(EntityUidSchema).optional()
});
var ChunkTextProxyV2Schema = ChunkBaseV2Schema.extend({
  type: import_v362.z.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV2Schema = ChunkBaseV2Schema.extend({
  type: import_v362.z.literal("gallery"),
  assetUids: import_v362.z.array(AssetUidSchema).default([])
});
var ChunkRandomV2Schema = ChunkBaseV2Schema.extend({
  type: import_v362.z.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: import_v362.z.boolean().optional()
});
var ChunkV2Schema = import_v362.z.discriminatedUnion("type", [
  ChunkTextV2Schema,
  ChunkTextProxyV2Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v11.schema.ts
var import_v363 = require("zod/v3");
var ChunkTextV11Schema = ChunkBaseV2Schema.extend({
  type: import_v363.z.literal("text"),
  content: import_v363.z.string(),
  mentionedEntitiesUids: import_v363.z.array(EntityUidSchema).optional(),
  wrappedInEntityUid: EntityUidSchema.optional()
});
var ChunkV11Schema = import_v363.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v12.schema.ts
var import_v364 = require("zod/v3");
var ChunkMarkdownV12Schema = ChunkBaseV2Schema.extend({
  type: import_v364.z.literal("markdown"),
  content: import_v364.z.string()
});
var ChunkV12Schema = import_v364.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema
]);

// src/models/chunk.v46.schema.ts
var import_v365 = require("zod/v3");
var DataTableConditionV46Schema = import_v365.z.object({
  columnUid: DataTableColumnUidSchema,
  values: import_v365.z.array(
    import_v365.z.union([import_v365.z.boolean(), VariableChoiceUidSchema, DataTableRowUidSchema])
  )
});
var ChunkDataTableV46Schema = ChunkBaseV2Schema.extend({
  type: import_v365.z.literal("dataTable"),
  /** In this document, or in a bundle its `requires` names. */
  dataTableUid: DataTableUidSchema,
  /**
   * The columns to show; absent: every one. They show in the TABLE's order,
   * not this list's. A column the table no longer has is skipped; when none
   * is left, a reader shows an empty block, never the whole table.
   */
  columnUids: import_v365.z.array(DataTableColumnUidSchema).optional(),
  /** Every line must hold, for a row to show. Absent or empty: every row. */
  onlyRows: import_v365.z.array(DataTableConditionV46Schema).optional()
});
var ChunkV46Schema = import_v365.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema,
  ChunkDataTableV46Schema
]);

// src/models/chunk.v49.schema.ts
var DataTableComparatorV49Schema = ActionRequirementComparatorV45Schema.exclude(["contains"]);
var DataTableNumberConditionV49Schema = import_v366.z.object({
  columnUid: DataTableColumnUidSchema,
  comparator: DataTableComparatorV49Schema,
  value: import_v366.z.number()
});
var DataTableConditionV49Schema = import_v366.z.union([
  DataTableNumberConditionV49Schema.strict(),
  DataTableConditionV46Schema.strict()
]);
var ChunkDataTableV49Schema = ChunkDataTableV46Schema.extend({
  /**
   * Every line must hold, for a row to show; two on the same column make a
   * range, from 10 to 50. Absent or empty: every row.
   */
  onlyRows: import_v366.z.array(DataTableConditionV49Schema).optional()
});
var ChunkV49Schema = import_v366.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema,
  ChunkDataTableV49Schema
]);

// src/models/data-table.v4.schema.ts
var import_v368 = require("zod/v3");

// src/models/data-table.v3.schema.ts
var import_v367 = require("zod/v3");
var DataTableRowV3Schema = import_v367.z.object({
  uid: DataTableRowUidSchema,
  data: import_v367.z.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV3Schema = import_v367.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_v367.z.string().optional(),
  weight: import_v367.z.number().optional(),
  adminOnly: import_v367.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_v367.z.array(DataTableColumnV2Schema).default([]),
  rows: import_v367.z.array(DataTableRowV3Schema).default([])
});

// src/models/data-table.v4.schema.ts
var DataTableColumnChoiceV4Schema = DataTableColumnChoiceV2Schema.extend({
  options: import_v368.z.array(ChoiceOptionV27Schema).optional()
});
var DataTableColumnV4Schema = import_v368.z.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV4Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableV4Schema = import_v368.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_v368.z.string().optional(),
  weight: import_v368.z.number().optional(),
  adminOnly: import_v368.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_v368.z.array(DataTableColumnV4Schema).default([]),
  rows: import_v368.z.array(DataTableRowV3Schema).default([])
});

// src/models/attributes-set.v40.schema.ts
var import_v374 = require("zod/v3");

// src/models/dataset.v2.schema.ts
var import_v369 = require("zod/v3");
var DatasetTargetV2Schema = import_v369.z.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV2Schema = import_v369.z.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: import_v369.z.number().optional(),
  targets: import_v369.z.array(DatasetTargetV2Schema).default([]),
  targetTagsGroup: import_v369.z.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dataset.v6.schema.ts
var import_v373 = require("zod/v3");

// src/models/dataset.v5.schema.ts
var import_v372 = require("zod/v3");

// src/models/dataset.v4.schema.ts
var import_v371 = require("zod/v3");

// src/models/dataset.v3.schema.ts
var import_v370 = require("zod/v3");
var DatasetV3Schema = DatasetV2Schema.extend({
  targetsSubtypes: import_v370.z.array(EntitySubtypeUidSchema).default([])
});

// src/models/dataset.v4.schema.ts
var DatasetV4Schema = DatasetV3Schema.merge(WithIconV1Schema).extend({
  adminOnly: import_v371.z.boolean().optional()
});

// src/models/dataset.v5.schema.ts
var DatasetV5Schema = DatasetV4Schema.extend({
  laneWidgetUids: import_v372.z.array(WidgetUidSchema).optional()
});

// src/models/dataset.v6.schema.ts
var DatasetConditionV6Schema = import_v373.z.object({
  variableUid: VariableUidSchema,
  values: import_v373.z.array(
    import_v373.z.union([VariableChoiceUidSchema, DataTableRowUidSchema, EntityUidSchema])
  )
});
var DatasetV6Schema = DatasetV5Schema.extend({
  onlyIf: import_v373.z.array(DatasetConditionV6Schema).optional()
});

// src/models/attributes-set.v40.schema.ts
var AttributesSetLaneV40Schema = import_v374.z.object({
  uid: AttributesSetLaneUidSchema,
  weight: import_v374.z.number()
});
var AttributesSetV40Schema = import_v374.z.object({
  uid: AttributesSetUidSchema,
  name: import_v374.z.string(),
  targets: import_v374.z.array(DatasetTargetV2Schema).default([]),
  targetsSubtypes: import_v374.z.array(EntitySubtypeUidSchema).default([]),
  targetTagsGroup: import_v374.z.enum(["every", "some"]).optional(),
  onlyIf: import_v374.z.array(DatasetConditionV6Schema).optional(),
  lanes: import_v374.z.array(AttributesSetLaneV40Schema).default([]),
  widgetUids: import_v374.z.array(WidgetUidSchema).default([])
});

// src/models/dataset.v9.schema.ts
var import_v376 = require("zod/v3");

// src/models/dataset.v7.schema.ts
var import_v375 = require("zod/v3");
var DatasetCategoryV7Schema = import_v375.z.object({
  uid: DatasetCategoryUidSchema,
  name: import_v375.z.string(),
  icon: import_v375.z.string()
});
var DatasetV7Schema = DatasetV6Schema.extend({
  categories: import_v375.z.array(DatasetCategoryV7Schema).optional()
});

// src/models/dataset.v8.schema.ts
var DatasetV8Schema = DatasetV7Schema.omit({ laneWidgetUids: true });

// src/models/dataset.v9.schema.ts
var DatasetV9Schema = DatasetV8Schema.extend({
  variablesOrder: import_v376.z.array(VariableUidSchema).default([])
});

// src/models/dialect.v3.schema.ts
var import_v377 = require("zod/v3");
var DialectV3Schema = import_v377.z.object({
  uid: DialectUidSchema,
  name: import_v377.z.string(),
  fontFamily: import_v377.z.string().optional(),
  order: import_v377.z.number().optional(),
  spokenByEntitiesUids: import_v377.z.array(EntityUidSchema).default([])
});

// src/models/entity.v19.schema.ts
var import_v3104 = require("zod/v3");

// src/models/action-outcome.v51.schema.ts
var import_v379 = require("zod/v3");

// src/models/action-outcome.v48.schema.ts
var import_v378 = require("zod/v3");
var ActionTableV48Schema = import_v378.z.object({
  key: import_v378.z.string(),
  label: import_v378.z.string(),
  randomTableUid: RandomTableUidSchema
});
var ActionZoneV48Schema = import_v378.z.lazy(
  () => import_v378.z.object({
    roll: ActionRollV26Schema.optional(),
    table: ActionTableV48Schema.optional(),
    updates: import_v378.z.array(VariableUpdateV26Schema).optional(),
    lists: import_v378.z.array(ActionListLineV42Schema).optional(),
    entityLists: import_v378.z.array(ActionEntityListLineV42Schema).optional(),
    log: import_v378.z.string().optional(),
    outcomes: import_v378.z.array(ActionOutcomeV48Schema).optional()
  })
);
var ActionOutcomeV48Schema = import_v378.z.lazy(
  () => import_v378.z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: import_v378.z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV48Schema
  })
);
var withActionZoneV48 = { zone: ActionZoneV48Schema.optional() };

// src/models/action-outcome.v51.schema.ts
var ActionEntityListLineV51Schema = ActionEntityListLineV42Schema.extend({ quantity: import_v379.z.string().optional() });
var ActionZoneV51Schema = import_v379.z.lazy(
  () => import_v379.z.object({
    roll: ActionRollV26Schema.optional(),
    table: ActionTableV48Schema.optional(),
    updates: import_v379.z.array(VariableUpdateV26Schema).optional(),
    lists: import_v379.z.array(ActionListLineV42Schema).optional(),
    entityLists: import_v379.z.array(ActionEntityListLineV51Schema).optional(),
    log: import_v379.z.string().optional(),
    outcomes: import_v379.z.array(ActionOutcomeV51Schema).optional()
  })
);
var ActionOutcomeV51Schema = import_v379.z.lazy(
  () => import_v379.z.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: import_v379.z.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV51Schema
  })
);
var withEntityQuantityV51 = {
  entityLists: import_v379.z.array(ActionEntityListLineV51Schema).optional(),
  zone: ActionZoneV51Schema.optional()
};

// src/models/entity-action.v5.schema.ts
var import_v384 = require("zod/v3");

// src/models/action-prompt.v44.schema.ts
var import_v380 = require("zod/v3");
var ActionPromptOptionKeyV44Schema = import_v380.z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
var ActionPromptOptionV44Schema = import_v380.z.object({
  key: ActionPromptOptionKeyV44Schema,
  label: import_v380.z.string()
});
var base = { key: import_v380.z.string().min(1), label: import_v380.z.string() };
var ActionPromptV44Schema = import_v380.z.discriminatedUnion("kind", [
  import_v380.z.object({
    ...base,
    kind: import_v380.z.literal("number"),
    defaultNumber: import_v380.z.number().optional()
  }),
  import_v380.z.object({
    ...base,
    kind: import_v380.z.literal("boolean"),
    defaultBoolean: import_v380.z.boolean().optional()
  }),
  import_v380.z.object({
    ...base,
    kind: import_v380.z.literal("text"),
    defaultValue: import_v380.z.string().optional()
  }),
  import_v380.z.object({
    ...base,
    kind: import_v380.z.literal("choice"),
    options: import_v380.z.array(ActionPromptOptionV44Schema)
  })
]);

// src/models/entity-action.v4.schema.ts
var import_v383 = require("zod/v3");

// src/models/entity-action.v3.schema.ts
var import_v382 = require("zod/v3");

// src/models/entity-action.v2.schema.ts
var import_v381 = require("zod/v3");
var EntityActionV2Schema = import_v381.z.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: import_v381.z.number().nullable().optional(),
  type: import_v381.z.literal("roll"),
  diceFormula: import_v381.z.string().optional()
}).merge(ActionSectionsV26Schema);

// src/models/entity-action.v3.schema.ts
var EntityActionV3Schema = EntityActionV2Schema.extend({
  type: import_v382.z.literal("roll").optional()
});

// src/models/entity-action.v4.schema.ts
var EntityActionV4Schema = EntityActionV3Schema.extend({
  lists: import_v383.z.array(ActionListLineV42Schema).optional(),
  entityLists: import_v383.z.array(ActionEntityListLineV42Schema).optional()
});

// src/models/entity-action.v5.schema.ts
var EntityActionV5Schema = EntityActionV4Schema.extend({
  prompts: import_v384.z.array(ActionPromptV44Schema).optional()
});

// src/models/entity-action.v6.schema.ts
var EntityActionV6Schema = EntityActionV5Schema.extend(withActionZoneV45);

// src/models/entity-action.v7.schema.ts
var EntityActionV7Schema = EntityActionV6Schema.extend(withActionZoneV48);

// src/models/entity-action.v8.schema.ts
var EntityActionV8Schema = EntityActionV7Schema.extend(
  withEntityQuantityV51
);

// src/models/entity.v18.schema.ts
var import_v3103 = require("zod/v3");

// src/models/entity.v17.schema.ts
var import_v3102 = require("zod/v3");

// src/models/entity.v16.schema.ts
var import_v3100 = require("zod/v3");

// src/models/entity.v13.schema.ts
var import_v398 = require("zod/v3");

// src/models/entity.v11.schema.ts
var import_v396 = require("zod/v3");

// src/mixins/with-scenes.v2.schema.ts
var import_v385 = require("zod/v3");
var WithScenesV2Schema = import_v385.z.object({
  scenesUids: import_v385.z.array(SceneUidSchema).default([])
});

// src/models/entity.v10.schema.ts
var import_v395 = require("zod/v3");

// src/models/entity.v9.schema.ts
var import_v394 = require("zod/v3");

// src/models/entity.v8.schema.ts
var import_v393 = require("zod/v3");

// src/models/entity-shortcut.v31.schema.ts
var import_v386 = require("zod/v3");
var ShortcutActionFromV31Schema = import_v386.z.discriminatedUnion("kind", [
  import_v386.z.object({ kind: import_v386.z.literal("subject") }),
  import_v386.z.object({ kind: import_v386.z.literal("linked"), entityUid: EntityUidSchema }),
  import_v386.z.object({ kind: import_v386.z.literal("held"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutV31Schema = import_v386.z.discriminatedUnion("kind", [
  import_v386.z.object({
    kind: import_v386.z.literal("action"),
    actionKey: import_v386.z.string(),
    from: ShortcutActionFromV31Schema
  }),
  import_v386.z.object({ kind: import_v386.z.literal("item"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutRowV31Schema = import_v386.z.object({
  slots: import_v386.z.array(EntityShortcutV31Schema.nullable())
});

// src/models/entity.v7.schema.ts
var import_v392 = require("zod/v3");

// src/models/entity.v6.schema.ts
var import_v391 = require("zod/v3");

// src/models/entity.v4.schema.ts
var import_v390 = require("zod/v3");

// src/models/entity.v3.schema.ts
var import_v389 = require("zod/v3");

// src/mixins/with-archive.v2.schema.ts
var import_v387 = require("zod/v3");
var WithArchiveV2Schema = import_v387.z.object({
  isArchived: import_v387.z.boolean().default(false)
});

// src/mixins/with-pages.v2.schema.ts
var import_v388 = require("zod/v3");
var WithPagesV2Schema = import_v388.z.object({
  pagesOrder: import_v388.z.array(PageUidSchema).default([])
});

// src/models/entity.v3.schema.ts
var EntityBaseV3Schema = import_v389.z.object({
  uid: EntityUidSchema,
  displayName: import_v389.z.string().optional(),
  description: import_v389.z.string().optional(),
  tagsUid: import_v389.z.array(TagUidSchema).default([]),
  sheetOverrides: import_v389.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV3Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("character")
});
var CreatureEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("creature")
});
var GroupEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("group"),
  ranks: import_v389.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v389.z.array(EntityUidSchema).default([])
});
var PlaceEntityV3Schema = EntityBaseV3Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v389.z.literal("place") });
var ItemEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("item")
});
var NoteEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("note")
});
var AbilityEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("ability")
});
var StoryEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("story")
});
var EventEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_v389.z.literal("event")
});
var EntityV3Schema = import_v389.z.discriminatedUnion("type", [
  CharacterEntityV3Schema,
  CreatureEntityV3Schema,
  GroupEntityV3Schema,
  PlaceEntityV3Schema,
  ItemEntityV3Schema,
  NoteEntityV3Schema,
  AbilityEntityV3Schema,
  StoryEntityV3Schema,
  EventEntityV3Schema
]);

// src/models/entity.v4.schema.ts
var EntityBaseV4Schema = EntityBaseV3Schema.merge(WithCreditV1Schema);
var CharacterEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("character")
});
var CreatureEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("creature")
});
var GroupEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("group"),
  ranks: import_v390.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v390.z.array(EntityUidSchema).default([])
});
var PlaceEntityV4Schema = EntityBaseV4Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v390.z.literal("place") });
var ItemEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("item")
});
var NoteEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("note")
});
var AbilityEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("ability")
});
var StoryEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("story")
});
var EventEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_v390.z.literal("event")
});
var EntityV4Schema = import_v390.z.discriminatedUnion("type", [
  CharacterEntityV4Schema,
  CreatureEntityV4Schema,
  GroupEntityV4Schema,
  PlaceEntityV4Schema,
  ItemEntityV4Schema,
  NoteEntityV4Schema,
  AbilityEntityV4Schema,
  StoryEntityV4Schema,
  EventEntityV4Schema
]);

// src/models/entity.v6.schema.ts
var EntityBaseV6Schema = EntityBaseV4Schema.extend({
  actions: import_v391.z.array(EntityActionV2Schema).default([])
});
var CharacterEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("character")
});
var CreatureEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("creature")
});
var GroupEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("group"),
  ranks: import_v391.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v391.z.array(EntityUidSchema).default([])
});
var PlaceEntityV6Schema = EntityBaseV6Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v391.z.literal("place") });
var ItemEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("item")
});
var NoteEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("note")
});
var AbilityEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("ability")
});
var StoryEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("story")
});
var EventEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_v391.z.literal("event")
});
var EntityV6Schema = import_v391.z.discriminatedUnion("type", [
  CharacterEntityV6Schema,
  CreatureEntityV6Schema,
  GroupEntityV6Schema,
  PlaceEntityV6Schema,
  ItemEntityV6Schema,
  NoteEntityV6Schema,
  AbilityEntityV6Schema,
  StoryEntityV6Schema,
  EventEntityV6Schema
]);

// src/models/entity.v7.schema.ts
var EntityBaseV7Schema = EntityBaseV6Schema.extend({
  subtypeUid: EntitySubtypeUidSchema.optional()
});
var CharacterEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("character")
});
var CreatureEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("creature")
});
var GroupEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("group"),
  ranks: import_v392.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v392.z.array(EntityUidSchema).default([])
});
var PlaceEntityV7Schema = EntityBaseV7Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v392.z.literal("place") });
var ItemEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("item")
});
var NoteEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("note")
});
var AbilityEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("ability")
});
var StoryEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("story")
});
var EventEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_v392.z.literal("event")
});
var EntityV7Schema = import_v392.z.discriminatedUnion("type", [
  CharacterEntityV7Schema,
  CreatureEntityV7Schema,
  GroupEntityV7Schema,
  PlaceEntityV7Schema,
  ItemEntityV7Schema,
  NoteEntityV7Schema,
  AbilityEntityV7Schema,
  StoryEntityV7Schema,
  EventEntityV7Schema
]);

// src/models/entity.v8.schema.ts
var ItemKindV31Schema = import_v393.z.discriminatedUnion("kind", [
  import_v393.z.object({
    kind: import_v393.z.literal("container"),
    slots: import_v393.z.number().int().positive()
  }),
  import_v393.z.object({ kind: import_v393.z.literal("countable") })
]);
var EntityBaseV8Schema = EntityBaseV7Schema.extend({
  actions: import_v393.z.array(EntityActionV3Schema).default([]),
  modes: import_v393.z.array(EntityModeV31Schema).default([]),
  stackOrder: import_v393.z.array(StackOrderEntryV31Schema).optional(),
  item: ItemKindV31Schema.optional(),
  synonyms: import_v393.z.array(import_v393.z.string()).optional(),
  shortcutRows: import_v393.z.array(EntityShortcutRowV31Schema).optional()
});
var CharacterEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("character")
});
var CreatureEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("creature")
});
var GroupEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("group"),
  ranks: import_v393.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v393.z.array(EntityUidSchema).default([])
});
var PlaceEntityV8Schema = EntityBaseV8Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v393.z.literal("place") });
var ItemEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("item")
});
var NoteEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("note")
});
var AbilityEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("ability")
});
var StoryEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("story")
});
var EventEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_v393.z.literal("event")
});
var EntityV8Schema = import_v393.z.discriminatedUnion("type", [
  CharacterEntityV8Schema,
  CreatureEntityV8Schema,
  GroupEntityV8Schema,
  PlaceEntityV8Schema,
  ItemEntityV8Schema,
  NoteEntityV8Schema,
  AbilityEntityV8Schema,
  StoryEntityV8Schema,
  EventEntityV8Schema
]);

// src/models/entity.v9.schema.ts
var EntityBaseV9Schema = EntityBaseV8Schema.omit({
  credit: true
}).merge(WithArtistCreditV1Schema);
var CharacterEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("character")
});
var CreatureEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("creature")
});
var GroupEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("group"),
  ranks: import_v394.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v394.z.array(EntityUidSchema).default([])
});
var PlaceEntityV9Schema = EntityBaseV9Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v394.z.literal("place") });
var ItemEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("item")
});
var NoteEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("note")
});
var AbilityEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("ability")
});
var StoryEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("story")
});
var EventEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_v394.z.literal("event")
});
var EntityV9Schema = import_v394.z.discriminatedUnion("type", [
  CharacterEntityV9Schema,
  CreatureEntityV9Schema,
  GroupEntityV9Schema,
  PlaceEntityV9Schema,
  ItemEntityV9Schema,
  NoteEntityV9Schema,
  AbilityEntityV9Schema,
  StoryEntityV9Schema,
  EventEntityV9Schema
]);

// src/models/entity.v10.schema.ts
var EntityBaseV10Schema = EntityBaseV9Schema.merge(
  WithIconV1Schema
).extend({
  hue: import_v395.z.number().nullable().optional()
});
var CharacterEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("character")
});
var CreatureEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("creature")
});
var GroupEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("group"),
  ranks: import_v395.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v395.z.array(EntityUidSchema).default([])
});
var PlaceEntityV10Schema = EntityBaseV10Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v395.z.literal("place") });
var ItemEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("item")
});
var NoteEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("note")
});
var AbilityEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("ability")
});
var StoryEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("story")
});
var EventEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_v395.z.literal("event")
});
var EntityV10Schema = import_v395.z.discriminatedUnion("type", [
  CharacterEntityV10Schema,
  CreatureEntityV10Schema,
  GroupEntityV10Schema,
  PlaceEntityV10Schema,
  ItemEntityV10Schema,
  NoteEntityV10Schema,
  AbilityEntityV10Schema,
  StoryEntityV10Schema,
  EventEntityV10Schema
]);

// src/models/entity.v11.schema.ts
var EntityBaseV11Schema = EntityBaseV10Schema.extend({
  modes: import_v396.z.array(EntityModeV35Schema).default([])
});
var CharacterEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("character")
});
var CreatureEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("creature")
});
var GroupEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("group"),
  ranks: import_v396.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v396.z.array(EntityUidSchema).default([])
});
var PlaceEntityV11Schema = EntityBaseV11Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v396.z.literal("place") });
var ItemEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("item")
});
var NoteEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("note")
});
var AbilityEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("ability")
});
var StoryEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("story")
});
var EventEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_v396.z.literal("event")
});
var EntityV11Schema = import_v396.z.discriminatedUnion("type", [
  CharacterEntityV11Schema,
  CreatureEntityV11Schema,
  GroupEntityV11Schema,
  PlaceEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  AbilityEntityV11Schema,
  StoryEntityV11Schema,
  EventEntityV11Schema
]);

// src/models/entity.v12.schema.ts
var import_v397 = require("zod/v3");
var CharacterEntityV12Schema = CharacterEntityV11Schema.extend({
  activeModes: import_v397.z.array(EntityModeUidSchema).optional()
});
var EntityV12Schema = import_v397.z.discriminatedUnion("type", [
  CharacterEntityV12Schema,
  CreatureEntityV11Schema,
  GroupEntityV11Schema,
  PlaceEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  AbilityEntityV11Schema,
  StoryEntityV11Schema,
  EventEntityV11Schema
]);

// src/models/entity.v13.schema.ts
var actions = { actions: import_v398.z.array(EntityActionV4Schema).default([]) };
var EntityBaseV13Schema = EntityBaseV11Schema.extend(actions);
var CharacterEntityV13Schema = CharacterEntityV12Schema.extend(actions);
var CreatureEntityV13Schema = CreatureEntityV11Schema.extend(actions);
var GroupEntityV13Schema = GroupEntityV11Schema.extend(actions);
var PlaceEntityV13Schema = PlaceEntityV11Schema.extend(actions);
var ItemEntityV13Schema = ItemEntityV11Schema.extend(actions);
var NoteEntityV13Schema = NoteEntityV11Schema.extend(actions);
var AbilityEntityV13Schema = AbilityEntityV11Schema.extend(actions);
var StoryEntityV13Schema = StoryEntityV11Schema.extend(actions);
var EventEntityV13Schema = EventEntityV11Schema.extend(actions);
var EntityV13Schema = import_v398.z.discriminatedUnion("type", [
  CharacterEntityV13Schema,
  CreatureEntityV13Schema,
  GroupEntityV13Schema,
  PlaceEntityV13Schema,
  ItemEntityV13Schema,
  NoteEntityV13Schema,
  AbilityEntityV13Schema,
  StoryEntityV13Schema,
  EventEntityV13Schema
]);

// src/models/entity.v14.schema.ts
var import_v399 = require("zod/v3");
var EntityTypeV14Schema = import_v399.z.enum([
  ...EntityTypeV1Schema.options,
  "aspect",
  "vehicle"
]);
var unique = { unique: import_v399.z.literal(true).optional() };
var CreatureEntityV14Schema = CreatureEntityV13Schema.extend(unique);
var ItemEntityV14Schema = ItemEntityV13Schema.extend(unique);
var AspectEntityV14Schema = EntityBaseV13Schema.extend({
  type: import_v399.z.literal("aspect")
});
var VehicleEntityV14Schema = EntityBaseV13Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v399.z.literal("vehicle"), ...unique });
var EntityV14Schema = import_v399.z.discriminatedUnion("type", [
  CharacterEntityV13Schema,
  CreatureEntityV14Schema,
  GroupEntityV13Schema,
  PlaceEntityV13Schema,
  ItemEntityV14Schema,
  NoteEntityV13Schema,
  AbilityEntityV13Schema,
  AspectEntityV14Schema,
  VehicleEntityV14Schema,
  StoryEntityV13Schema,
  EventEntityV13Schema
]);

// src/models/entity.v16.schema.ts
var actions2 = { actions: import_v3100.z.array(EntityActionV6Schema).default([]) };
var EntityBaseV16Schema = EntityBaseV13Schema.extend(actions2);
var CharacterEntityV16Schema = CharacterEntityV13Schema.extend(actions2);
var CreatureEntityV16Schema = CreatureEntityV14Schema.extend(actions2);
var GroupEntityV16Schema = GroupEntityV13Schema.extend(actions2);
var PlaceEntityV16Schema = PlaceEntityV13Schema.extend(actions2);
var ItemEntityV16Schema = ItemEntityV14Schema.extend(actions2);
var NoteEntityV16Schema = NoteEntityV13Schema.extend(actions2);
var AbilityEntityV16Schema = AbilityEntityV13Schema.extend(actions2);
var AspectEntityV16Schema = AspectEntityV14Schema.extend(actions2);
var VehicleEntityV16Schema = VehicleEntityV14Schema.extend(actions2);
var StoryEntityV16Schema = StoryEntityV13Schema.extend(actions2);
var EventEntityV16Schema = EventEntityV13Schema.extend(actions2);
var EntityV16Schema = import_v3100.z.discriminatedUnion("type", [
  CharacterEntityV16Schema,
  CreatureEntityV16Schema,
  GroupEntityV16Schema,
  PlaceEntityV16Schema,
  ItemEntityV16Schema,
  NoteEntityV16Schema,
  AbilityEntityV16Schema,
  AspectEntityV16Schema,
  VehicleEntityV16Schema,
  StoryEntityV16Schema,
  EventEntityV16Schema
]);

// src/models/item-kind.v47.schema.ts
var import_v3101 = require("zod/v3");
var CurrencyV47Schema = import_v3101.z.object({
  abbreviation: import_v3101.z.string().regex(/\S/),
  position: import_v3101.z.enum(["before", "after"]),
  writesPrices: import_v3101.z.boolean()
});
var ItemKindV47Schema = import_v3101.z.discriminatedUnion("kind", [
  import_v3101.z.object({
    kind: import_v3101.z.literal("container"),
    slots: import_v3101.z.number().int().positive()
  }),
  import_v3101.z.object({
    kind: import_v3101.z.literal("countable"),
    currency: CurrencyV47Schema.optional()
  })
]);

// src/models/entity.v17.schema.ts
var item = { item: ItemKindV47Schema.optional() };
var EntityBaseV17Schema = EntityBaseV16Schema.extend(item);
var CharacterEntityV17Schema = CharacterEntityV16Schema.extend(item);
var CreatureEntityV17Schema = CreatureEntityV16Schema.extend(item);
var GroupEntityV17Schema = GroupEntityV16Schema.extend(item);
var PlaceEntityV17Schema = PlaceEntityV16Schema.extend(item);
var ItemEntityV17Schema = ItemEntityV16Schema.extend(item);
var NoteEntityV17Schema = NoteEntityV16Schema.extend(item);
var AbilityEntityV17Schema = AbilityEntityV16Schema.extend(item);
var AspectEntityV17Schema = AspectEntityV16Schema.extend(item);
var VehicleEntityV17Schema = VehicleEntityV16Schema.extend(item);
var StoryEntityV17Schema = StoryEntityV16Schema.extend(item);
var EventEntityV17Schema = EventEntityV16Schema.extend(item);
var EntityV17Schema = import_v3102.z.discriminatedUnion("type", [
  CharacterEntityV17Schema,
  CreatureEntityV17Schema,
  GroupEntityV17Schema,
  PlaceEntityV17Schema,
  ItemEntityV17Schema,
  NoteEntityV17Schema,
  AbilityEntityV17Schema,
  AspectEntityV17Schema,
  VehicleEntityV17Schema,
  StoryEntityV17Schema,
  EventEntityV17Schema
]);

// src/models/entity.v18.schema.ts
var actions3 = { actions: import_v3103.z.array(EntityActionV7Schema).default([]) };
var EntityBaseV18Schema = EntityBaseV17Schema.extend(actions3);
var CharacterEntityV18Schema = CharacterEntityV17Schema.extend(actions3);
var CreatureEntityV18Schema = CreatureEntityV17Schema.extend(actions3);
var GroupEntityV18Schema = GroupEntityV17Schema.extend(actions3);
var PlaceEntityV18Schema = PlaceEntityV17Schema.extend(actions3);
var ItemEntityV18Schema = ItemEntityV17Schema.extend(actions3);
var NoteEntityV18Schema = NoteEntityV17Schema.extend(actions3);
var AbilityEntityV18Schema = AbilityEntityV17Schema.extend(actions3);
var AspectEntityV18Schema = AspectEntityV17Schema.extend(actions3);
var VehicleEntityV18Schema = VehicleEntityV17Schema.extend(actions3);
var StoryEntityV18Schema = StoryEntityV17Schema.extend(actions3);
var EventEntityV18Schema = EventEntityV17Schema.extend(actions3);
var EntityV18Schema = import_v3103.z.discriminatedUnion("type", [
  CharacterEntityV18Schema,
  CreatureEntityV18Schema,
  GroupEntityV18Schema,
  PlaceEntityV18Schema,
  ItemEntityV18Schema,
  NoteEntityV18Schema,
  AbilityEntityV18Schema,
  AspectEntityV18Schema,
  VehicleEntityV18Schema,
  StoryEntityV18Schema,
  EventEntityV18Schema
]);

// src/models/entity.v19.schema.ts
var actions4 = { actions: import_v3104.z.array(EntityActionV8Schema).default([]) };
var EntityBaseV19Schema = EntityBaseV18Schema.extend(actions4);
var CharacterEntityV19Schema = CharacterEntityV18Schema.extend(actions4);
var CreatureEntityV19Schema = CreatureEntityV18Schema.extend(actions4);
var GroupEntityV19Schema = GroupEntityV18Schema.extend(actions4);
var PlaceEntityV19Schema = PlaceEntityV18Schema.extend(actions4);
var ItemEntityV19Schema = ItemEntityV18Schema.extend(actions4);
var NoteEntityV19Schema = NoteEntityV18Schema.extend(actions4);
var AbilityEntityV19Schema = AbilityEntityV18Schema.extend(actions4);
var AspectEntityV19Schema = AspectEntityV18Schema.extend(actions4);
var VehicleEntityV19Schema = VehicleEntityV18Schema.extend(actions4);
var StoryEntityV19Schema = StoryEntityV18Schema.extend(actions4);
var EventEntityV19Schema = EventEntityV18Schema.extend(actions4);
var EntityV19Schema = import_v3104.z.discriminatedUnion("type", [
  CharacterEntityV19Schema,
  CreatureEntityV19Schema,
  GroupEntityV19Schema,
  PlaceEntityV19Schema,
  ItemEntityV19Schema,
  NoteEntityV19Schema,
  AbilityEntityV19Schema,
  AspectEntityV19Schema,
  VehicleEntityV19Schema,
  StoryEntityV19Schema,
  EventEntityV19Schema
]);

// src/models/entity-subtype.v30.schema.ts
var import_v3105 = require("zod/v3");
var EntitySubtypeV30Schema = import_v3105.z.object({
  uid: EntitySubtypeUidSchema,
  name: TranslatableTextV2Schema,
  baseType: EntityTypeV1Schema,
  // A bare icon name, as `with-icon.v1` describes.
  icon: import_v3105.z.string().optional(),
  help: TranslatableTextV2Schema.optional()
});

// src/models/entity-subtype.v43.schema.ts
var EntitySubtypeV43Schema = EntitySubtypeV30Schema.extend({
  baseType: EntityTypeV14Schema
});

// src/models/entity-spawn.v3.schema.ts
var import_v3107 = require("zod/v3");

// src/models/entity-spawn.v2.schema.ts
var import_v3106 = require("zod/v3");
var SpawnOwnerV2Schema = import_v3106.z.discriminatedUnion("kind", [
  import_v3106.z.object({ kind: import_v3106.z.literal("entity"), uid: EntityUidSchema }),
  import_v3106.z.object({ kind: import_v3106.z.literal("spawn"), uid: EntitySpawnUidSchema })
]);
var EntitySpawnV2Schema = import_v3106.z.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  owner: SpawnOwnerV2Schema.optional(),
  label: import_v3106.z.string().optional(),
  activeModes: import_v3106.z.array(EntityModeUidSchema).optional(),
  stackOrder: import_v3106.z.array(StackOrderEntryV31Schema).optional()
}).merge(WithDataV1Schema);

// src/models/entity-spawn.v3.schema.ts
var EntitySpawnV3Schema = EntitySpawnV2Schema.extend({
  choices: import_v3107.z.record(import_v3107.z.string(), import_v3107.z.array(ListOptionV35Schema)).optional()
});

// src/models/random-table.v48.schema.ts
var import_v3109 = require("zod/v3");

// src/models/random-table.v7.schema.ts
var import_v3108 = require("zod/v3");
var RandomTableRowV7Schema = import_v3108.z.object({
  uid: RandomTableRowUidSchema,
  range: import_v3108.z.number().default(1),
  content: import_v3108.z.string(),
  randomTableRefs: import_v3108.z.record(RandomTableUidSchema).optional()
});
var RandomTableV7Schema = import_v3108.z.object({
  uid: RandomTableUidSchema,
  title: import_v3108.z.string(),
  rows: import_v3108.z.array(RandomTableRowV7Schema).default([]),
  diceFormula: import_v3108.z.string().optional()
});

// src/models/random-table.v48.schema.ts
var RandomTableRowV48Schema = RandomTableRowV7Schema.extend({
  key: import_v3109.z.string().optional()
});
var RandomTableV48Schema = RandomTableV7Schema.extend({
  rows: import_v3109.z.array(RandomTableRowV48Schema).default([])
});

// src/models/requirement.v1.schema.ts
var import_v3110 = require("zod/v3");
var ByppFileUrlV1Schema = import_v3110.z.string().url().refine(
  (url) => {
    try {
      return /\.bypp$/i.test(new URL(url).pathname);
    } catch {
      return false;
    }
  },
  { message: "must be the address of a .bypp file" }
);
var RequirementSourceV1Schema = import_v3110.z.object({
  byppUrl: ByppFileUrlV1Schema,
  bundleName: import_v3110.z.string().optional(),
  bundleVersion: import_v3110.z.string().optional()
});
var RequirementV1Schema = import_v3110.z.object({
  category: import_v3110.z.string(),
  uid: import_v3110.z.string(),
  name: import_v3110.z.string().optional(),
  from: RequirementSourceV1Schema.optional()
});

// src/models/scene.v2.schema.ts
var import_v3111 = require("zod/v3");
var SceneV2Schema = import_v3111.z.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.optional(),
  backgroundUid: SceneBackgroundUidSchema.optional(),
  lightPositionX: import_v3111.z.number().optional(),
  lightPositionY: import_v3111.z.number().optional(),
  lightPositionZ: import_v3111.z.number().optional(),
  lightIntensity: import_v3111.z.number().optional(),
  lightColor: import_v3111.z.string().optional(),
  useCustomLightPosition: import_v3111.z.boolean().optional(),
  indoorLight: import_v3111.z.boolean().optional()
});

// src/models/scene-background.v5.schema.ts
var import_v3115 = require("zod/v3");

// src/models/scene-background.v4.schema.ts
var import_v3114 = require("zod/v3");

// src/models/scene-background.v3.schema.ts
var import_v3113 = require("zod/v3");

// src/models/scene-background.v2.schema.ts
var import_v3112 = require("zod/v3");
var SceneBackgroundBaseV2Schema = import_v3112.z.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: import_v3112.z.number().optional()
});
var CustomImageSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV2Schema).extend({
  type: import_v3112.z.literal("customImage")
});
var CustomVideoSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: import_v3112.z.literal("customVideo")
});
var SceneBackgroundV2Schema = import_v3112.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV2Schema
]);

// src/models/scene-background.v3.schema.ts
var CustomImageSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV3Schema).extend({
  type: import_v3113.z.literal("customImage")
});
var CustomVideoSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: import_v3113.z.literal("customVideo")
});
var SceneBackgroundV3Schema = import_v3113.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV3Schema
]);

// src/models/scene-background.v4.schema.ts
var CustomImageSceneBackgroundV4Schema = CustomImageSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var CustomVideoSceneBackgroundV4Schema = CustomVideoSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var SceneBackgroundV4Schema = import_v3114.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV4Schema,
  CustomVideoSceneBackgroundV4Schema
]);

// src/models/scene-background.v5.schema.ts
var CustomImageSceneBackgroundV5Schema = CustomImageSceneBackgroundV4Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);
var CustomVideoSceneBackgroundV5Schema = CustomVideoSceneBackgroundV4Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);
var SceneBackgroundV5Schema = import_v3115.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV5Schema
]);

// src/models/scene-map.v5.schema.ts
var import_v3119 = require("zod/v3");

// src/models/scene-map.v4.schema.ts
var import_v3118 = require("zod/v3");

// src/models/scene-map.v3.schema.ts
var import_v3117 = require("zod/v3");

// src/models/scene-map.v2.schema.ts
var import_v3116 = require("zod/v3");
var SceneMapBaseV2Schema = import_v3116.z.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema,
  sourceFormat: import_v3116.z.string().optional()
});
var CustomImageSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: import_v3116.z.literal("customImage")
});
var CustomVideoSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_v3116.z.literal("customVideo")
});
var SceneMapV2Schema = import_v3116.z.discriminatedUnion("type", [
  CustomImageSceneMapV2Schema,
  CustomVideoSceneMapV2Schema
]);

// src/models/scene-map.v3.schema.ts
var CustomImageSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV3Schema
).extend({
  type: import_v3117.z.literal("customImage")
});
var CustomVideoSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_v3117.z.literal("customVideo")
});
var SceneMapV3Schema = import_v3117.z.discriminatedUnion("type", [
  CustomImageSceneMapV3Schema,
  CustomVideoSceneMapV3Schema
]);

// src/models/scene-map.v4.schema.ts
var CustomImageSceneMapV4Schema = CustomImageSceneMapV3Schema.merge(
  WithCreditV1Schema
);
var CustomVideoSceneMapV4Schema = CustomVideoSceneMapV3Schema.merge(
  WithCreditV1Schema
);
var SceneMapV4Schema = import_v3118.z.discriminatedUnion("type", [
  CustomImageSceneMapV4Schema,
  CustomVideoSceneMapV4Schema
]);

// src/models/scene-map.v5.schema.ts
var CustomImageSceneMapV5Schema = CustomImageSceneMapV4Schema.omit({
  credit: true
}).merge(WithArtistCreditV1Schema);
var CustomVideoSceneMapV5Schema = CustomVideoSceneMapV4Schema.omit({
  credit: true
}).merge(WithArtistCreditV1Schema);
var SceneMapV5Schema = import_v3119.z.discriminatedUnion("type", [
  CustomImageSceneMapV5Schema,
  CustomVideoSceneMapV5Schema
]);

// src/models/sheet.v8.schema.ts
var import_v3125 = require("zod/v3");

// src/models/sheet.v5.schema.ts
var import_v3124 = require("zod/v3");

// src/mixins/with-style.v3.schema.ts
var import_v3121 = require("zod/v3");

// src/mixins/with-style.v2.schema.ts
var import_v3120 = require("zod/v3");
var ObjectFitV6Schema = import_v3120.z.enum([
  "cover",
  "contain",
  "fill",
  "none",
  "scale-down"
]);
var WidgetBackgroundV6Schema = import_v3120.z.object({
  assetUid: AssetUidSchema,
  objectFit: ObjectFitV6Schema.optional()
});
var StyleV2Schema = import_v3120.z.object({
  justifyContent: import_v3120.z.string().optional(),
  alignItems: import_v3120.z.string().optional(),
  flexDirection: import_v3120.z.string().optional(),
  lineHeight: import_v3120.z.number().optional(),
  fontFamilyId: import_v3120.z.string().optional(),
  fontScale: import_v3120.z.number().optional(),
  color: import_v3120.z.string().optional(),
  paddingTop: import_v3120.z.number().optional(),
  paddingRight: import_v3120.z.number().optional(),
  paddingBottom: import_v3120.z.number().optional(),
  paddingLeft: import_v3120.z.number().optional(),
  // New in v2:
  borderWidth: import_v3120.z.number().optional(),
  borderStyle: import_v3120.z.string().optional(),
  borderColor: import_v3120.z.string().optional(),
  borderRadius: import_v3120.z.string().optional(),
  background: WidgetBackgroundV6Schema.optional()
}).nullable().optional();
var WithStyleV2Schema = import_v3120.z.object({
  style: StyleV2Schema
});

// src/mixins/with-style.v3.schema.ts
var StyleV3Schema = StyleV2Schema.unwrap().unwrap().extend({
  rotation: import_v3121.z.number().optional()
}).nullable().optional();
var WithStyleV3Schema = import_v3121.z.object({
  style: StyleV3Schema
});

// src/models/sheet.v4.schema.ts
var import_v3123 = require("zod/v3");

// src/models/sheet.v3.schema.ts
var import_v3122 = require("zod/v3");
var SheetV3Schema = import_v3122.z.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV2Schema).extend({
  name: import_v3122.z.string().optional(),
  widgetUids: import_v3122.z.array(WidgetUidSchema).default([]),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/sheet.v4.schema.ts
var SheetV4Schema = SheetV3Schema.extend({
  styles: import_v3123.z.record(import_v3123.z.string(), StyleV2Schema).optional()
});

// src/models/sheet.v5.schema.ts
var SheetV5Schema = SheetV4Schema.extend({
  styles: import_v3124.z.record(import_v3124.z.string(), StyleV3Schema).optional()
});

// src/models/sheet.v6.schema.ts
var SheetV6Schema = SheetV5Schema.merge(WithImagesUrlsV3Schema);

// src/models/sheet.v7.schema.ts
var SheetV7Schema = SheetV6Schema.merge(WithCreditV1Schema);

// src/models/sheet.v8.schema.ts
var SheetV8Schema = SheetV7Schema.extend({
  height: import_v3125.z.number().positive().optional()
});

// src/models/sheet.v9.schema.ts
var SheetV9Schema = SheetV8Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);

// src/models/tag.v2.schema.ts
var import_v3126 = require("zod/v3");
var TagV2Schema = import_v3126.z.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.optional(),
  useAsFolder: import_v3126.z.boolean().default(false)
});

// src/models/tag.v3.schema.ts
var TagV3Schema = TagV2Schema.merge(WithIconV1Schema);

// src/models/tag-category.v2.schema.ts
var TagCategoryV2Schema = TagCategoryV1Schema.merge(WithIconV1Schema);

// src/models/theme.v25.schema.ts
var import_v3130 = require("zod/v3");

// src/mixins/with-style.v6.schema.ts
var import_v3129 = require("zod/v3");

// src/mixins/with-style.v5.schema.ts
var import_v3128 = require("zod/v3");

// src/mixins/with-style.v4.schema.ts
var import_v3127 = require("zod/v3");
var StyleV4Schema = StyleV3Schema.unwrap().unwrap().extend({
  fontWeight: import_v3127.z.string().optional(),
  fontStyle: import_v3127.z.string().optional()
}).nullable().optional();
var WithStyleV4Schema = import_v3127.z.object({
  style: StyleV4Schema
});

// src/mixins/with-style.v5.schema.ts
var StyleV5Schema = StyleV4Schema.unwrap().unwrap().extend({
  marginTop: import_v3128.z.number().optional(),
  marginRight: import_v3128.z.number().optional(),
  marginBottom: import_v3128.z.number().optional(),
  marginLeft: import_v3128.z.number().optional(),
  backgroundColor: import_v3128.z.string().optional(),
  textDecoration: import_v3128.z.string().optional(),
  backgroundRepeat: import_v3128.z.boolean().optional()
}).nullable().optional();
var WithStyleV5Schema = import_v3128.z.object({
  style: StyleV5Schema
});

// src/mixins/with-style.v6.schema.ts
var SideV6Schema = import_v3129.z.number();
var SidesV6Schema = import_v3129.z.union([
  SideV6Schema,
  import_v3129.z.array(SideV6Schema).refine((sides) => sides.length === 2 || sides.length === 4, {
    message: "two values for vertical and horizontal, or four clockwise"
  })
]);
var StyleV6Schema = StyleV5Schema.unwrap().unwrap().extend({
  margin: SidesV6Schema.optional(),
  padding: SidesV6Schema.optional(),
  borderWidth: SidesV6Schema.optional()
}).nullable().optional();
var WithStyleV6Schema = import_v3129.z.object({
  style: StyleV6Schema
});

// src/models/theme.v25.schema.ts
var ThemeStyleV25Schema = StyleV6Schema.unwrap().unwrap();
var ThemeTagStyleV25Schema = import_v3130.z.object({
  tagUid: TagUidSchema,
  style: ThemeStyleV25Schema
});
var ThemeV25Schema = import_v3130.z.object({
  slug: import_v3130.z.string().optional(),
  elements: import_v3130.z.record(import_v3130.z.string(), ThemeStyleV25Schema).default({}),
  tagStyles: import_v3130.z.array(ThemeTagStyleV25Schema).default([])
});

// src/models/variable.v23.schema.ts
var import_v3135 = require("zod/v3");

// src/models/variable.v21.schema.ts
var import_v3133 = require("zod/v3");

// src/models/variable.v20.schema.ts
var import_v3132 = require("zod/v3");

// src/models/variable.v19.schema.ts
var import_v3131 = require("zod/v3");
var prompts = { prompts: import_v3131.z.array(ActionPromptV44Schema).optional() };
var ActionSectionsV44Schema = ActionSectionsV42Schema.extend(prompts);
var RollVariableV19Schema = RollVariableV18Schema.extend(prompts);
var VariableV19Schema = import_v3131.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV19Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v20.schema.ts
var ActionSectionsV45Schema = ActionSectionsV44Schema.extend(withActionZoneV45);
var RollVariableV20Schema = RollVariableV19Schema.extend(withActionZoneV45);
var VariableV20Schema = import_v3132.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV20Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v21.schema.ts
var ActionSectionsV48Schema = ActionSectionsV45Schema.extend(withActionZoneV48);
var RollVariableV21Schema = RollVariableV20Schema.extend(withActionZoneV48);
var VariableV21Schema = import_v3133.z.discriminatedUnion("type", [
  NumberVariableV17Schema,
  TextVariableV16Schema,
  BooleanVariableV16Schema,
  ChoiceVariableV16Schema,
  FormulaVariableV17Schema,
  RollVariableV21Schema,
  DataTableRefVariableV16Schema,
  DataTableLookupVariableV16Schema,
  ImageVariableV16Schema,
  DataTableDirectLookupVariableV16Schema,
  EntityRefVariableV16Schema,
  EntityLookupVariableV16Schema,
  EntitySpawnRefVariableV16Schema
]);

// src/models/variable.v22.schema.ts
var import_v3134 = require("zod/v3");
var hideable = {
  /**
   * `true`: the reader leaves this variable out of the entity's abilities,
   * the list of what it can do and use in play, its own and that of the spawns
   * it holds. On an `entitySpawnRef`, the spawns it holds are left out with
   * it, and what those spawns hold themselves; their modes still apply. Absent
   * or `false`: listed.
   *
   * Not the `ability` entity type: any variable, on any entity.
   *
   * It hides a line, not a value: formulas read it, and the sheet and the full
   * list of the entity's variables show it. What `gameDisplay` shows is
   * untouched: hit points left out keep their bar. The sheet has its own
   * `isHiddenFromSheet`; neither implies the other. It is no secret either:
   * nothing here says who may read the value.
   */
  isHiddenFromAbilities: import_v3134.z.boolean().optional()
};
var NumberVariableV22Schema = NumberVariableV17Schema.extend(hideable);
var TextVariableV22Schema = TextVariableV16Schema.extend(hideable);
var BooleanVariableV22Schema = BooleanVariableV16Schema.extend(hideable);
var ChoiceVariableV22Schema = ChoiceVariableV16Schema.extend(hideable);
var FormulaVariableV22Schema = FormulaVariableV17Schema.extend(hideable);
var RollVariableV22Schema = RollVariableV21Schema.extend(hideable);
var DataTableRefVariableV22Schema = DataTableRefVariableV16Schema.extend(hideable);
var DataTableLookupVariableV22Schema = DataTableLookupVariableV16Schema.extend(hideable);
var ImageVariableV22Schema = ImageVariableV16Schema.extend(hideable);
var DataTableDirectLookupVariableV22Schema = DataTableDirectLookupVariableV16Schema.extend(hideable);
var EntityRefVariableV22Schema = EntityRefVariableV16Schema.extend(hideable);
var EntityLookupVariableV22Schema = EntityLookupVariableV16Schema.extend(hideable);
var EntitySpawnRefVariableV22Schema = EntitySpawnRefVariableV16Schema.extend(hideable);
var VariableV22Schema = import_v3134.z.discriminatedUnion("type", [
  NumberVariableV22Schema,
  TextVariableV22Schema,
  BooleanVariableV22Schema,
  ChoiceVariableV22Schema,
  FormulaVariableV22Schema,
  RollVariableV22Schema,
  DataTableRefVariableV22Schema,
  DataTableLookupVariableV22Schema,
  ImageVariableV22Schema,
  DataTableDirectLookupVariableV22Schema,
  EntityRefVariableV22Schema,
  EntityLookupVariableV22Schema,
  EntitySpawnRefVariableV22Schema
]);

// src/models/variable.v23.schema.ts
var ActionSectionsV51Schema = ActionSectionsV48Schema.extend(
  withEntityQuantityV51
);
var RollVariableV23Schema = RollVariableV22Schema.extend(
  withEntityQuantityV51
);
var VariableV23Schema = import_v3135.z.discriminatedUnion("type", [
  NumberVariableV22Schema,
  TextVariableV22Schema,
  BooleanVariableV22Schema,
  ChoiceVariableV22Schema,
  FormulaVariableV22Schema,
  RollVariableV23Schema,
  DataTableRefVariableV22Schema,
  DataTableLookupVariableV22Schema,
  ImageVariableV22Schema,
  DataTableDirectLookupVariableV22Schema,
  EntityRefVariableV22Schema,
  EntityLookupVariableV22Schema,
  EntitySpawnRefVariableV22Schema
]);

// src/models/widget.v46.schema.ts
var import_v3148 = require("zod/v3");

// src/models/widget.v19.schema.ts
var import_v3147 = require("zod/v3");

// src/models/widget.v18.schema.ts
var import_v3146 = require("zod/v3");

// src/models/widget.v17.schema.ts
var import_v3145 = require("zod/v3");

// src/models/widget.v16.schema.ts
var import_v3144 = require("zod/v3");

// src/models/widget.v15.schema.ts
var import_v3143 = require("zod/v3");

// src/models/widget.v6.schema.ts
var import_v3138 = require("zod/v3");

// src/models/widget.v5.schema.ts
var import_v3137 = require("zod/v3");

// src/models/entity-image-format.v5.schema.ts
var import_v3136 = require("zod/v3");
var ENTITY_IMAGE_RENDITIONS = [
  "original",
  "thumbnail",
  "square",
  "closeup"
];
var EntityImageFormatV5Schema = import_v3136.z.enum(ENTITY_IMAGE_RENDITIONS);

// src/models/widget.v5.schema.ts
var EntityImageObjectFitV5Schema = import_v3137.z.enum([
  "contain",
  "cover",
  "fill",
  "none",
  "scale-down"
]);
var WidgetEntityImageV5Schema = WidgetBaseV1Schema.extend({
  type: import_v3137.z.literal("entityImage"),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional()
});
var WidgetV5Schema = import_v3137.z.discriminatedUnion("type", [
  WidgetEmptyV1Schema,
  WidgetBigNumberV1Schema,
  WidgetPlainTextV1Schema,
  WidgetToggleV1Schema,
  WidgetBulletListV1Schema,
  WidgetInlineListV1Schema,
  WidgetPipsV1Schema,
  WidgetBarV1Schema,
  WidgetEntityImageV5Schema
]);

// src/models/widget.v6.schema.ts
var WidgetEmptyV6Schema = WidgetEmptyV1Schema.merge(WithStyleV2Schema);
var WidgetBigNumberV6Schema = WidgetBigNumberV1Schema.merge(WithStyleV2Schema);
var WidgetPlainTextV6Schema = WidgetPlainTextV1Schema.merge(WithStyleV2Schema);
var WidgetToggleV6Schema = WidgetToggleV1Schema.merge(WithStyleV2Schema);
var WidgetBulletListV6Schema = WidgetBulletListV1Schema.merge(WithStyleV2Schema);
var WidgetInlineListV6Schema = WidgetInlineListV1Schema.merge(WithStyleV2Schema);
var WidgetPipsV6Schema = WidgetPipsV1Schema.merge(WithStyleV2Schema);
var WidgetBarV6Schema = WidgetBarV1Schema.merge(WithStyleV2Schema);
var WidgetEntityImageV6Schema = WidgetEntityImageV5Schema.merge(WithStyleV2Schema);
var WidgetV6Schema = import_v3138.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema,
  WidgetBigNumberV6Schema,
  WidgetPlainTextV6Schema,
  WidgetToggleV6Schema,
  WidgetBulletListV6Schema,
  WidgetInlineListV6Schema,
  WidgetPipsV6Schema,
  WidgetBarV6Schema,
  WidgetEntityImageV6Schema
]);

// src/models/widget.v7.schema.ts
var import_v3139 = require("zod/v3");
var WidgetWheelV7Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).extend({
  type: import_v3139.z.literal("wheel"),
  readingPosition: import_v3139.z.string().optional(),
  labelOrientation: import_v3139.z.string().optional(),
  radius: import_v3139.z.number().optional()
});
var WidgetV7Schema = import_v3139.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV3Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV3Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV3Schema),
  WidgetToggleV6Schema.merge(WithStyleV3Schema),
  WidgetBulletListV6Schema.merge(WithStyleV3Schema),
  WidgetInlineListV6Schema.merge(WithStyleV3Schema),
  WidgetPipsV6Schema.merge(WithStyleV3Schema),
  WidgetBarV6Schema.merge(WithStyleV3Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV3Schema),
  WidgetWheelV7Schema
]);

// src/models/widget.v8.schema.ts
var import_v3140 = require("zod/v3");
var WithWidgetActionsV8Schema = import_v3140.z.object({
  actionsVariablesUids: import_v3140.z.array(VariableUidSchema).optional()
});
var WidgetActionRollV8Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).merge(WithWidgetActionsV8Schema).extend({
  type: import_v3140.z.literal("actionRoll")
});
var WidgetV8Schema = import_v3140.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetPlainTextV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetToggleV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetBulletListV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetInlineListV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetPipsV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema),
  WidgetBarV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV3Schema).merge(
    WithWidgetActionsV8Schema
  ),
  WidgetWheelV7Schema.merge(WithWidgetActionsV8Schema),
  WidgetActionRollV8Schema
]);

// src/models/widget.v9.schema.ts
var import_v3141 = require("zod/v3");
var WidgetActionRollV9Schema = WidgetActionRollV8Schema.merge(WithCreditV1Schema);
var WidgetV9Schema = import_v3141.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithWidgetActionsV8Schema).merge(
    WithCreditV1Schema
  ),
  WidgetActionRollV9Schema
]);

// src/models/widget.v14.schema.ts
var import_v3142 = require("zod/v3");
var WidgetEntityGridV14Schema = WidgetBaseV1Schema.extend({
  type: import_v3142.z.literal("entityGrid"),
  gapX: import_v3142.z.number().optional(),
  gapY: import_v3142.z.number().optional(),
  imageWidth: import_v3142.z.number().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV14Schema = import_v3142.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV6Schema),
  WidgetEntityGridV14Schema
]);

// src/models/widget.v15.schema.ts
var PipsLayoutV15Schema = import_v3143.z.enum(["wrap", "path"]);
var WidgetPipsV15Schema = WidgetPipsV6Schema.extend({
  layout: PipsLayoutV15Schema.optional(),
  curve: import_v3143.z.number().optional(),
  startAngle: import_v3143.z.number().optional(),
  closed: import_v3143.z.boolean().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV15Schema = import_v3143.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV15Schema,
  WidgetBarV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV6Schema),
  WidgetEntityGridV14Schema
]);

// src/models/widget.v16.schema.ts
var NO_CREDIT2 = { credit: true };
var [
  empty,
  bigNumber,
  plainText,
  toggle,
  bulletList,
  inlineList,
  ,
  bar,
  entityImage,
  wheel,
  actionRoll,
  entityGrid
] = WidgetV15Schema.options;
var WidgetPipsV16Schema = WidgetPipsV15Schema.omit(NO_CREDIT2).merge(
  WithArtistCreditV1Schema
);
var WidgetActionRollV16Schema = actionRoll.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema);
var WidgetEntityGridV16Schema = entityGrid.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema);
var WidgetV16Schema = import_v3144.z.discriminatedUnion("type", [
  empty.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  bigNumber.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  plainText.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  toggle.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  bulletList.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  inlineList.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  WidgetPipsV16Schema,
  bar.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  entityImage.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  wheel.omit(NO_CREDIT2).merge(WithArtistCreditV1Schema),
  WidgetActionRollV16Schema,
  WidgetEntityGridV16Schema
]);

// src/models/widget.v17.schema.ts
var WidgetLaneV17Schema = import_v3145.z.object({
  index: import_v3145.z.number().int().nonnegative(),
  weight: import_v3145.z.number(),
  audience: import_v3145.z.string().optional(),
  grow: import_v3145.z.number().positive().optional()
});
var WITH_LANE = { lane: WidgetLaneV17Schema.optional() };
var [
  empty2,
  bigNumber2,
  plainText2,
  toggle2,
  bulletList2,
  inlineList2,
  ,
  bar2,
  entityImage2,
  wheel2
] = WidgetV16Schema.options;
var WidgetPipsV17Schema = WidgetPipsV16Schema.extend(WITH_LANE);
var WidgetActionRollV17Schema = WidgetActionRollV16Schema.extend(WITH_LANE);
var WidgetEntityGridV17Schema = WidgetEntityGridV16Schema.extend(WITH_LANE);
var WidgetV17Schema = import_v3145.z.discriminatedUnion("type", [
  empty2.extend(WITH_LANE),
  bigNumber2.extend(WITH_LANE),
  plainText2.extend(WITH_LANE),
  toggle2.extend(WITH_LANE),
  bulletList2.extend(WITH_LANE),
  inlineList2.extend(WITH_LANE),
  WidgetPipsV17Schema,
  bar2.extend(WITH_LANE),
  entityImage2.extend(WITH_LANE),
  wheel2.extend(WITH_LANE),
  WidgetActionRollV17Schema,
  WidgetEntityGridV17Schema
]);

// src/models/widget.v18.schema.ts
var WidgetSlotV18Schema = import_v3146.z.object({
  kind: import_v3146.z.string(),
  weight: import_v3146.z.number(),
  laneUid: AttributesSetLaneUidSchema.optional(),
  place: import_v3146.z.string().optional(),
  visibility: import_v3146.z.string().optional(),
  audience: import_v3146.z.string().optional()
});
var WITH_SLOT = { slot: WidgetSlotV18Schema.optional() };
var NO_LANE = { lane: true };
var [
  empty3,
  bigNumber3,
  plainText3,
  toggle3,
  bulletList3,
  inlineList3,
  ,
  bar3,
  entityImage3,
  wheel3
] = WidgetV17Schema.options;
var WidgetPipsV18Schema = WidgetPipsV17Schema.omit(NO_LANE).extend(
  WITH_SLOT
);
var WidgetActionRollV18Schema = WidgetActionRollV17Schema.omit(NO_LANE).extend(WITH_SLOT);
var WidgetEntityGridV18Schema = WidgetEntityGridV17Schema.omit(NO_LANE).extend(WITH_SLOT);
var WidgetV18Schema = import_v3146.z.discriminatedUnion("type", [
  empty3.omit(NO_LANE).extend(WITH_SLOT),
  bigNumber3.omit(NO_LANE).extend(WITH_SLOT),
  plainText3.omit(NO_LANE).extend(WITH_SLOT),
  toggle3.omit(NO_LANE).extend(WITH_SLOT),
  bulletList3.omit(NO_LANE).extend(WITH_SLOT),
  inlineList3.omit(NO_LANE).extend(WITH_SLOT),
  WidgetPipsV18Schema,
  bar3.omit(NO_LANE).extend(WITH_SLOT),
  entityImage3.omit(NO_LANE).extend(WITH_SLOT),
  wheel3.omit(NO_LANE).extend(WITH_SLOT),
  WidgetActionRollV18Schema,
  WidgetEntityGridV18Schema
]);

// src/models/widget.v19.schema.ts
var [
  empty4,
  bigNumber4,
  plainText4,
  toggle4,
  bulletList4,
  inlineList4,
  ,
  bar4,
  entityImage4,
  wheel4
] = WidgetV18Schema.options;
var WidgetBigNumberV19Schema = bigNumber4.extend({
  icon: import_v3147.z.string().optional()
});
var WidgetV19Schema = import_v3147.z.discriminatedUnion("type", [
  empty4,
  WidgetBigNumberV19Schema,
  plainText4,
  toggle4,
  bulletList4,
  inlineList4,
  WidgetPipsV18Schema,
  bar4,
  entityImage4,
  wheel4,
  WidgetActionRollV18Schema,
  WidgetEntityGridV18Schema
]);

// src/models/widget.v46.schema.ts
var [
  empty5,
  ,
  plainText5,
  toggle5,
  bulletList5,
  inlineList5,
  pips,
  bar5,
  entityImage5,
  wheel5,
  actionRoll2,
  entityGrid2
] = WidgetV19Schema.options;
var WidgetBigNumberV46Schema = WidgetBigNumberV19Schema.extend({
  showMax: import_v3148.z.boolean().optional()
});
var WidgetV46Schema = import_v3148.z.discriminatedUnion("type", [
  empty5,
  WidgetBigNumberV46Schema,
  plainText5,
  toggle5,
  bulletList5,
  inlineList5,
  pips,
  bar5,
  entityImage5,
  wheel5,
  actionRoll2,
  entityGrid2
]);

// src/schemas/bypp.v4.schema.ts
var import_v3152 = require("zod/v3");

// src/models/dialect.v2.schema.ts
var import_v3149 = require("zod/v3");
var DialectFontV2Schema = import_v3149.z.object({
  fontFamily: import_v3149.z.string(),
  fontUrl: import_v3149.z.string().url()
});
var DialectV2Schema = import_v3149.z.object({
  uid: DialectUidSchema,
  name: import_v3149.z.string(),
  font: DialectFontV2Schema,
  order: import_v3149.z.number().optional(),
  spokenByEntitiesUids: import_v3149.z.array(EntityUidSchema).default([])
});

// src/models/entity.v2.schema.ts
var import_v3150 = require("zod/v3");
var EntityBaseV2Schema = import_v3150.z.object({
  uid: EntityUidSchema,
  displayName: import_v3150.z.string().optional(),
  description: import_v3150.z.string().optional(),
  tagsUid: import_v3150.z.array(TagUidSchema).default([]),
  sheetOverrides: import_v3150.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV2Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("character")
});
var CreatureEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("creature")
});
var GroupEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("group"),
  ranks: import_v3150.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v3150.z.array(EntityUidSchema).default([])
});
var PlaceEntityV2Schema = EntityBaseV2Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v3150.z.literal("place") });
var ItemEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("item")
});
var NoteEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("note")
});
var AbilityEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("ability")
});
var StoryEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("story")
});
var EventEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_v3150.z.literal("event")
});
var EntityV2Schema = import_v3150.z.discriminatedUnion("type", [
  CharacterEntityV2Schema,
  CreatureEntityV2Schema,
  GroupEntityV2Schema,
  PlaceEntityV2Schema,
  ItemEntityV2Schema,
  NoteEntityV2Schema,
  AbilityEntityV2Schema,
  StoryEntityV2Schema,
  EventEntityV2Schema
]);

// src/models/random-table.v2.schema.ts
var import_v3151 = require("zod/v3");
var RandomTableRowV2Schema = import_v3151.z.object({
  uid: RandomTableRowUidSchema,
  range: import_v3151.z.number().default(1),
  content: import_v3151.z.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV2Schema = import_v3151.z.object({
  uid: RandomTableUidSchema,
  title: import_v3151.z.string(),
  rows: import_v3151.z.array(RandomTableRowV2Schema).default([])
});

// src/schemas/bypp.v4.schema.ts
var ParentAttributionV4Schema = import_v3152.z.object({
  bundleName: import_v3152.z.string().min(1),
  authorName: import_v3152.z.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: import_v3152.z.string().url().optional()
});
var BeyondPaperV4Schema = import_v3152.z.object({
  // Format metadata
  version: import_v3152.z.literal(4),
  format: import_v3152.z.literal("bypp"),
  // Bundle metadata
  name: import_v3152.z.string(),
  exportedAt: import_v3152.z.string(),
  bundleVersion: import_v3152.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3152.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3152.z.array(import_v3152.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3152.z.array(DialectV2Schema).default([]),
  entities: import_v3152.z.array(EntityV2Schema).default([]),
  pages: import_v3152.z.array(PageV1Schema).default([]),
  chunks: import_v3152.z.array(ChunkV2Schema).default([]),
  datasets: import_v3152.z.array(DatasetV2Schema).default([]),
  variables: import_v3152.z.array(VariableV2Schema).default([]),
  widgets: import_v3152.z.array(WidgetV1Schema).default([]),
  sheets: import_v3152.z.array(SheetV3Schema).default([]),
  dataTables: import_v3152.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3152.z.array(RandomTableV2Schema).default([]),
  tags: import_v3152.z.array(TagV2Schema).default([]),
  tagCategories: import_v3152.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3152.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3152.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3152.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3152.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v51.schema.ts
var BeyondPaperV51Schema = import_v3153.z.object({
  // Format metadata
  version: import_v3153.z.literal(51),
  format: import_v3153.z.literal("bypp"),
  // Bundle metadata
  name: import_v3153.z.string(),
  exportedAt: import_v3153.z.string(),
  bundleVersion: import_v3153.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3153.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3153.z.array(import_v3153.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3153.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3153.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3153.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3153.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3153.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3153.z.array(EntityV19Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3153.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3153.z.array(PageV1Schema).default([]),
  chunks: import_v3153.z.array(ChunkV49Schema).default([]),
  datasets: import_v3153.z.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3153.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3153.z.array(VariableV23Schema).default([]),
  widgets: import_v3153.z.array(WidgetV46Schema).default([]),
  sheets: import_v3153.z.array(SheetV9Schema).default([]),
  dataTables: import_v3153.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3153.z.array(RandomTableV48Schema).default([]),
  tags: import_v3153.z.array(TagV3Schema).default([]),
  tagCategories: import_v3153.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3153.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3153.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3153.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3153.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v1.schema.ts
var import_v3154 = require("zod/v3");
var BeyondPaperV1Schema = import_v3154.z.object({
  // Format metadata
  version: import_v3154.z.literal(1),
  format: import_v3154.z.literal("bypp"),
  // Bundle metadata
  name: import_v3154.z.string(),
  exportedAt: import_v3154.z.string(),
  bundleVersion: import_v3154.z.string(),
  // Content
  dialects: import_v3154.z.array(DialectV1Schema),
  entities: import_v3154.z.array(EntityV1Schema),
  pages: import_v3154.z.array(PageV1Schema),
  chunks: import_v3154.z.array(ChunkV1Schema),
  datasets: import_v3154.z.array(DatasetV1Schema),
  variables: import_v3154.z.array(VariableV1Schema),
  widgets: import_v3154.z.array(WidgetV1Schema),
  randomTables: import_v3154.z.array(RandomTableV1Schema),
  tags: import_v3154.z.array(TagV1Schema),
  tagCategories: import_v3154.z.array(TagCategoryV1Schema),
  scenes: import_v3154.z.array(SceneV1Schema),
  sceneMaps: import_v3154.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_v3154.z.array(SceneBackgroundV1Schema),
  assets: import_v3154.z.array(AssetV1Schema)
});

// src/schemas/bypp.v2.schema.ts
var import_v3155 = require("zod/v3");
var BeyondPaperV2Schema = import_v3155.z.object({
  // Format metadata
  version: import_v3155.z.literal(2),
  format: import_v3155.z.literal("bypp"),
  // Bundle metadata
  name: import_v3155.z.string(),
  exportedAt: import_v3155.z.string(),
  bundleVersion: import_v3155.z.string(),
  // Content
  dialects: import_v3155.z.array(DialectV1Schema),
  entities: import_v3155.z.array(EntityV1Schema),
  pages: import_v3155.z.array(PageV1Schema),
  chunks: import_v3155.z.array(ChunkV1Schema),
  datasets: import_v3155.z.array(DatasetV1Schema),
  variables: import_v3155.z.array(VariableV2Schema),
  widgets: import_v3155.z.array(WidgetV1Schema),
  sheets: import_v3155.z.array(SheetV2Schema),
  dataTables: import_v3155.z.array(DataTableV2Schema),
  randomTables: import_v3155.z.array(RandomTableV1Schema),
  tags: import_v3155.z.array(TagV1Schema),
  tagCategories: import_v3155.z.array(TagCategoryV1Schema),
  scenes: import_v3155.z.array(SceneV1Schema),
  sceneMaps: import_v3155.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_v3155.z.array(SceneBackgroundV1Schema),
  assets: import_v3155.z.array(AssetV1Schema)
});

// src/schemas/bypp.v5.schema.ts
var import_v3156 = require("zod/v3");
var BeyondPaperV5Schema = import_v3156.z.object({
  // Format metadata
  version: import_v3156.z.literal(5),
  format: import_v3156.z.literal("bypp"),
  // Bundle metadata
  name: import_v3156.z.string(),
  exportedAt: import_v3156.z.string(),
  bundleVersion: import_v3156.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3156.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3156.z.array(import_v3156.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3156.z.array(DialectV2Schema).default([]),
  entities: import_v3156.z.array(EntityV2Schema).default([]),
  pages: import_v3156.z.array(PageV1Schema).default([]),
  chunks: import_v3156.z.array(ChunkV2Schema).default([]),
  datasets: import_v3156.z.array(DatasetV2Schema).default([]),
  variables: import_v3156.z.array(VariableV5Schema).default([]),
  widgets: import_v3156.z.array(WidgetV5Schema).default([]),
  sheets: import_v3156.z.array(SheetV3Schema).default([]),
  dataTables: import_v3156.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3156.z.array(RandomTableV2Schema).default([]),
  tags: import_v3156.z.array(TagV2Schema).default([]),
  tagCategories: import_v3156.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3156.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3156.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3156.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3156.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v6.schema.ts
var import_v3157 = require("zod/v3");
var BeyondPaperV6Schema = import_v3157.z.object({
  // Format metadata
  version: import_v3157.z.literal(6),
  format: import_v3157.z.literal("bypp"),
  // Bundle metadata
  name: import_v3157.z.string(),
  exportedAt: import_v3157.z.string(),
  bundleVersion: import_v3157.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3157.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3157.z.array(import_v3157.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3157.z.array(DialectV2Schema).default([]),
  entities: import_v3157.z.array(EntityV2Schema).default([]),
  pages: import_v3157.z.array(PageV1Schema).default([]),
  chunks: import_v3157.z.array(ChunkV2Schema).default([]),
  datasets: import_v3157.z.array(DatasetV2Schema).default([]),
  variables: import_v3157.z.array(VariableV6Schema).default([]),
  widgets: import_v3157.z.array(WidgetV5Schema).default([]),
  sheets: import_v3157.z.array(SheetV3Schema).default([]),
  dataTables: import_v3157.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3157.z.array(RandomTableV2Schema).default([]),
  tags: import_v3157.z.array(TagV2Schema).default([]),
  tagCategories: import_v3157.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3157.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3157.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3157.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3157.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v7.schema.ts
var import_v3158 = require("zod/v3");
var BeyondPaperV7Schema = import_v3158.z.object({
  // Format metadata
  version: import_v3158.z.literal(7),
  format: import_v3158.z.literal("bypp"),
  // Bundle metadata
  name: import_v3158.z.string(),
  exportedAt: import_v3158.z.string(),
  bundleVersion: import_v3158.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3158.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3158.z.array(import_v3158.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3158.z.array(DialectV2Schema).default([]),
  entities: import_v3158.z.array(EntityV2Schema).default([]),
  pages: import_v3158.z.array(PageV1Schema).default([]),
  chunks: import_v3158.z.array(ChunkV2Schema).default([]),
  datasets: import_v3158.z.array(DatasetV2Schema).default([]),
  variables: import_v3158.z.array(VariableV6Schema).default([]),
  widgets: import_v3158.z.array(WidgetV5Schema).default([]),
  sheets: import_v3158.z.array(SheetV3Schema).default([]),
  dataTables: import_v3158.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3158.z.array(RandomTableV7Schema).default([]),
  tags: import_v3158.z.array(TagV2Schema).default([]),
  tagCategories: import_v3158.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3158.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3158.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3158.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3158.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v8.schema.ts
var import_v3159 = require("zod/v3");
var BeyondPaperV8Schema = import_v3159.z.object({
  // Format metadata
  version: import_v3159.z.literal(8),
  format: import_v3159.z.literal("bypp"),
  // Bundle metadata
  name: import_v3159.z.string(),
  exportedAt: import_v3159.z.string(),
  bundleVersion: import_v3159.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3159.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3159.z.array(import_v3159.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3159.z.array(DialectV2Schema).default([]),
  entities: import_v3159.z.array(EntityV2Schema).default([]),
  pages: import_v3159.z.array(PageV1Schema).default([]),
  chunks: import_v3159.z.array(ChunkV2Schema).default([]),
  datasets: import_v3159.z.array(DatasetV2Schema).default([]),
  variables: import_v3159.z.array(VariableV6Schema).default([]),
  widgets: import_v3159.z.array(WidgetV6Schema).default([]),
  sheets: import_v3159.z.array(SheetV4Schema).default([]),
  dataTables: import_v3159.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3159.z.array(RandomTableV7Schema).default([]),
  tags: import_v3159.z.array(TagV2Schema).default([]),
  tagCategories: import_v3159.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3159.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3159.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3159.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3159.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v9.schema.ts
var import_v3160 = require("zod/v3");
var BeyondPaperV9Schema = import_v3160.z.object({
  // Format metadata
  version: import_v3160.z.literal(9),
  format: import_v3160.z.literal("bypp"),
  // Bundle metadata
  name: import_v3160.z.string(),
  exportedAt: import_v3160.z.string(),
  bundleVersion: import_v3160.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3160.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3160.z.array(import_v3160.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3160.z.array(DialectV2Schema).default([]),
  entities: import_v3160.z.array(EntityV2Schema).default([]),
  pages: import_v3160.z.array(PageV1Schema).default([]),
  chunks: import_v3160.z.array(ChunkV2Schema).default([]),
  datasets: import_v3160.z.array(DatasetV2Schema).default([]),
  variables: import_v3160.z.array(VariableV7Schema).default([]),
  widgets: import_v3160.z.array(WidgetV7Schema).default([]),
  sheets: import_v3160.z.array(SheetV5Schema).default([]),
  dataTables: import_v3160.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3160.z.array(RandomTableV7Schema).default([]),
  tags: import_v3160.z.array(TagV2Schema).default([]),
  tagCategories: import_v3160.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3160.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3160.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_v3160.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_v3160.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v10.schema.ts
var import_v3161 = require("zod/v3");
var BeyondPaperV10Schema = import_v3161.z.object({
  // Format metadata
  version: import_v3161.z.literal(10),
  format: import_v3161.z.literal("bypp"),
  // Bundle metadata
  name: import_v3161.z.string(),
  exportedAt: import_v3161.z.string(),
  bundleVersion: import_v3161.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3161.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3161.z.array(import_v3161.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3161.z.array(DialectV2Schema).default([]),
  entities: import_v3161.z.array(EntityV3Schema).default([]),
  pages: import_v3161.z.array(PageV1Schema).default([]),
  chunks: import_v3161.z.array(ChunkV2Schema).default([]),
  datasets: import_v3161.z.array(DatasetV2Schema).default([]),
  variables: import_v3161.z.array(VariableV7Schema).default([]),
  widgets: import_v3161.z.array(WidgetV7Schema).default([]),
  sheets: import_v3161.z.array(SheetV6Schema).default([]),
  dataTables: import_v3161.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3161.z.array(RandomTableV7Schema).default([]),
  tags: import_v3161.z.array(TagV2Schema).default([]),
  tagCategories: import_v3161.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3161.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3161.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_v3161.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_v3161.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v11.schema.ts
var import_v3162 = require("zod/v3");
var BeyondPaperV11Schema = import_v3162.z.object({
  // Format metadata
  version: import_v3162.z.literal(11),
  format: import_v3162.z.literal("bypp"),
  // Bundle metadata
  name: import_v3162.z.string(),
  exportedAt: import_v3162.z.string(),
  bundleVersion: import_v3162.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3162.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3162.z.array(import_v3162.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3162.z.array(DialectV2Schema).default([]),
  entities: import_v3162.z.array(EntityV3Schema).default([]),
  pages: import_v3162.z.array(PageV1Schema).default([]),
  chunks: import_v3162.z.array(ChunkV11Schema).default([]),
  datasets: import_v3162.z.array(DatasetV2Schema).default([]),
  variables: import_v3162.z.array(VariableV7Schema).default([]),
  widgets: import_v3162.z.array(WidgetV7Schema).default([]),
  sheets: import_v3162.z.array(SheetV6Schema).default([]),
  dataTables: import_v3162.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3162.z.array(RandomTableV7Schema).default([]),
  tags: import_v3162.z.array(TagV2Schema).default([]),
  tagCategories: import_v3162.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3162.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3162.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_v3162.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_v3162.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v12.schema.ts
var import_v3163 = require("zod/v3");
var BeyondPaperV12Schema = import_v3163.z.object({
  // Format metadata
  version: import_v3163.z.literal(12),
  format: import_v3163.z.literal("bypp"),
  // Bundle metadata
  name: import_v3163.z.string(),
  exportedAt: import_v3163.z.string(),
  bundleVersion: import_v3163.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3163.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3163.z.array(import_v3163.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3163.z.array(DialectV2Schema).default([]),
  entities: import_v3163.z.array(EntityV3Schema).default([]),
  pages: import_v3163.z.array(PageV1Schema).default([]),
  chunks: import_v3163.z.array(ChunkV11Schema).default([]),
  datasets: import_v3163.z.array(DatasetV2Schema).default([]),
  variables: import_v3163.z.array(VariableV7Schema).default([]),
  widgets: import_v3163.z.array(WidgetV8Schema).default([]),
  sheets: import_v3163.z.array(SheetV6Schema).default([]),
  dataTables: import_v3163.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3163.z.array(RandomTableV7Schema).default([]),
  tags: import_v3163.z.array(TagV2Schema).default([]),
  tagCategories: import_v3163.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3163.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3163.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_v3163.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_v3163.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v13.schema.ts
var import_v3164 = require("zod/v3");
var BeyondPaperV13Schema = import_v3164.z.object({
  // Format metadata
  version: import_v3164.z.literal(13),
  format: import_v3164.z.literal("bypp"),
  // Bundle metadata
  name: import_v3164.z.string(),
  exportedAt: import_v3164.z.string(),
  bundleVersion: import_v3164.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3164.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3164.z.array(import_v3164.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3164.z.array(DialectV2Schema).default([]),
  entities: import_v3164.z.array(EntityV4Schema).default([]),
  pages: import_v3164.z.array(PageV1Schema).default([]),
  chunks: import_v3164.z.array(ChunkV11Schema).default([]),
  datasets: import_v3164.z.array(DatasetV2Schema).default([]),
  variables: import_v3164.z.array(VariableV7Schema).default([]),
  widgets: import_v3164.z.array(WidgetV9Schema).default([]),
  sheets: import_v3164.z.array(SheetV7Schema).default([]),
  dataTables: import_v3164.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3164.z.array(RandomTableV7Schema).default([]),
  tags: import_v3164.z.array(TagV2Schema).default([]),
  tagCategories: import_v3164.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3164.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3164.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3164.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3164.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v14.schema.ts
var import_v3165 = require("zod/v3");

// src/models/bundle-image.v14.schema.ts
var BundleImageV14Schema = WithImagesUrlsV3Schema.merge(WithCreditV1Schema);

// src/schemas/bypp.v14.schema.ts
var BeyondPaperV14Schema = import_v3165.z.object({
  // Format metadata
  version: import_v3165.z.literal(14),
  format: import_v3165.z.literal("bypp"),
  // Bundle metadata
  name: import_v3165.z.string(),
  exportedAt: import_v3165.z.string(),
  bundleVersion: import_v3165.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3165.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3165.z.array(import_v3165.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3165.z.array(DialectV2Schema).default([]),
  entities: import_v3165.z.array(EntityV4Schema).default([]),
  pages: import_v3165.z.array(PageV1Schema).default([]),
  chunks: import_v3165.z.array(ChunkV11Schema).default([]),
  datasets: import_v3165.z.array(DatasetV2Schema).default([]),
  variables: import_v3165.z.array(VariableV7Schema).default([]),
  widgets: import_v3165.z.array(WidgetV9Schema).default([]),
  sheets: import_v3165.z.array(SheetV7Schema).default([]),
  dataTables: import_v3165.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3165.z.array(RandomTableV7Schema).default([]),
  tags: import_v3165.z.array(TagV2Schema).default([]),
  tagCategories: import_v3165.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3165.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3165.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3165.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3165.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v15.schema.ts
var import_v3166 = require("zod/v3");
var BeyondPaperV15Schema = import_v3166.z.object({
  // Format metadata
  version: import_v3166.z.literal(15),
  format: import_v3166.z.literal("bypp"),
  // Bundle metadata
  name: import_v3166.z.string(),
  exportedAt: import_v3166.z.string(),
  bundleVersion: import_v3166.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3166.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3166.z.array(import_v3166.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3166.z.array(DialectV3Schema).default([]),
  entities: import_v3166.z.array(EntityV4Schema).default([]),
  pages: import_v3166.z.array(PageV1Schema).default([]),
  chunks: import_v3166.z.array(ChunkV11Schema).default([]),
  datasets: import_v3166.z.array(DatasetV2Schema).default([]),
  variables: import_v3166.z.array(VariableV7Schema).default([]),
  widgets: import_v3166.z.array(WidgetV9Schema).default([]),
  sheets: import_v3166.z.array(SheetV7Schema).default([]),
  dataTables: import_v3166.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3166.z.array(RandomTableV7Schema).default([]),
  tags: import_v3166.z.array(TagV2Schema).default([]),
  tagCategories: import_v3166.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3166.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3166.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3166.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3166.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v16.schema.ts
var import_v3167 = require("zod/v3");
var BeyondPaperV16Schema = import_v3167.z.object({
  // Format metadata
  version: import_v3167.z.literal(16),
  format: import_v3167.z.literal("bypp"),
  // Bundle metadata
  name: import_v3167.z.string(),
  exportedAt: import_v3167.z.string(),
  bundleVersion: import_v3167.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3167.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3167.z.array(import_v3167.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3167.z.array(DialectV3Schema).default([]),
  entities: import_v3167.z.array(EntityV4Schema).default([]),
  pages: import_v3167.z.array(PageV1Schema).default([]),
  chunks: import_v3167.z.array(ChunkV11Schema).default([]),
  datasets: import_v3167.z.array(DatasetV2Schema).default([]),
  variables: import_v3167.z.array(VariableV8Schema).default([]),
  widgets: import_v3167.z.array(WidgetV9Schema).default([]),
  sheets: import_v3167.z.array(SheetV7Schema).default([]),
  dataTables: import_v3167.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3167.z.array(RandomTableV7Schema).default([]),
  tags: import_v3167.z.array(TagV2Schema).default([]),
  tagCategories: import_v3167.z.array(TagCategoryV1Schema).default([]),
  scenes: import_v3167.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3167.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3167.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3167.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v17.schema.ts
var import_v3168 = require("zod/v3");
var BeyondPaperV17Schema = import_v3168.z.object({
  // Format metadata
  version: import_v3168.z.literal(17),
  format: import_v3168.z.literal("bypp"),
  // Bundle metadata
  name: import_v3168.z.string(),
  exportedAt: import_v3168.z.string(),
  bundleVersion: import_v3168.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3168.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3168.z.array(import_v3168.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3168.z.array(DialectV3Schema).default([]),
  entities: import_v3168.z.array(EntityV4Schema).default([]),
  pages: import_v3168.z.array(PageV1Schema).default([]),
  chunks: import_v3168.z.array(ChunkV11Schema).default([]),
  datasets: import_v3168.z.array(DatasetV2Schema).default([]),
  variables: import_v3168.z.array(VariableV8Schema).default([]),
  widgets: import_v3168.z.array(WidgetV9Schema).default([]),
  sheets: import_v3168.z.array(SheetV7Schema).default([]),
  dataTables: import_v3168.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3168.z.array(RandomTableV7Schema).default([]),
  tags: import_v3168.z.array(TagV3Schema).default([]),
  tagCategories: import_v3168.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3168.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3168.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3168.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3168.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v18.schema.ts
var import_v3169 = require("zod/v3");
var BeyondPaperV18Schema = import_v3169.z.object({
  // Format metadata
  version: import_v3169.z.literal(18),
  format: import_v3169.z.literal("bypp"),
  // Bundle metadata
  name: import_v3169.z.string(),
  exportedAt: import_v3169.z.string(),
  bundleVersion: import_v3169.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3169.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3169.z.array(import_v3169.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3169.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3169.z.array(DialectV3Schema).default([]),
  entities: import_v3169.z.array(EntityV4Schema).default([]),
  pages: import_v3169.z.array(PageV1Schema).default([]),
  chunks: import_v3169.z.array(ChunkV11Schema).default([]),
  datasets: import_v3169.z.array(DatasetV2Schema).default([]),
  variables: import_v3169.z.array(VariableV8Schema).default([]),
  widgets: import_v3169.z.array(WidgetV9Schema).default([]),
  sheets: import_v3169.z.array(SheetV7Schema).default([]),
  dataTables: import_v3169.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3169.z.array(RandomTableV7Schema).default([]),
  tags: import_v3169.z.array(TagV3Schema).default([]),
  tagCategories: import_v3169.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3169.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3169.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3169.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3169.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v19.schema.ts
var import_v3171 = require("zod/v3");

// src/models/widget.v10.schema.ts
var import_v3170 = require("zod/v3");
var WidgetEntityGridV10Schema = WidgetBaseV1Schema.extend({
  type: import_v3170.z.literal("entityGrid"),
  gapX: import_v3170.z.number().optional(),
  gapY: import_v3170.z.number().optional(),
  listOptionStyle: import_v3170.z.string().optional(),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional(),
  imageWidth: import_v3170.z.number().optional(),
  imageHeight: import_v3170.z.number().optional()
}).merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV10Schema = import_v3170.z.discriminatedUnion("type", [
  ...WidgetV9Schema.options,
  WidgetEntityGridV10Schema
]);

// src/schemas/bypp.v19.schema.ts
var BeyondPaperV19Schema = import_v3171.z.object({
  // Format metadata
  version: import_v3171.z.literal(19),
  format: import_v3171.z.literal("bypp"),
  // Bundle metadata
  name: import_v3171.z.string(),
  exportedAt: import_v3171.z.string(),
  bundleVersion: import_v3171.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3171.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3171.z.array(import_v3171.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3171.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3171.z.array(DialectV3Schema).default([]),
  entities: import_v3171.z.array(EntityV4Schema).default([]),
  pages: import_v3171.z.array(PageV1Schema).default([]),
  chunks: import_v3171.z.array(ChunkV11Schema).default([]),
  datasets: import_v3171.z.array(DatasetV2Schema).default([]),
  variables: import_v3171.z.array(VariableV9Schema).default([]),
  widgets: import_v3171.z.array(WidgetV10Schema).default([]),
  sheets: import_v3171.z.array(SheetV7Schema).default([]),
  dataTables: import_v3171.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3171.z.array(RandomTableV7Schema).default([]),
  tags: import_v3171.z.array(TagV3Schema).default([]),
  tagCategories: import_v3171.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3171.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3171.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3171.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3171.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v20.schema.ts
var import_v3174 = require("zod/v3");

// src/models/entity.v5.schema.ts
var import_v3173 = require("zod/v3");

// src/models/entity-action.v1.schema.ts
var import_v3172 = require("zod/v3");
var EntityActionV1Schema = import_v3172.z.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: import_v3172.z.number().nullable().optional(),
  type: import_v3172.z.literal("roll"),
  diceFormula: import_v3172.z.string().optional()
});

// src/models/entity.v5.schema.ts
var EntityBaseV5Schema = EntityBaseV4Schema.extend({
  actions: import_v3173.z.array(EntityActionV1Schema).default([])
});
var CharacterEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("character")
});
var CreatureEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("creature")
});
var GroupEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("group"),
  ranks: import_v3173.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_v3173.z.array(EntityUidSchema).default([])
});
var PlaceEntityV5Schema = EntityBaseV5Schema.merge(
  WithScenesV2Schema
).extend({ type: import_v3173.z.literal("place") });
var ItemEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("item")
});
var NoteEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("note")
});
var AbilityEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("ability")
});
var StoryEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("story")
});
var EventEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_v3173.z.literal("event")
});
var EntityV5Schema = import_v3173.z.discriminatedUnion("type", [
  CharacterEntityV5Schema,
  CreatureEntityV5Schema,
  GroupEntityV5Schema,
  PlaceEntityV5Schema,
  ItemEntityV5Schema,
  NoteEntityV5Schema,
  AbilityEntityV5Schema,
  StoryEntityV5Schema,
  EventEntityV5Schema
]);

// src/schemas/bypp.v20.schema.ts
var BeyondPaperV20Schema = import_v3174.z.object({
  // Format metadata
  version: import_v3174.z.literal(20),
  format: import_v3174.z.literal("bypp"),
  // Bundle metadata
  name: import_v3174.z.string(),
  exportedAt: import_v3174.z.string(),
  bundleVersion: import_v3174.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3174.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3174.z.array(import_v3174.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3174.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3174.z.array(DialectV3Schema).default([]),
  entities: import_v3174.z.array(EntityV5Schema).default([]),
  pages: import_v3174.z.array(PageV1Schema).default([]),
  chunks: import_v3174.z.array(ChunkV11Schema).default([]),
  datasets: import_v3174.z.array(DatasetV2Schema).default([]),
  variables: import_v3174.z.array(VariableV9Schema).default([]),
  widgets: import_v3174.z.array(WidgetV10Schema).default([]),
  sheets: import_v3174.z.array(SheetV7Schema).default([]),
  dataTables: import_v3174.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3174.z.array(RandomTableV7Schema).default([]),
  tags: import_v3174.z.array(TagV3Schema).default([]),
  tagCategories: import_v3174.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3174.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3174.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3174.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3174.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v21.schema.ts
var import_v3175 = require("zod/v3");
var BeyondPaperV21Schema = import_v3175.z.object({
  // Format metadata
  version: import_v3175.z.literal(21),
  format: import_v3175.z.literal("bypp"),
  // Bundle metadata
  name: import_v3175.z.string(),
  exportedAt: import_v3175.z.string(),
  bundleVersion: import_v3175.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3175.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3175.z.array(import_v3175.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3175.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3175.z.array(DialectV3Schema).default([]),
  entities: import_v3175.z.array(EntityV5Schema).default([]),
  pages: import_v3175.z.array(PageV1Schema).default([]),
  chunks: import_v3175.z.array(ChunkV12Schema).default([]),
  datasets: import_v3175.z.array(DatasetV2Schema).default([]),
  variables: import_v3175.z.array(VariableV9Schema).default([]),
  widgets: import_v3175.z.array(WidgetV10Schema).default([]),
  sheets: import_v3175.z.array(SheetV7Schema).default([]),
  dataTables: import_v3175.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3175.z.array(RandomTableV7Schema).default([]),
  tags: import_v3175.z.array(TagV3Schema).default([]),
  tagCategories: import_v3175.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3175.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3175.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3175.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3175.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v22.schema.ts
var import_v3177 = require("zod/v3");

// src/models/widget.v11.schema.ts
var import_v3176 = require("zod/v3");
var WidgetV11Schema = import_v3176.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV4Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV4Schema),
  WidgetEntityGridV10Schema.merge(WithStyleV4Schema)
]);

// src/schemas/bypp.v22.schema.ts
var BeyondPaperV22Schema = import_v3177.z.object({
  // Format metadata
  version: import_v3177.z.literal(22),
  format: import_v3177.z.literal("bypp"),
  // Bundle metadata
  name: import_v3177.z.string(),
  exportedAt: import_v3177.z.string(),
  bundleVersion: import_v3177.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3177.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3177.z.array(import_v3177.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3177.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3177.z.array(DialectV3Schema).default([]),
  entities: import_v3177.z.array(EntityV5Schema).default([]),
  pages: import_v3177.z.array(PageV1Schema).default([]),
  chunks: import_v3177.z.array(ChunkV12Schema).default([]),
  datasets: import_v3177.z.array(DatasetV2Schema).default([]),
  variables: import_v3177.z.array(VariableV9Schema).default([]),
  widgets: import_v3177.z.array(WidgetV11Schema).default([]),
  sheets: import_v3177.z.array(SheetV7Schema).default([]),
  dataTables: import_v3177.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3177.z.array(RandomTableV7Schema).default([]),
  tags: import_v3177.z.array(TagV3Schema).default([]),
  tagCategories: import_v3177.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3177.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3177.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3177.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3177.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v23.schema.ts
var import_v3179 = require("zod/v3");

// src/models/widget.v12.schema.ts
var import_v3178 = require("zod/v3");
var WidgetV12Schema = import_v3178.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV5Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV5Schema),
  WidgetEntityGridV10Schema.merge(WithStyleV5Schema)
]);

// src/schemas/bypp.v23.schema.ts
var BeyondPaperV23Schema = import_v3179.z.object({
  // Format metadata
  version: import_v3179.z.literal(23),
  format: import_v3179.z.literal("bypp"),
  // Bundle metadata
  name: import_v3179.z.string(),
  exportedAt: import_v3179.z.string(),
  bundleVersion: import_v3179.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3179.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3179.z.array(import_v3179.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3179.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3179.z.array(DialectV3Schema).default([]),
  entities: import_v3179.z.array(EntityV5Schema).default([]),
  pages: import_v3179.z.array(PageV1Schema).default([]),
  chunks: import_v3179.z.array(ChunkV12Schema).default([]),
  datasets: import_v3179.z.array(DatasetV2Schema).default([]),
  variables: import_v3179.z.array(VariableV9Schema).default([]),
  widgets: import_v3179.z.array(WidgetV12Schema).default([]),
  sheets: import_v3179.z.array(SheetV7Schema).default([]),
  dataTables: import_v3179.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3179.z.array(RandomTableV7Schema).default([]),
  tags: import_v3179.z.array(TagV3Schema).default([]),
  tagCategories: import_v3179.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3179.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3179.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3179.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3179.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v24.schema.ts
var import_v3181 = require("zod/v3");

// src/models/widget.v13.schema.ts
var import_v3180 = require("zod/v3");
var WidgetV13Schema = import_v3180.z.discriminatedUnion("type", [
  WidgetEmptyV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBigNumberV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPlainTextV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetToggleV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBulletListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetInlineListV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetPipsV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetBarV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetEntityImageV6Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetWheelV7Schema.merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema),
  WidgetActionRollV9Schema.merge(WithStyleV6Schema),
  WidgetEntityGridV10Schema.merge(WithStyleV6Schema)
]);

// src/schemas/bypp.v24.schema.ts
var BeyondPaperV24Schema = import_v3181.z.object({
  // Format metadata
  version: import_v3181.z.literal(24),
  format: import_v3181.z.literal("bypp"),
  // Bundle metadata
  name: import_v3181.z.string(),
  exportedAt: import_v3181.z.string(),
  bundleVersion: import_v3181.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3181.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3181.z.array(import_v3181.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3181.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3181.z.array(DialectV3Schema).default([]),
  entities: import_v3181.z.array(EntityV5Schema).default([]),
  pages: import_v3181.z.array(PageV1Schema).default([]),
  chunks: import_v3181.z.array(ChunkV12Schema).default([]),
  datasets: import_v3181.z.array(DatasetV2Schema).default([]),
  variables: import_v3181.z.array(VariableV9Schema).default([]),
  widgets: import_v3181.z.array(WidgetV13Schema).default([]),
  sheets: import_v3181.z.array(SheetV7Schema).default([]),
  dataTables: import_v3181.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3181.z.array(RandomTableV7Schema).default([]),
  tags: import_v3181.z.array(TagV3Schema).default([]),
  tagCategories: import_v3181.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3181.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3181.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3181.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3181.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v25.schema.ts
var import_v3182 = require("zod/v3");
var BeyondPaperV25Schema = import_v3182.z.object({
  // Format metadata
  version: import_v3182.z.literal(25),
  format: import_v3182.z.literal("bypp"),
  // Bundle metadata
  name: import_v3182.z.string(),
  exportedAt: import_v3182.z.string(),
  bundleVersion: import_v3182.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3182.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3182.z.array(import_v3182.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3182.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25: a document that says nothing here is
  // painted by whatever surrounds it, which is what they all were.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3182.z.array(DialectV3Schema).default([]),
  entities: import_v3182.z.array(EntityV5Schema).default([]),
  pages: import_v3182.z.array(PageV1Schema).default([]),
  chunks: import_v3182.z.array(ChunkV12Schema).default([]),
  datasets: import_v3182.z.array(DatasetV2Schema).default([]),
  variables: import_v3182.z.array(VariableV9Schema).default([]),
  widgets: import_v3182.z.array(WidgetV13Schema).default([]),
  sheets: import_v3182.z.array(SheetV7Schema).default([]),
  dataTables: import_v3182.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3182.z.array(RandomTableV7Schema).default([]),
  tags: import_v3182.z.array(TagV3Schema).default([]),
  tagCategories: import_v3182.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3182.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3182.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3182.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3182.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v26.schema.ts
var import_v3183 = require("zod/v3");
var BeyondPaperV26Schema = import_v3183.z.object({
  // Format metadata
  version: import_v3183.z.literal(26),
  format: import_v3183.z.literal("bypp"),
  // Bundle metadata
  name: import_v3183.z.string(),
  exportedAt: import_v3183.z.string(),
  bundleVersion: import_v3183.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3183.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3183.z.array(import_v3183.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3183.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3183.z.array(DialectV3Schema).default([]),
  entities: import_v3183.z.array(EntityV6Schema).default([]),
  pages: import_v3183.z.array(PageV1Schema).default([]),
  chunks: import_v3183.z.array(ChunkV12Schema).default([]),
  datasets: import_v3183.z.array(DatasetV2Schema).default([]),
  variables: import_v3183.z.array(VariableV10Schema).default([]),
  widgets: import_v3183.z.array(WidgetV13Schema).default([]),
  sheets: import_v3183.z.array(SheetV7Schema).default([]),
  dataTables: import_v3183.z.array(DataTableV3Schema).default([]),
  randomTables: import_v3183.z.array(RandomTableV7Schema).default([]),
  tags: import_v3183.z.array(TagV3Schema).default([]),
  tagCategories: import_v3183.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3183.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3183.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3183.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3183.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v27.schema.ts
var import_v3184 = require("zod/v3");
var BeyondPaperV27Schema = import_v3184.z.object({
  // Format metadata
  version: import_v3184.z.literal(27),
  format: import_v3184.z.literal("bypp"),
  // Bundle metadata
  name: import_v3184.z.string(),
  exportedAt: import_v3184.z.string(),
  bundleVersion: import_v3184.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3184.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3184.z.array(import_v3184.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3184.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3184.z.array(DialectV3Schema).default([]),
  entities: import_v3184.z.array(EntityV6Schema).default([]),
  pages: import_v3184.z.array(PageV1Schema).default([]),
  chunks: import_v3184.z.array(ChunkV12Schema).default([]),
  datasets: import_v3184.z.array(DatasetV2Schema).default([]),
  variables: import_v3184.z.array(VariableV11Schema).default([]),
  widgets: import_v3184.z.array(WidgetV13Schema).default([]),
  sheets: import_v3184.z.array(SheetV7Schema).default([]),
  dataTables: import_v3184.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3184.z.array(RandomTableV7Schema).default([]),
  tags: import_v3184.z.array(TagV3Schema).default([]),
  tagCategories: import_v3184.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3184.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3184.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3184.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3184.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v28.schema.ts
var import_v3186 = require("zod/v3");

// src/models/entity-spawn.v1.schema.ts
var import_v3185 = require("zod/v3");
var EntitySpawnV1Schema = import_v3185.z.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  ownerUid: EntityUidSchema.optional(),
  label: import_v3185.z.string().optional()
}).merge(WithDataV1Schema);

// src/schemas/bypp.v28.schema.ts
var BeyondPaperV28Schema = import_v3186.z.object({
  // Format metadata
  version: import_v3186.z.literal(28),
  format: import_v3186.z.literal("bypp"),
  // Bundle metadata
  name: import_v3186.z.string(),
  exportedAt: import_v3186.z.string(),
  bundleVersion: import_v3186.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3186.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3186.z.array(import_v3186.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3186.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3186.z.array(DialectV3Schema).default([]),
  entities: import_v3186.z.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3186.z.array(EntitySpawnV1Schema).default([]),
  pages: import_v3186.z.array(PageV1Schema).default([]),
  chunks: import_v3186.z.array(ChunkV12Schema).default([]),
  datasets: import_v3186.z.array(DatasetV2Schema).default([]),
  variables: import_v3186.z.array(VariableV12Schema).default([]),
  widgets: import_v3186.z.array(WidgetV13Schema).default([]),
  sheets: import_v3186.z.array(SheetV7Schema).default([]),
  dataTables: import_v3186.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3186.z.array(RandomTableV7Schema).default([]),
  tags: import_v3186.z.array(TagV3Schema).default([]),
  tagCategories: import_v3186.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3186.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3186.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3186.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3186.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v29.schema.ts
var import_v3187 = require("zod/v3");
var BeyondPaperV29Schema = import_v3187.z.object({
  // Format metadata
  version: import_v3187.z.literal(29),
  format: import_v3187.z.literal("bypp"),
  // Bundle metadata
  name: import_v3187.z.string(),
  exportedAt: import_v3187.z.string(),
  bundleVersion: import_v3187.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3187.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3187.z.array(import_v3187.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3187.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3187.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3187.z.array(DialectV3Schema).default([]),
  entities: import_v3187.z.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3187.z.array(EntitySpawnV1Schema).default([]),
  pages: import_v3187.z.array(PageV1Schema).default([]),
  chunks: import_v3187.z.array(ChunkV12Schema).default([]),
  datasets: import_v3187.z.array(DatasetV2Schema).default([]),
  variables: import_v3187.z.array(VariableV12Schema).default([]),
  widgets: import_v3187.z.array(WidgetV13Schema).default([]),
  sheets: import_v3187.z.array(SheetV7Schema).default([]),
  dataTables: import_v3187.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3187.z.array(RandomTableV7Schema).default([]),
  tags: import_v3187.z.array(TagV3Schema).default([]),
  tagCategories: import_v3187.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3187.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3187.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3187.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3187.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v30.schema.ts
var import_v3188 = require("zod/v3");
var BeyondPaperV30Schema = import_v3188.z.object({
  // Format metadata
  version: import_v3188.z.literal(30),
  format: import_v3188.z.literal("bypp"),
  // Bundle metadata
  name: import_v3188.z.string(),
  exportedAt: import_v3188.z.string(),
  bundleVersion: import_v3188.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3188.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3188.z.array(import_v3188.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3188.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3188.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3188.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3188.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3188.z.array(EntityV7Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3188.z.array(EntitySpawnV1Schema).default([]),
  pages: import_v3188.z.array(PageV1Schema).default([]),
  chunks: import_v3188.z.array(ChunkV12Schema).default([]),
  datasets: import_v3188.z.array(DatasetV3Schema).default([]),
  variables: import_v3188.z.array(VariableV12Schema).default([]),
  widgets: import_v3188.z.array(WidgetV13Schema).default([]),
  sheets: import_v3188.z.array(SheetV7Schema).default([]),
  dataTables: import_v3188.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3188.z.array(RandomTableV7Schema).default([]),
  tags: import_v3188.z.array(TagV3Schema).default([]),
  tagCategories: import_v3188.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3188.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3188.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3188.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3188.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v31.schema.ts
var import_v3189 = require("zod/v3");
var BeyondPaperV31Schema = import_v3189.z.object({
  // Format metadata
  version: import_v3189.z.literal(31),
  format: import_v3189.z.literal("bypp"),
  // Bundle metadata
  name: import_v3189.z.string(),
  exportedAt: import_v3189.z.string(),
  bundleVersion: import_v3189.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3189.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3189.z.array(import_v3189.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3189.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3189.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3189.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3189.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3189.z.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3189.z.array(EntitySpawnV2Schema).default([]),
  pages: import_v3189.z.array(PageV1Schema).default([]),
  chunks: import_v3189.z.array(ChunkV12Schema).default([]),
  datasets: import_v3189.z.array(DatasetV4Schema).default([]),
  variables: import_v3189.z.array(VariableV13Schema).default([]),
  widgets: import_v3189.z.array(WidgetV14Schema).default([]),
  sheets: import_v3189.z.array(SheetV8Schema).default([]),
  dataTables: import_v3189.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3189.z.array(RandomTableV7Schema).default([]),
  tags: import_v3189.z.array(TagV3Schema).default([]),
  tagCategories: import_v3189.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3189.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3189.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3189.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3189.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v32.schema.ts
var import_v3190 = require("zod/v3");
var BeyondPaperV32Schema = import_v3190.z.object({
  // Format metadata
  version: import_v3190.z.literal(32),
  format: import_v3190.z.literal("bypp"),
  // Bundle metadata
  name: import_v3190.z.string(),
  exportedAt: import_v3190.z.string(),
  bundleVersion: import_v3190.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3190.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3190.z.array(import_v3190.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3190.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3190.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3190.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3190.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3190.z.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3190.z.array(EntitySpawnV2Schema).default([]),
  pages: import_v3190.z.array(PageV1Schema).default([]),
  chunks: import_v3190.z.array(ChunkV12Schema).default([]),
  datasets: import_v3190.z.array(DatasetV4Schema).default([]),
  variables: import_v3190.z.array(VariableV13Schema).default([]),
  widgets: import_v3190.z.array(WidgetV15Schema).default([]),
  sheets: import_v3190.z.array(SheetV8Schema).default([]),
  dataTables: import_v3190.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3190.z.array(RandomTableV7Schema).default([]),
  tags: import_v3190.z.array(TagV3Schema).default([]),
  tagCategories: import_v3190.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3190.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3190.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_v3190.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_v3190.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v33.schema.ts
var import_v3191 = require("zod/v3");
var BeyondPaperV33Schema = import_v3191.z.object({
  // Format metadata
  version: import_v3191.z.literal(33),
  format: import_v3191.z.literal("bypp"),
  // Bundle metadata
  name: import_v3191.z.string(),
  exportedAt: import_v3191.z.string(),
  bundleVersion: import_v3191.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3191.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3191.z.array(import_v3191.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3191.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3191.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3191.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3191.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3191.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3191.z.array(EntityV9Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3191.z.array(EntitySpawnV2Schema).default([]),
  pages: import_v3191.z.array(PageV1Schema).default([]),
  chunks: import_v3191.z.array(ChunkV12Schema).default([]),
  datasets: import_v3191.z.array(DatasetV4Schema).default([]),
  variables: import_v3191.z.array(VariableV13Schema).default([]),
  widgets: import_v3191.z.array(WidgetV16Schema).default([]),
  sheets: import_v3191.z.array(SheetV9Schema).default([]),
  dataTables: import_v3191.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3191.z.array(RandomTableV7Schema).default([]),
  tags: import_v3191.z.array(TagV3Schema).default([]),
  tagCategories: import_v3191.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3191.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3191.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3191.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3191.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v34.schema.ts
var import_v3192 = require("zod/v3");
var BeyondPaperV34Schema = import_v3192.z.object({
  // Format metadata
  version: import_v3192.z.literal(34),
  format: import_v3192.z.literal("bypp"),
  // Bundle metadata
  name: import_v3192.z.string(),
  exportedAt: import_v3192.z.string(),
  bundleVersion: import_v3192.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3192.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3192.z.array(import_v3192.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3192.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3192.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3192.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3192.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3192.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3192.z.array(EntityV10Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3192.z.array(EntitySpawnV2Schema).default([]),
  pages: import_v3192.z.array(PageV1Schema).default([]),
  chunks: import_v3192.z.array(ChunkV12Schema).default([]),
  datasets: import_v3192.z.array(DatasetV4Schema).default([]),
  variables: import_v3192.z.array(VariableV13Schema).default([]),
  widgets: import_v3192.z.array(WidgetV16Schema).default([]),
  sheets: import_v3192.z.array(SheetV9Schema).default([]),
  dataTables: import_v3192.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3192.z.array(RandomTableV7Schema).default([]),
  tags: import_v3192.z.array(TagV3Schema).default([]),
  tagCategories: import_v3192.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3192.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3192.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3192.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3192.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v35.schema.ts
var import_v3193 = require("zod/v3");
var BeyondPaperV35Schema = import_v3193.z.object({
  // Format metadata
  version: import_v3193.z.literal(35),
  format: import_v3193.z.literal("bypp"),
  // Bundle metadata
  name: import_v3193.z.string(),
  exportedAt: import_v3193.z.string(),
  bundleVersion: import_v3193.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3193.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3193.z.array(import_v3193.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3193.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3193.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3193.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3193.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3193.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3193.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3193.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3193.z.array(PageV1Schema).default([]),
  chunks: import_v3193.z.array(ChunkV12Schema).default([]),
  datasets: import_v3193.z.array(DatasetV4Schema).default([]),
  variables: import_v3193.z.array(VariableV13Schema).default([]),
  widgets: import_v3193.z.array(WidgetV16Schema).default([]),
  sheets: import_v3193.z.array(SheetV9Schema).default([]),
  dataTables: import_v3193.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3193.z.array(RandomTableV7Schema).default([]),
  tags: import_v3193.z.array(TagV3Schema).default([]),
  tagCategories: import_v3193.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3193.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3193.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3193.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3193.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v36.schema.ts
var import_v3194 = require("zod/v3");
var BeyondPaperV36Schema = import_v3194.z.object({
  // Format metadata
  version: import_v3194.z.literal(36),
  format: import_v3194.z.literal("bypp"),
  // Bundle metadata
  name: import_v3194.z.string(),
  exportedAt: import_v3194.z.string(),
  bundleVersion: import_v3194.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3194.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3194.z.array(import_v3194.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3194.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3194.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3194.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3194.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3194.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3194.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3194.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3194.z.array(PageV1Schema).default([]),
  chunks: import_v3194.z.array(ChunkV12Schema).default([]),
  datasets: import_v3194.z.array(DatasetV5Schema).default([]),
  variables: import_v3194.z.array(VariableV14Schema).default([]),
  widgets: import_v3194.z.array(WidgetV17Schema).default([]),
  sheets: import_v3194.z.array(SheetV9Schema).default([]),
  dataTables: import_v3194.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3194.z.array(RandomTableV7Schema).default([]),
  tags: import_v3194.z.array(TagV3Schema).default([]),
  tagCategories: import_v3194.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3194.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3194.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3194.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3194.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v37.schema.ts
var import_v3195 = require("zod/v3");
var BeyondPaperV37Schema = import_v3195.z.object({
  // Format metadata
  version: import_v3195.z.literal(37),
  format: import_v3195.z.literal("bypp"),
  // Bundle metadata
  name: import_v3195.z.string(),
  exportedAt: import_v3195.z.string(),
  bundleVersion: import_v3195.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3195.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3195.z.array(import_v3195.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3195.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3195.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3195.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3195.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3195.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3195.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3195.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3195.z.array(PageV1Schema).default([]),
  chunks: import_v3195.z.array(ChunkV12Schema).default([]),
  datasets: import_v3195.z.array(DatasetV6Schema).default([]),
  variables: import_v3195.z.array(VariableV15Schema).default([]),
  widgets: import_v3195.z.array(WidgetV17Schema).default([]),
  sheets: import_v3195.z.array(SheetV9Schema).default([]),
  dataTables: import_v3195.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3195.z.array(RandomTableV7Schema).default([]),
  tags: import_v3195.z.array(TagV3Schema).default([]),
  tagCategories: import_v3195.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3195.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3195.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3195.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3195.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v38.schema.ts
var import_v3196 = require("zod/v3");
var BeyondPaperV38Schema = import_v3196.z.object({
  // Format metadata
  version: import_v3196.z.literal(38),
  format: import_v3196.z.literal("bypp"),
  // Bundle metadata
  name: import_v3196.z.string(),
  exportedAt: import_v3196.z.string(),
  bundleVersion: import_v3196.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3196.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3196.z.array(import_v3196.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3196.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3196.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3196.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3196.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3196.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3196.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3196.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3196.z.array(PageV1Schema).default([]),
  chunks: import_v3196.z.array(ChunkV12Schema).default([]),
  datasets: import_v3196.z.array(DatasetV7Schema).default([]),
  variables: import_v3196.z.array(VariableV16Schema).default([]),
  widgets: import_v3196.z.array(WidgetV17Schema).default([]),
  sheets: import_v3196.z.array(SheetV9Schema).default([]),
  dataTables: import_v3196.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3196.z.array(RandomTableV7Schema).default([]),
  tags: import_v3196.z.array(TagV3Schema).default([]),
  tagCategories: import_v3196.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3196.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3196.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3196.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3196.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v39.schema.ts
var import_v3197 = require("zod/v3");
var BeyondPaperV39Schema = import_v3197.z.object({
  // Format metadata
  version: import_v3197.z.literal(39),
  format: import_v3197.z.literal("bypp"),
  // Bundle metadata
  name: import_v3197.z.string(),
  exportedAt: import_v3197.z.string(),
  bundleVersion: import_v3197.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3197.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3197.z.array(import_v3197.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3197.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3197.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3197.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3197.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3197.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3197.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3197.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3197.z.array(PageV1Schema).default([]),
  chunks: import_v3197.z.array(ChunkV12Schema).default([]),
  datasets: import_v3197.z.array(DatasetV7Schema).default([]),
  variables: import_v3197.z.array(VariableV16Schema).default([]),
  widgets: import_v3197.z.array(WidgetV17Schema).default([]),
  sheets: import_v3197.z.array(SheetV9Schema).default([]),
  dataTables: import_v3197.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3197.z.array(RandomTableV7Schema).default([]),
  tags: import_v3197.z.array(TagV3Schema).default([]),
  tagCategories: import_v3197.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3197.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3197.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3197.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3197.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v40.schema.ts
var import_v3198 = require("zod/v3");
var BeyondPaperV40Schema = import_v3198.z.object({
  // Format metadata
  version: import_v3198.z.literal(40),
  format: import_v3198.z.literal("bypp"),
  // Bundle metadata
  name: import_v3198.z.string(),
  exportedAt: import_v3198.z.string(),
  bundleVersion: import_v3198.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3198.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3198.z.array(import_v3198.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3198.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3198.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3198.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3198.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3198.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3198.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3198.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3198.z.array(PageV1Schema).default([]),
  chunks: import_v3198.z.array(ChunkV12Schema).default([]),
  datasets: import_v3198.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3198.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3198.z.array(VariableV16Schema).default([]),
  widgets: import_v3198.z.array(WidgetV18Schema).default([]),
  sheets: import_v3198.z.array(SheetV9Schema).default([]),
  dataTables: import_v3198.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3198.z.array(RandomTableV7Schema).default([]),
  tags: import_v3198.z.array(TagV3Schema).default([]),
  tagCategories: import_v3198.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3198.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3198.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3198.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3198.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v41.schema.ts
var import_v3199 = require("zod/v3");
var BeyondPaperV41Schema = import_v3199.z.object({
  // Format metadata
  version: import_v3199.z.literal(41),
  format: import_v3199.z.literal("bypp"),
  // Bundle metadata
  name: import_v3199.z.string(),
  exportedAt: import_v3199.z.string(),
  bundleVersion: import_v3199.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3199.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3199.z.array(import_v3199.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3199.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3199.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3199.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3199.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3199.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3199.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3199.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3199.z.array(PageV1Schema).default([]),
  chunks: import_v3199.z.array(ChunkV12Schema).default([]),
  datasets: import_v3199.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3199.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3199.z.array(VariableV17Schema).default([]),
  widgets: import_v3199.z.array(WidgetV19Schema).default([]),
  sheets: import_v3199.z.array(SheetV9Schema).default([]),
  dataTables: import_v3199.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3199.z.array(RandomTableV7Schema).default([]),
  tags: import_v3199.z.array(TagV3Schema).default([]),
  tagCategories: import_v3199.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3199.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3199.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3199.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3199.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v42.schema.ts
var import_v3200 = require("zod/v3");
var BeyondPaperV42Schema = import_v3200.z.object({
  // Format metadata
  version: import_v3200.z.literal(42),
  format: import_v3200.z.literal("bypp"),
  // Bundle metadata
  name: import_v3200.z.string(),
  exportedAt: import_v3200.z.string(),
  bundleVersion: import_v3200.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3200.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3200.z.array(import_v3200.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3200.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3200.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3200.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3200.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3200.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_v3200.z.array(EntityV13Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3200.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3200.z.array(PageV1Schema).default([]),
  chunks: import_v3200.z.array(ChunkV12Schema).default([]),
  datasets: import_v3200.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3200.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3200.z.array(VariableV18Schema).default([]),
  widgets: import_v3200.z.array(WidgetV19Schema).default([]),
  sheets: import_v3200.z.array(SheetV9Schema).default([]),
  dataTables: import_v3200.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3200.z.array(RandomTableV7Schema).default([]),
  tags: import_v3200.z.array(TagV3Schema).default([]),
  tagCategories: import_v3200.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3200.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3200.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3200.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3200.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v43.schema.ts
var import_v3201 = require("zod/v3");
var BeyondPaperV43Schema = import_v3201.z.object({
  // Format metadata
  version: import_v3201.z.literal(43),
  format: import_v3201.z.literal("bypp"),
  // Bundle metadata
  name: import_v3201.z.string(),
  exportedAt: import_v3201.z.string(),
  bundleVersion: import_v3201.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3201.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3201.z.array(import_v3201.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3201.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3201.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3201.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3201.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3201.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3201.z.array(EntityV14Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3201.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3201.z.array(PageV1Schema).default([]),
  chunks: import_v3201.z.array(ChunkV12Schema).default([]),
  datasets: import_v3201.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3201.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3201.z.array(VariableV18Schema).default([]),
  widgets: import_v3201.z.array(WidgetV19Schema).default([]),
  sheets: import_v3201.z.array(SheetV9Schema).default([]),
  dataTables: import_v3201.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3201.z.array(RandomTableV7Schema).default([]),
  tags: import_v3201.z.array(TagV3Schema).default([]),
  tagCategories: import_v3201.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3201.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3201.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3201.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3201.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v44.schema.ts
var import_v3203 = require("zod/v3");

// src/models/entity.v15.schema.ts
var import_v3202 = require("zod/v3");
var actions5 = { actions: import_v3202.z.array(EntityActionV5Schema).default([]) };
var EntityBaseV15Schema = EntityBaseV13Schema.extend(actions5);
var CharacterEntityV15Schema = CharacterEntityV13Schema.extend(actions5);
var CreatureEntityV15Schema = CreatureEntityV14Schema.extend(actions5);
var GroupEntityV15Schema = GroupEntityV13Schema.extend(actions5);
var PlaceEntityV15Schema = PlaceEntityV13Schema.extend(actions5);
var ItemEntityV15Schema = ItemEntityV14Schema.extend(actions5);
var NoteEntityV15Schema = NoteEntityV13Schema.extend(actions5);
var AbilityEntityV15Schema = AbilityEntityV13Schema.extend(actions5);
var AspectEntityV15Schema = AspectEntityV14Schema.extend(actions5);
var VehicleEntityV15Schema = VehicleEntityV14Schema.extend(actions5);
var StoryEntityV15Schema = StoryEntityV13Schema.extend(actions5);
var EventEntityV15Schema = EventEntityV13Schema.extend(actions5);
var EntityV15Schema = import_v3202.z.discriminatedUnion("type", [
  CharacterEntityV15Schema,
  CreatureEntityV15Schema,
  GroupEntityV15Schema,
  PlaceEntityV15Schema,
  ItemEntityV15Schema,
  NoteEntityV15Schema,
  AbilityEntityV15Schema,
  AspectEntityV15Schema,
  VehicleEntityV15Schema,
  StoryEntityV15Schema,
  EventEntityV15Schema
]);

// src/schemas/bypp.v44.schema.ts
var BeyondPaperV44Schema = import_v3203.z.object({
  // Format metadata
  version: import_v3203.z.literal(44),
  format: import_v3203.z.literal("bypp"),
  // Bundle metadata
  name: import_v3203.z.string(),
  exportedAt: import_v3203.z.string(),
  bundleVersion: import_v3203.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3203.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3203.z.array(import_v3203.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3203.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3203.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3203.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3203.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3203.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3203.z.array(EntityV15Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3203.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3203.z.array(PageV1Schema).default([]),
  chunks: import_v3203.z.array(ChunkV12Schema).default([]),
  datasets: import_v3203.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3203.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3203.z.array(VariableV19Schema).default([]),
  widgets: import_v3203.z.array(WidgetV19Schema).default([]),
  sheets: import_v3203.z.array(SheetV9Schema).default([]),
  dataTables: import_v3203.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3203.z.array(RandomTableV7Schema).default([]),
  tags: import_v3203.z.array(TagV3Schema).default([]),
  tagCategories: import_v3203.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3203.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3203.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3203.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3203.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v45.schema.ts
var import_v3204 = require("zod/v3");
var BeyondPaperV45Schema = import_v3204.z.object({
  // Format metadata
  version: import_v3204.z.literal(45),
  format: import_v3204.z.literal("bypp"),
  // Bundle metadata
  name: import_v3204.z.string(),
  exportedAt: import_v3204.z.string(),
  bundleVersion: import_v3204.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3204.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3204.z.array(import_v3204.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3204.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3204.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3204.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3204.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3204.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3204.z.array(EntityV16Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3204.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3204.z.array(PageV1Schema).default([]),
  chunks: import_v3204.z.array(ChunkV12Schema).default([]),
  datasets: import_v3204.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3204.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3204.z.array(VariableV20Schema).default([]),
  widgets: import_v3204.z.array(WidgetV19Schema).default([]),
  sheets: import_v3204.z.array(SheetV9Schema).default([]),
  dataTables: import_v3204.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3204.z.array(RandomTableV7Schema).default([]),
  tags: import_v3204.z.array(TagV3Schema).default([]),
  tagCategories: import_v3204.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3204.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3204.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3204.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3204.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v46.schema.ts
var import_v3205 = require("zod/v3");
var BeyondPaperV46Schema = import_v3205.z.object({
  // Format metadata
  version: import_v3205.z.literal(46),
  format: import_v3205.z.literal("bypp"),
  // Bundle metadata
  name: import_v3205.z.string(),
  exportedAt: import_v3205.z.string(),
  bundleVersion: import_v3205.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3205.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3205.z.array(import_v3205.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3205.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3205.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3205.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3205.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3205.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3205.z.array(EntityV16Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3205.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3205.z.array(PageV1Schema).default([]),
  chunks: import_v3205.z.array(ChunkV46Schema).default([]),
  datasets: import_v3205.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3205.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3205.z.array(VariableV20Schema).default([]),
  widgets: import_v3205.z.array(WidgetV46Schema).default([]),
  sheets: import_v3205.z.array(SheetV9Schema).default([]),
  dataTables: import_v3205.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3205.z.array(RandomTableV7Schema).default([]),
  tags: import_v3205.z.array(TagV3Schema).default([]),
  tagCategories: import_v3205.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3205.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3205.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3205.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3205.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v47.schema.ts
var import_v3206 = require("zod/v3");
var BeyondPaperV47Schema = import_v3206.z.object({
  // Format metadata
  version: import_v3206.z.literal(47),
  format: import_v3206.z.literal("bypp"),
  // Bundle metadata
  name: import_v3206.z.string(),
  exportedAt: import_v3206.z.string(),
  bundleVersion: import_v3206.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3206.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3206.z.array(import_v3206.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3206.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3206.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3206.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3206.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3206.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3206.z.array(EntityV17Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3206.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3206.z.array(PageV1Schema).default([]),
  chunks: import_v3206.z.array(ChunkV46Schema).default([]),
  datasets: import_v3206.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3206.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3206.z.array(VariableV20Schema).default([]),
  widgets: import_v3206.z.array(WidgetV46Schema).default([]),
  sheets: import_v3206.z.array(SheetV9Schema).default([]),
  dataTables: import_v3206.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3206.z.array(RandomTableV7Schema).default([]),
  tags: import_v3206.z.array(TagV3Schema).default([]),
  tagCategories: import_v3206.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3206.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3206.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3206.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3206.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v48.schema.ts
var import_v3207 = require("zod/v3");
var BeyondPaperV48Schema = import_v3207.z.object({
  // Format metadata
  version: import_v3207.z.literal(48),
  format: import_v3207.z.literal("bypp"),
  // Bundle metadata
  name: import_v3207.z.string(),
  exportedAt: import_v3207.z.string(),
  bundleVersion: import_v3207.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3207.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3207.z.array(import_v3207.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3207.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3207.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3207.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3207.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3207.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3207.z.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3207.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3207.z.array(PageV1Schema).default([]),
  chunks: import_v3207.z.array(ChunkV46Schema).default([]),
  datasets: import_v3207.z.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3207.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3207.z.array(VariableV21Schema).default([]),
  widgets: import_v3207.z.array(WidgetV46Schema).default([]),
  sheets: import_v3207.z.array(SheetV9Schema).default([]),
  dataTables: import_v3207.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3207.z.array(RandomTableV48Schema).default([]),
  tags: import_v3207.z.array(TagV3Schema).default([]),
  tagCategories: import_v3207.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3207.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3207.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3207.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3207.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v49.schema.ts
var import_v3208 = require("zod/v3");
var BeyondPaperV49Schema = import_v3208.z.object({
  // Format metadata
  version: import_v3208.z.literal(49),
  format: import_v3208.z.literal("bypp"),
  // Bundle metadata
  name: import_v3208.z.string(),
  exportedAt: import_v3208.z.string(),
  bundleVersion: import_v3208.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3208.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3208.z.array(import_v3208.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3208.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3208.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3208.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3208.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3208.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3208.z.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3208.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3208.z.array(PageV1Schema).default([]),
  chunks: import_v3208.z.array(ChunkV49Schema).default([]),
  datasets: import_v3208.z.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3208.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3208.z.array(VariableV21Schema).default([]),
  widgets: import_v3208.z.array(WidgetV46Schema).default([]),
  sheets: import_v3208.z.array(SheetV9Schema).default([]),
  dataTables: import_v3208.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3208.z.array(RandomTableV48Schema).default([]),
  tags: import_v3208.z.array(TagV3Schema).default([]),
  tagCategories: import_v3208.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3208.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3208.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3208.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3208.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v50.schema.ts
var import_v3209 = require("zod/v3");
var BeyondPaperV50Schema = import_v3209.z.object({
  // Format metadata
  version: import_v3209.z.literal(50),
  format: import_v3209.z.literal("bypp"),
  // Bundle metadata
  name: import_v3209.z.string(),
  exportedAt: import_v3209.z.string(),
  bundleVersion: import_v3209.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_v3209.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_v3209.z.array(import_v3209.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_v3209.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_v3209.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_v3209.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_v3209.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_v3209.z.array(EntitySubtypeV43Schema).default([]),
  entities: import_v3209.z.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_v3209.z.array(EntitySpawnV3Schema).default([]),
  pages: import_v3209.z.array(PageV1Schema).default([]),
  chunks: import_v3209.z.array(ChunkV49Schema).default([]),
  datasets: import_v3209.z.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_v3209.z.array(AttributesSetV40Schema).default([]),
  variables: import_v3209.z.array(VariableV22Schema).default([]),
  widgets: import_v3209.z.array(WidgetV46Schema).default([]),
  sheets: import_v3209.z.array(SheetV9Schema).default([]),
  dataTables: import_v3209.z.array(DataTableV4Schema).default([]),
  randomTables: import_v3209.z.array(RandomTableV48Schema).default([]),
  tags: import_v3209.z.array(TagV3Schema).default([]),
  tagCategories: import_v3209.z.array(TagCategoryV2Schema).default([]),
  scenes: import_v3209.z.array(SceneV2Schema).default([]),
  sceneMaps: import_v3209.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_v3209.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_v3209.z.array(AssetV4Schema).default([])
});

// src/migrations/v49-to-v48.ts
var NO_ROW = VariableChoiceUidSchema.parse("no-row");

// src/models/system-variable.v31.schema.ts
var import_v3210 = require("zod/v3");
var SystemVariableUidV31Schema = import_v3210.z.enum([
  "system-name",
  "system-description",
  "system-image",
  "system-inventory",
  "system-quantity",
  "system-weight"
]);

// src/models/system-variable.v47.schema.ts
var import_v3211 = require("zod/v3");
var SystemVariableUidV47Schema = import_v3211.z.enum([
  ...SystemVariableUidV31Schema.options,
  "system-summons",
  "system-price"
]);

// src/v51.ts
var BYPP_FORMAT_VERSION2 = 51;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ActionEntityListLineSchema,
  ActionListLineSchema,
  ActionOutcomeSchema,
  ActionPromptOptionSchema,
  ActionPromptSchema,
  ActionRequirementSchema,
  ActionRollSchema,
  ActionSectionsSchema,
  ActionTableSchema,
  ActionZoneSchema,
  ArtistCreditSchema,
  ArtistSchema,
  AspectEntitySchema,
  AssetSchema,
  AttributesSetLaneSchema,
  AttributesSetSchema,
  BYPP_FORMAT_VERSION,
  BeyondPaperSchema,
  BundleCreditSchema,
  BundleImageSchema,
  ByppFileUrlSchema,
  CategoryByDatasetSchema,
  CharacterEntitySchema,
  ChoiceOptionSchema,
  ChoiceVariableSchema,
  ChunkDataTableSchema,
  ChunkMarkdownSchema,
  ChunkSchema,
  CreditSchema,
  CurrencySchema,
  DataTableComparatorSchema,
  DataTableConditionSchema,
  DataTableNumberConditionSchema,
  DataTableSchema,
  DatasetCategorySchema,
  DatasetConditionSchema,
  DatasetSchema,
  DialectSchema,
  EntityActionSchema,
  EntityModeSchema,
  EntitySchema,
  EntityShortcutRowSchema,
  EntityShortcutSchema,
  EntitySpawnRefVariableSchema,
  EntitySpawnSchema,
  EntitySubtypeSchema,
  EntityTypeSchema,
  ItemEntitySchema,
  ItemKindSchema,
  ListOptionSchema,
  ModeListUpdateSchema,
  NumberVariableSchema,
  PageSchema,
  PipsLayoutSchema,
  RandomTableRowSchema,
  RandomTableSchema,
  RequirementSchema,
  RequirementSourceSchema,
  RollVariableSchema,
  SceneBackgroundSchema,
  SceneMapSchema,
  SceneSchema,
  SheetSchema,
  ShortcutActionFromSchema,
  SidesSchema,
  SpawnOwnerSchema,
  SpawnRefGameDisplaySchema,
  StackOrderEntrySchema,
  StyleSchema,
  SystemVariableUidSchema,
  TagCategorySchema,
  TagSchema,
  ThemeSchema,
  ThemeStyleSchema,
  ThemeTagStyleSchema,
  VariableSchema,
  VariableUpdateSchema,
  VehicleEntitySchema,
  WidgetBigNumberSchema,
  WidgetPipsSchema,
  WidgetSchema,
  WidgetSlotSchema,
  WithArtistCreditSchema,
  WithIconSchema
});
//# sourceMappingURL=v51.cjs.map