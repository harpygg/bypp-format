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

// src/v40.ts
var v40_exports = {};
__export(v40_exports, {
  ActionRollSchema: () => ActionRollV26Schema,
  ActionSectionsSchema: () => ActionSectionsV26Schema,
  ArtistCreditSchema: () => ArtistCreditV1Schema,
  ArtistSchema: () => ArtistV33Schema,
  AssetSchema: () => AssetV4Schema,
  AttributesSetLaneSchema: () => AttributesSetLaneV40Schema,
  AttributesSetSchema: () => AttributesSetV40Schema,
  BYPP_FORMAT_VERSION: () => BYPP_FORMAT_VERSION2,
  BeyondPaperSchema: () => BeyondPaperV40Schema,
  BundleCreditSchema: () => BundleCreditV29Schema,
  BundleImageSchema: () => BundleImageV15Schema,
  ByppFileUrlSchema: () => ByppFileUrlV1Schema,
  CategoryByDatasetSchema: () => CategoryByDatasetV16Schema,
  CharacterEntitySchema: () => CharacterEntityV12Schema,
  ChoiceOptionSchema: () => ChoiceOptionV27Schema,
  ChoiceVariableSchema: () => ChoiceVariableV16Schema,
  ChunkMarkdownSchema: () => ChunkMarkdownV12Schema,
  ChunkSchema: () => ChunkV12Schema,
  CreditSchema: () => CreditV1Schema,
  DataTableSchema: () => DataTableV4Schema,
  DatasetCategorySchema: () => DatasetCategoryV7Schema,
  DatasetConditionSchema: () => DatasetConditionV6Schema,
  DatasetSchema: () => DatasetV8Schema,
  DialectSchema: () => DialectV3Schema,
  EntityActionSchema: () => EntityActionV3Schema,
  EntityModeSchema: () => EntityModeV35Schema,
  EntitySchema: () => EntityV12Schema,
  EntityShortcutRowSchema: () => EntityShortcutRowV31Schema,
  EntityShortcutSchema: () => EntityShortcutV31Schema,
  EntitySpawnRefVariableSchema: () => EntitySpawnRefVariableV16Schema,
  EntitySpawnSchema: () => EntitySpawnV3Schema,
  EntitySubtypeSchema: () => EntitySubtypeV30Schema,
  FormulaGameDisplaySchema: () => FormulaGameDisplayV14Schema,
  GameDisplayPortraitSchema: () => GameDisplayPortraitV14Schema,
  GameDisplayShapeSchema: () => GameDisplayShapeV14Schema,
  ItemKindSchema: () => ItemKindV31Schema,
  ListOptionSchema: () => ListOptionV35Schema,
  ModeListUpdateSchema: () => ModeListUpdateV35Schema,
  NumberGameDisplaySchema: () => NumberGameDisplayV14Schema,
  NumberVariableSchema: () => NumberVariableV16Schema,
  PageSchema: () => PageV1Schema,
  PipsLayoutSchema: () => PipsLayoutV15Schema,
  RandomTableSchema: () => RandomTableV7Schema,
  RequirementSchema: () => RequirementV1Schema,
  RequirementSourceSchema: () => RequirementSourceV1Schema,
  RollVariableSchema: () => RollVariableV16Schema,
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
  SystemVariableUidSchema: () => SystemVariableUidV31Schema,
  TagCategorySchema: () => TagCategoryV2Schema,
  TagSchema: () => TagV3Schema,
  ThemeSchema: () => ThemeV25Schema,
  ThemeStyleSchema: () => ThemeStyleV25Schema,
  ThemeTagStyleSchema: () => ThemeTagStyleV25Schema,
  VariableSchema: () => VariableV16Schema,
  VariableUpdateSchema: () => VariableUpdateV26Schema,
  WidgetPipsSchema: () => WidgetPipsV18Schema,
  WidgetSchema: () => WidgetV18Schema,
  WidgetSlotSchema: () => WidgetSlotV18Schema,
  WithArtistCreditSchema: () => WithArtistCreditV1Schema,
  WithIconSchema: () => WithIconV1Schema
});
module.exports = __toCommonJS(v40_exports);

// src/schemas/bypp.v41.schema.ts
var import_zod129 = require("zod");

// src/models/artist.v33.schema.ts
var import_zod34 = require("zod");

// src/schemas/bypp.v3.schema.ts
var import_zod33 = require("zod");

// src/models/asset.v1.schema.ts
var import_zod6 = require("zod");

// src/mixins/with-audio-urls.v1.schema.ts
var import_zod = require("zod");
var WithAudioUrlsV1Schema = import_zod.z.object({
  audioUrl: import_zod.z.string().optional(),
  audioDurationSeconds: import_zod.z.number().optional(),
  audioExt: import_zod.z.enum(["mp3", "ogg"]).optional()
});

// src/mixins/with-images-urls.v1.schema.ts
var import_zod2 = require("zod");
var WithImagesUrlsV1Schema = import_zod2.z.object({
  originalUrl: import_zod2.z.string().optional(),
  thumbnailUrl: import_zod2.z.string().optional(),
  squareUrl: import_zod2.z.string().optional(),
  closeupUrl: import_zod2.z.string().optional()
});

// src/mixins/with-name.v1.schema.ts
var import_zod3 = require("zod");
var WithNameV1Schema = import_zod3.z.object({
  name: import_zod3.z.string()
});

// src/mixins/with-video-urls.v1.schema.ts
var import_zod4 = require("zod");
var ImageDimensionsV1Schema = import_zod4.z.object({
  width: import_zod4.z.number(),
  height: import_zod4.z.number()
});
var WithVideoUrlsV1Schema = import_zod4.z.object({
  videoUrl: import_zod4.z.string().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/uid.ts
var import_zod5 = require("zod");
var EntityUidSchema = import_zod5.z.string();
var PageUidSchema = import_zod5.z.string();
var ChunkUidSchema = import_zod5.z.string();
var DatasetUidSchema = import_zod5.z.string();
var VariableUidSchema = import_zod5.z.string();
var WidgetUidSchema = import_zod5.z.string();
var RandomTableUidSchema = import_zod5.z.string();
var RandomTableRowUidSchema = import_zod5.z.string();
var TagUidSchema = import_zod5.z.string();
var TagCategoryUidSchema = import_zod5.z.string();
var SceneUidSchema = import_zod5.z.string();
var SceneMapUidSchema = import_zod5.z.string();
var SceneBackgroundUidSchema = import_zod5.z.string();
var AssetUidSchema = import_zod5.z.string();
var DialectUidSchema = import_zod5.z.string();
var SheetUidSchema = import_zod5.z.string();
var EntityTokenUidSchema = import_zod5.z.string();
var VariableChoiceUidSchema = import_zod5.z.string();
var DataTableUidSchema = import_zod5.z.string();
var DataTableRowUidSchema = import_zod5.z.string();
var DataTableColumnUidSchema = import_zod5.z.string();
var EntityActionUidSchema = import_zod5.z.string();
var EntitySpawnUidSchema = import_zod5.z.string();
var EntitySubtypeUidSchema = import_zod5.z.string();
var EntityModeUidSchema = import_zod5.z.string();
var DatasetCategoryUidSchema = import_zod5.z.string();
var ArtistUidSchema = import_zod5.z.string();
var AttributesSetUidSchema = import_zod5.z.string();
var AttributesSetLaneUidSchema = import_zod5.z.string();

// src/models/asset.v1.schema.ts
var AssetBaseV1Schema = import_zod6.z.object({ uid: AssetUidSchema }).merge(WithNameV1Schema);
var ImageAssetV1Schema = AssetBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_zod6.z.literal("image"),
  dimensions: ImageDimensionsV1Schema
});
var VideoAssetV1Schema = AssetBaseV1Schema.merge(
  WithVideoUrlsV1Schema
).extend({
  type: import_zod6.z.literal("video"),
  dimensions: ImageDimensionsV1Schema
});
var AudioAssetV1Schema = AssetBaseV1Schema.merge(
  WithAudioUrlsV1Schema
).extend({
  type: import_zod6.z.literal("audio")
});
var AudioExternalAssetV1Schema = AssetBaseV1Schema.extend({
  type: import_zod6.z.literal("audio-external"),
  youtubeVideoId: import_zod6.z.string(),
  thumbnailUrl: import_zod6.z.string(),
  durationSeconds: import_zod6.z.number()
});
var EntityAssetV1Schema = AssetBaseV1Schema.extend({
  type: import_zod6.z.literal("entity"),
  entityUid: EntityUidSchema
});
var AssetV1Schema = import_zod6.z.discriminatedUnion("type", [
  ImageAssetV1Schema,
  VideoAssetV1Schema,
  AudioAssetV1Schema,
  AudioExternalAssetV1Schema,
  EntityAssetV1Schema
]);

// src/models/chunk.v1.schema.ts
var import_zod7 = require("zod");
var ChunkBlockStyleV1Schema = import_zod7.z.enum([
  "gm-tips",
  "more-info",
  "warning",
  "quote",
  "note",
  "tip",
  "info",
  "rule"
]);
var ChunkHeadingModeV1Schema = import_zod7.z.enum(["inside", "outside"]);
var ChunkHeadingLevelV1Schema = import_zod7.z.union([
  import_zod7.z.literal(1),
  import_zod7.z.literal(2),
  import_zod7.z.literal(3),
  import_zod7.z.literal(4)
]);
var ChunkBaseV1Schema = import_zod7.z.object({
  uid: ChunkUidSchema,
  name: import_zod7.z.string().nullable().optional(),
  blockStyle: ChunkBlockStyleV1Schema.nullable().optional(),
  headingLevel: ChunkHeadingLevelV1Schema.nullable().optional(),
  headingMode: ChunkHeadingModeV1Schema.nullable().optional()
});
var ChunkTextV1Schema = ChunkBaseV1Schema.extend({
  type: import_zod7.z.literal("text"),
  content: import_zod7.z.string(),
  mentionedEntitiesUids: import_zod7.z.array(EntityUidSchema).optional()
});
var ChunkTextProxyV1Schema = ChunkBaseV1Schema.extend({
  type: import_zod7.z.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV1Schema = ChunkBaseV1Schema.extend({
  type: import_zod7.z.literal("gallery"),
  assetUids: import_zod7.z.array(AssetUidSchema)
});
var ChunkRandomV1Schema = ChunkBaseV1Schema.extend({
  type: import_zod7.z.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: import_zod7.z.boolean().optional()
});
var ChunkV1Schema = import_zod7.z.discriminatedUnion("type", [
  ChunkTextV1Schema,
  ChunkTextProxyV1Schema,
  ChunkGalleryV1Schema,
  ChunkRandomV1Schema
]);

// src/models/data-table.v2.schema.ts
var import_zod11 = require("zod");

// src/mixins/translatable-text.v2.schema.ts
var import_zod8 = require("zod");
var TranslatableTextV2Schema = import_zod8.z.record(import_zod8.z.string(), import_zod8.z.string());

// src/mixins/with-localized-name.v2.schema.ts
var import_zod9 = require("zod");
var WithLocalizedNameV2Schema = import_zod9.z.object({
  name: TranslatableTextV2Schema
});

// src/models/variable.v1.schema.ts
var import_zod10 = require("zod");
var ChoiceOptionV1Schema = import_zod10.z.object({
  uid: VariableChoiceUidSchema,
  label: import_zod10.z.string(),
  icon: import_zod10.z.string().optional(),
  value: import_zod10.z.number().optional()
});
var VariableBaseV1Schema = import_zod10.z.object({ uid: VariableUidSchema }).merge(WithNameV1Schema).extend({
  datasetsUids: import_zod10.z.array(DatasetUidSchema),
  isMandatory: import_zod10.z.boolean().optional(),
  isHiddenFromSheet: import_zod10.z.boolean().optional(),
  label: import_zod10.z.string().optional()
});
var NumberVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_zod10.z.literal("number"),
  defaultValue: import_zod10.z.number().optional()
});
var TextVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_zod10.z.literal("text"),
  maxChars: import_zod10.z.number().optional(),
  defaultValue: import_zod10.z.string().optional()
});
var BooleanVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_zod10.z.literal("boolean"),
  defaultValue: import_zod10.z.boolean().optional()
});
var ChoiceVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_zod10.z.literal("choice"),
  options: import_zod10.z.array(ChoiceOptionV1Schema).optional(),
  isMultiple: import_zod10.z.boolean().optional(),
  hasNumericValue: import_zod10.z.boolean().optional(),
  hasIcon: import_zod10.z.boolean().optional(),
  defaultOptionUids: import_zod10.z.array(VariableChoiceUidSchema).optional()
});
var FormulaVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_zod10.z.literal("formula"),
  formula: import_zod10.z.string().optional(),
  depsVariablesUid: import_zod10.z.array(VariableUidSchema).optional()
});
var IconCompoSlotConfigV1Schema = import_zod10.z.object({
  icon: import_zod10.z.string().nullable(),
  size: import_zod10.z.number().optional(),
  rotate: import_zod10.z.number().optional(),
  revert: import_zod10.z.boolean().optional()
});
var IconCompoV1Schema = import_zod10.z.record(
  import_zod10.z.string(),
  IconCompoSlotConfigV1Schema
);
var ActionVisualV1Schema = import_zod10.z.discriminatedUnion("type", [
  import_zod10.z.object({ type: import_zod10.z.literal("awesome"), icon: import_zod10.z.string() }),
  import_zod10.z.object({ type: import_zod10.z.literal("compo"), icons: IconCompoV1Schema })
]);
var RollVariableV1Schema = VariableBaseV1Schema.extend({
  type: import_zod10.z.literal("roll"),
  diceFormula: import_zod10.z.string().optional(),
  depsVariablesUid: import_zod10.z.array(VariableUidSchema).optional(),
  visual: ActionVisualV1Schema.optional(),
  hue: import_zod10.z.number().nullable().optional()
});
var VariableV1Schema = import_zod10.z.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema
]);

// src/models/data-table.v2.schema.ts
var DataTableColumnBaseV2Schema = import_zod11.z.object({
  uid: DataTableColumnUidSchema,
  label: TranslatableTextV2Schema.optional(),
  icon: import_zod11.z.string().optional(),
  isMandatory: import_zod11.z.boolean().optional()
});
var DataTableColumnNumberV2Schema = DataTableColumnBaseV2Schema.extend(
  {
    type: import_zod11.z.literal("number"),
    defaultNumber: import_zod11.z.number().optional()
  }
);
var DataTableColumnTextV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_zod11.z.literal("text"),
  maxChars: import_zod11.z.number().optional(),
  defaultValue: import_zod11.z.string().optional()
});
var DataTableColumnBooleanV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_zod11.z.literal("boolean"),
  defaultBoolean: import_zod11.z.boolean().optional()
});
var DataTableColumnChoiceV2Schema = DataTableColumnBaseV2Schema.extend(
  {
    type: import_zod11.z.literal("choice"),
    options: import_zod11.z.array(ChoiceOptionV1Schema).optional(),
    isMultiple: import_zod11.z.boolean().optional(),
    hasNumericValue: import_zod11.z.boolean().optional(),
    hasIcon: import_zod11.z.boolean().optional()
  }
);
var DataTableColumnIconV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_zod11.z.literal("icon"),
  defaultIcon: import_zod11.z.string().optional()
});
var DataTableColumnTranslatableTextV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_zod11.z.literal("translatableText"),
  defaultValue: TranslatableTextV2Schema.optional()
});
var DataTableColumnDataTableRefV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_zod11.z.literal("dataTableRef"),
  dataTableUid: DataTableUidSchema.optional(),
  labelColumnUid: DataTableColumnUidSchema.optional(),
  valueColumnUid: DataTableColumnUidSchema.optional(),
  iconColumnUid: DataTableColumnUidSchema.optional(),
  isMultiple: import_zod11.z.boolean().optional(),
  defaultRowUids: import_zod11.z.array(DataTableRowUidSchema).optional()
});
var DataTableColumnDataTableLookupV2Schema = DataTableColumnBaseV2Schema.extend({
  type: import_zod11.z.literal("dataTableLookup"),
  sourceColumnUid: DataTableColumnUidSchema.optional(),
  dataTableUid: DataTableUidSchema.optional(),
  columnUid: DataTableColumnUidSchema.optional(),
  chainedLabelColumnUids: import_zod11.z.array(DataTableColumnUidSchema).optional(),
  multiAggregator: import_zod11.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_zod11.z.string().optional()
});
var DataTableColumnV2Schema = import_zod11.z.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV2Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableCellValueV2Schema = import_zod11.z.union([
  import_zod11.z.string(),
  import_zod11.z.number(),
  import_zod11.z.boolean(),
  import_zod11.z.array(import_zod11.z.string()),
  TranslatableTextV2Schema,
  import_zod11.z.null()
]);
var DataTableRowV2Schema = import_zod11.z.object({
  uid: DataTableRowUidSchema,
  data: import_zod11.z.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV2Schema = import_zod11.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_zod11.z.string().nullable().optional(),
  weight: import_zod11.z.number().optional(),
  adminOnly: import_zod11.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_zod11.z.array(DataTableColumnV2Schema),
  rows: import_zod11.z.array(DataTableRowV2Schema)
});

// src/models/dataset.v1.schema.ts
var import_zod18 = require("zod");

// src/models/entity.v1.schema.ts
var import_zod17 = require("zod");

// src/mixins/with-archive.v1.schema.ts
var import_zod12 = require("zod");
var WithArchiveV1Schema = import_zod12.z.object({
  isArchived: import_zod12.z.boolean()
});

// src/mixins/with-assets.v1.schema.ts
var import_zod13 = require("zod");
var WithAssetsV1Schema = import_zod13.z.object({
  assetUids: import_zod13.z.array(AssetUidSchema).optional()
});

// src/mixins/with-data.v1.schema.ts
var import_zod14 = require("zod");
var VariableDataValueV1Schema = import_zod14.z.union([
  import_zod14.z.string(),
  import_zod14.z.number(),
  import_zod14.z.boolean(),
  import_zod14.z.array(VariableChoiceUidSchema),
  import_zod14.z.null()
]);
var VariablesDataRecordV1Schema = import_zod14.z.record(
  VariableUidSchema,
  VariableDataValueV1Schema
);
var WithDataV1Schema = import_zod14.z.object({
  data: VariablesDataRecordV1Schema.optional()
});

// src/mixins/with-pages.v1.schema.ts
var import_zod15 = require("zod");
var WithPagesV1Schema = import_zod15.z.object({
  pagesOrder: import_zod15.z.array(PageUidSchema)
});

// src/mixins/with-scenes.v1.schema.ts
var import_zod16 = require("zod");
var WithScenesV1Schema = import_zod16.z.object({
  scenesUids: import_zod16.z.array(SceneUidSchema)
});

// src/models/entity.v1.schema.ts
var EntityTypeV1Schema = import_zod17.z.enum([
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
var GroupRankCharacterV1Schema = import_zod17.z.object({
  entityUid: EntityUidSchema,
  label: import_zod17.z.string()
});
var GroupRankV1Schema = import_zod17.z.object({
  label: import_zod17.z.string(),
  characters: import_zod17.z.array(GroupRankCharacterV1Schema)
});
var EntityBaseV1Schema = import_zod17.z.object({
  uid: EntityUidSchema,
  displayName: import_zod17.z.string().nullable(),
  description: import_zod17.z.string().nullable(),
  tagsUid: import_zod17.z.array(TagUidSchema),
  sheetOverrides: import_zod17.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV1Schema).merge(WithArchiveV1Schema).merge(WithPagesV1Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_zod17.z.literal("character")
});
var CreatureEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_zod17.z.literal("creature")
});
var GroupEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_zod17.z.literal("group"),
  ranks: import_zod17.z.array(GroupRankV1Schema),
  charactersUids: import_zod17.z.array(EntityUidSchema)
});
var PlaceEntityV1Schema = EntityBaseV1Schema.merge(
  WithScenesV1Schema
).extend({ type: import_zod17.z.literal("place") });
var ItemEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_zod17.z.literal("item")
});
var NoteEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_zod17.z.literal("note")
});
var AbilityEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_zod17.z.literal("ability")
});
var StoryEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_zod17.z.literal("story")
});
var EventEntityV1Schema = EntityBaseV1Schema.extend({
  type: import_zod17.z.literal("event")
});
var EntityV1Schema = import_zod17.z.discriminatedUnion("type", [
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
var DatasetTargetV1Schema = import_zod18.z.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV1Schema = import_zod18.z.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: import_zod18.z.number().optional(),
  targets: import_zod18.z.array(DatasetTargetV1Schema),
  targetTagsGroup: import_zod18.z.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dialect.v1.schema.ts
var import_zod19 = require("zod");
var DialectFontV1Schema = import_zod19.z.object({
  fontFamily: import_zod19.z.string(),
  fontUrl: import_zod19.z.string()
});
var DialectV1Schema = import_zod19.z.object({
  uid: DialectUidSchema,
  name: import_zod19.z.string(),
  font: DialectFontV1Schema,
  order: import_zod19.z.number().optional(),
  spokenByEntitiesUids: import_zod19.z.array(EntityUidSchema)
});

// src/models/page.v1.schema.ts
var import_zod20 = require("zod");
var PageStandardV1Schema = import_zod20.z.object({ uid: PageUidSchema }).merge(WithNameV1Schema).extend({
  type: import_zod20.z.literal("standard"),
  chunksOrder: import_zod20.z.array(ChunkUidSchema)
});
var PageEntityV1Schema = import_zod20.z.object({
  uid: PageUidSchema,
  type: import_zod20.z.literal("entity"),
  entityUid: EntityUidSchema
});
var PageV1Schema = import_zod20.z.discriminatedUnion("type", [
  PageStandardV1Schema,
  PageEntityV1Schema
]);

// src/models/random-table.v1.schema.ts
var import_zod21 = require("zod");
var RandomTableRowV1Schema = import_zod21.z.object({
  uid: RandomTableRowUidSchema,
  range: import_zod21.z.number(),
  content: import_zod21.z.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV1Schema = import_zod21.z.object({
  uid: RandomTableUidSchema,
  title: import_zod21.z.string(),
  rows: import_zod21.z.array(RandomTableRowV1Schema)
});

// src/models/scene.v1.schema.ts
var import_zod22 = require("zod");
var SceneGameModeV1Schema = import_zod22.z.enum(["2d_vtt", "3d_vtt", "totm"]);
var SceneV1Schema = import_zod22.z.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.nullable().optional(),
  backgroundUid: SceneBackgroundUidSchema.nullable().optional(),
  lightPositionX: import_zod22.z.number().optional(),
  lightPositionY: import_zod22.z.number().optional(),
  lightPositionZ: import_zod22.z.number().optional(),
  lightIntensity: import_zod22.z.number().optional(),
  lightColor: import_zod22.z.string().optional(),
  useCustomLightPosition: import_zod22.z.boolean().optional(),
  indoorLight: import_zod22.z.boolean().optional(),
  weather: import_zod22.z.enum(["none", "fog", "dark"]).nullable().optional(),
  gameMode: SceneGameModeV1Schema.optional()
});

// src/models/scene-background.v1.schema.ts
var import_zod23 = require("zod");
var SceneBackgroundBaseV1Schema = import_zod23.z.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: import_zod23.z.number().optional()
});
var CustomImageSceneBackgroundV1Schema = SceneBackgroundBaseV1Schema.merge(WithImagesUrlsV1Schema).extend({
  type: import_zod23.z.literal("customImage")
});
var CustomVideoSceneBackgroundV1Schema = SceneBackgroundBaseV1Schema.merge(WithVideoUrlsV1Schema).extend({
  type: import_zod23.z.literal("customVideo")
});
var SceneBackgroundV1Schema = import_zod23.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV1Schema,
  CustomVideoSceneBackgroundV1Schema
]);

// src/models/scene-map.v1.schema.ts
var import_zod24 = require("zod");
var GridDataV1Schema = import_zod24.z.object({
  type: import_zod24.z.enum(["square", "hexv", "hexh"]),
  size: import_zod24.z.number(),
  sizeInUnit: import_zod24.z.number(),
  measureUnit: import_zod24.z.string(),
  lineWidth: import_zod24.z.number(),
  color: import_zod24.z.string().nullable().optional(),
  offset: import_zod24.z.object({ x: import_zod24.z.number(), z: import_zod24.z.number() })
});
var SceneMapBaseV1Schema = import_zod24.z.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema
});
var CustomImageSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_zod24.z.literal("customImage")
});
var CustomVideoSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithVideoUrlsV1Schema
).extend({
  type: import_zod24.z.literal("customVideo")
});
var Dd2VttSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: import_zod24.z.literal("dd2vtt")
});
var SceneMapV1Schema = import_zod24.z.discriminatedUnion("type", [
  CustomImageSceneMapV1Schema,
  CustomVideoSceneMapV1Schema,
  Dd2VttSceneMapV1Schema
]);

// src/models/sheet.v2.schema.ts
var import_zod25 = require("zod");
var SheetV2Schema = import_zod25.z.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV1Schema).extend({
  name: import_zod25.z.string().nullable().optional(),
  widgetUids: import_zod25.z.array(WidgetUidSchema),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/tag.v1.schema.ts
var import_zod26 = require("zod");
var TagV1Schema = import_zod26.z.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.nullable(),
  useAsFolder: import_zod26.z.boolean()
});

// src/models/tag-category.v1.schema.ts
var import_zod27 = require("zod");
var TagCategoryV1Schema = import_zod27.z.object({ uid: TagCategoryUidSchema }).merge(WithNameV1Schema);

// src/models/variable.v2.schema.ts
var import_zod28 = require("zod");
var DataTableRefVariableV2Schema = VariableBaseV1Schema.extend({
  type: import_zod28.z.literal("dataTableRef"),
  dataTableUid: DataTableUidSchema.optional(),
  labelColumnUid: DataTableColumnUidSchema.optional(),
  valueColumnUid: DataTableColumnUidSchema.optional(),
  iconColumnUid: DataTableColumnUidSchema.optional(),
  isMultiple: import_zod28.z.boolean().optional(),
  defaultRowUids: import_zod28.z.array(DataTableRowUidSchema).optional()
});
var DataTableLookupVariableV2Schema = VariableBaseV1Schema.extend({
  type: import_zod28.z.literal("dataTableLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  dataTableUid: DataTableUidSchema.optional(),
  columnUid: DataTableColumnUidSchema.optional(),
  chainedLabelColumnUids: import_zod28.z.array(DataTableColumnUidSchema).optional(),
  multiAggregator: import_zod28.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_zod28.z.string().optional()
});
var VariableV2Schema = import_zod28.z.discriminatedUnion("type", [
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
var import_zod32 = require("zod");

// src/mixins/with-area.v1.schema.ts
var import_zod29 = require("zod");
var WithAreaV1Schema = import_zod29.z.object({
  area: import_zod29.z.object({
    width: import_zod29.z.number(),
    height: import_zod29.z.number()
  }).nullable().optional()
});

// src/mixins/with-position.v1.schema.ts
var import_zod30 = require("zod");
var WithPositionV1Schema = import_zod30.z.object({
  position: import_zod30.z.object({
    left: import_zod30.z.number(),
    top: import_zod30.z.number()
  }).nullable().optional()
});

// src/mixins/with-style.v1.schema.ts
var import_zod31 = require("zod");
var StyleV1Schema = import_zod31.z.object({
  justifyContent: import_zod31.z.string().optional(),
  alignItems: import_zod31.z.string().optional(),
  flexDirection: import_zod31.z.string().optional(),
  lineHeight: import_zod31.z.number().optional(),
  fontFamilyId: import_zod31.z.string().optional(),
  fontScale: import_zod31.z.number().optional(),
  color: import_zod31.z.string().optional(),
  paddingTop: import_zod31.z.number().optional(),
  paddingRight: import_zod31.z.number().optional(),
  paddingBottom: import_zod31.z.number().optional(),
  paddingLeft: import_zod31.z.number().optional()
}).nullable().optional();
var WithStyleV1Schema = import_zod31.z.object({
  style: StyleV1Schema
});

// src/models/widget.v1.schema.ts
var WidgetBaseV1Schema = import_zod32.z.object({ uid: WidgetUidSchema }).merge(WithNameV1Schema).merge(WithAreaV1Schema).merge(WithPositionV1Schema).merge(WithStyleV1Schema).extend({
  variableUid: VariableUidSchema.optional()
});
var WidgetEmptyV1Schema = WidgetBaseV1Schema.extend({
  type: import_zod32.z.literal("empty")
});
var WidgetBigNumberV1Schema = WidgetBaseV1Schema.extend({
  type: import_zod32.z.literal("bigNumber"),
  min: import_zod32.z.number().optional(),
  max: import_zod32.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional(),
  unit: import_zod32.z.string().optional()
});
var WidgetPlainTextV1Schema = WidgetBaseV1Schema.extend({
  type: import_zod32.z.literal("plainText")
});
var WidgetToggleV1Schema = WidgetBaseV1Schema.extend({
  type: import_zod32.z.literal("toggle"),
  toggleIconType: import_zod32.z.string().optional()
});
var WidgetBulletListV1Schema = WidgetBaseV1Schema.extend({
  type: import_zod32.z.literal("bulletList"),
  listVisibility: import_zod32.z.string().optional(),
  listStyleBulletBreakline: import_zod32.z.boolean().optional(),
  listStyleBulletType: import_zod32.z.string().optional(),
  listStyleBulletGap: import_zod32.z.number().optional(),
  listStyleBulletIconGap: import_zod32.z.number().optional(),
  listOptionStyle: import_zod32.z.string().optional()
});
var WidgetInlineListV1Schema = WidgetBaseV1Schema.extend({
  type: import_zod32.z.literal("inlineList"),
  listStyleTextSeparator: import_zod32.z.string().optional(),
  listVisibility: import_zod32.z.string().optional(),
  listOptionStyle: import_zod32.z.string().optional()
});
var WidgetPipsV1Schema = WidgetBaseV1Schema.extend({
  type: import_zod32.z.literal("pips"),
  icon: import_zod32.z.string().optional(),
  gapX: import_zod32.z.number().optional(),
  gapY: import_zod32.z.number().optional(),
  max: import_zod32.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var BarOrientationV1Schema = import_zod32.z.enum(["ltr", "rtl", "ttb", "btt"]);
var WidgetBarV1Schema = WidgetBaseV1Schema.extend({
  type: import_zod32.z.literal("bar"),
  min: import_zod32.z.number().optional(),
  max: import_zod32.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional(),
  unit: import_zod32.z.string().optional(),
  orientation: BarOrientationV1Schema.optional(),
  barColor: import_zod32.z.string().optional(),
  bgColor: import_zod32.z.string().optional(),
  showValue: import_zod32.z.boolean().optional()
});
var WidgetV1Schema = import_zod32.z.discriminatedUnion("type", [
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
var CcLicenseV3Schema = import_zod33.z.enum([
  "CC0",
  "CC-BY",
  "CC-BY-SA",
  "CC-BY-NC",
  "CC-BY-NC-SA",
  "CC-BY-ND",
  "CC-BY-NC-ND",
  "ARR"
]);
var AttributionV3Schema = import_zod33.z.object({
  authorName: import_zod33.z.string().min(1),
  authorUrl: import_zod33.z.string().url().optional(),
  sourceUrl: import_zod33.z.string().url().optional()
});
var ParentAttributionV3Schema = import_zod33.z.object({
  artifactName: import_zod33.z.string().min(1),
  authorName: import_zod33.z.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: import_zod33.z.string().url().optional()
});
var BeyondPaperV3Schema = import_zod33.z.object({
  // Format metadata
  version: import_zod33.z.literal(3),
  format: import_zod33.z.literal("bypp"),
  // Bundle metadata
  name: import_zod33.z.string(),
  exportedAt: import_zod33.z.string(),
  bundleVersion: import_zod33.z.string(),
  // Licensing & attribution (new in v3)
  license: CcLicenseV3Schema,
  licenseVersion: import_zod33.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV3Schema.optional(),
  creatorLinks: import_zod33.z.array(import_zod33.z.string().url()).optional(),
  // Content
  dialects: import_zod33.z.array(DialectV1Schema),
  entities: import_zod33.z.array(EntityV1Schema),
  pages: import_zod33.z.array(PageV1Schema),
  chunks: import_zod33.z.array(ChunkV1Schema),
  datasets: import_zod33.z.array(DatasetV1Schema),
  variables: import_zod33.z.array(VariableV2Schema),
  widgets: import_zod33.z.array(WidgetV1Schema),
  sheets: import_zod33.z.array(SheetV2Schema),
  dataTables: import_zod33.z.array(DataTableV2Schema),
  randomTables: import_zod33.z.array(RandomTableV1Schema),
  tags: import_zod33.z.array(TagV1Schema),
  tagCategories: import_zod33.z.array(TagCategoryV1Schema),
  scenes: import_zod33.z.array(SceneV1Schema),
  sceneMaps: import_zod33.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_zod33.z.array(SceneBackgroundV1Schema),
  assets: import_zod33.z.array(AssetV1Schema)
});

// src/models/artist.v33.schema.ts
var ArtistV33Schema = import_zod34.z.object({
  uid: ArtistUidSchema,
  name: import_zod34.z.string().min(1),
  url: import_zod34.z.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});

// src/models/asset.v4.schema.ts
var import_zod42 = require("zod");

// src/mixins/with-artist-credit.v1.schema.ts
var import_zod35 = require("zod");
var ArtistCreditV1Schema = import_zod35.z.object({
  artistUid: ArtistUidSchema,
  license: CcLicenseV3Schema.optional()
});
var WithArtistCreditV1Schema = import_zod35.z.object({
  artistCredit: ArtistCreditV1Schema.optional()
});

// src/models/asset.v3.schema.ts
var import_zod41 = require("zod");

// src/mixins/with-credit.v1.schema.ts
var import_zod36 = require("zod");
var CreditV1Schema = import_zod36.z.object({
  name: import_zod36.z.string().min(1),
  url: import_zod36.z.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});
var WithCreditV1Schema = import_zod36.z.object({
  credit: CreditV1Schema.optional()
});

// src/models/asset.v2.schema.ts
var import_zod40 = require("zod");

// src/mixins/with-audio-urls.v2.schema.ts
var import_zod37 = require("zod");
var WithAudioUrlsV2Schema = import_zod37.z.object({
  audioUrl: import_zod37.z.string().url().optional(),
  audioDurationSeconds: import_zod37.z.number().optional(),
  audioExt: import_zod37.z.string().optional()
});

// src/mixins/with-images-urls.v2.schema.ts
var import_zod38 = require("zod");
var WithImagesUrlsV2Schema = import_zod38.z.object({
  originalUrl: import_zod38.z.string().url().optional(),
  thumbnailUrl: import_zod38.z.string().url().optional(),
  squareUrl: import_zod38.z.string().url().optional(),
  closeupUrl: import_zod38.z.string().url().optional()
});

// src/mixins/with-video-urls.v2.schema.ts
var import_zod39 = require("zod");
var WithVideoUrlsV2Schema = import_zod39.z.object({
  videoUrl: import_zod39.z.string().url().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/models/asset.v2.schema.ts
var AssetBaseV2Schema = import_zod40.z.object({ uid: AssetUidSchema }).merge(WithNameV1Schema);
var ImageAssetV2Schema = AssetBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: import_zod40.z.literal("image"),
  dimensions: ImageDimensionsV1Schema
});
var VideoAssetV2Schema = AssetBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_zod40.z.literal("video"),
  dimensions: ImageDimensionsV1Schema
});
var AudioAssetV2Schema = AssetBaseV2Schema.merge(
  WithAudioUrlsV2Schema
).extend({
  type: import_zod40.z.literal("audio")
});
var AudioExternalAssetV2Schema = AssetBaseV2Schema.extend({
  type: import_zod40.z.literal("audio-external"),
  provider: import_zod40.z.string(),
  externalId: import_zod40.z.string(),
  thumbnailUrl: import_zod40.z.string().url().optional(),
  durationSeconds: import_zod40.z.number().optional()
});
var EntityAssetV2Schema = AssetBaseV2Schema.extend({
  type: import_zod40.z.literal("entity"),
  entityUid: EntityUidSchema
});
var AssetV2Schema = import_zod40.z.discriminatedUnion("type", [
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
var AssetV3Schema = import_zod41.z.discriminatedUnion("type", [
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
var AssetV4Schema = import_zod42.z.discriminatedUnion("type", [
  ImageAssetV4Schema,
  VideoAssetV4Schema,
  AudioAssetV4Schema,
  AudioExternalAssetV4Schema,
  EntityAssetV4Schema
]);

// src/models/bundle-credit.v29.schema.ts
var import_zod43 = require("zod");
var BundleCreditV29Schema = CreditV1Schema.extend({
  role: import_zod43.z.string().min(1).optional()
});

// src/mixins/with-images-urls.v3.schema.ts
var WithImagesUrlsV3Schema = WithImagesUrlsV2Schema.extend({
  dimensions: ImageDimensionsV1Schema.optional()
});

// src/models/bundle-image.v15.schema.ts
var BundleImageV15Schema = WithImagesUrlsV3Schema.merge(
  WithArtistCreditV1Schema
);

// src/models/chunk.v12.schema.ts
var import_zod46 = require("zod");

// src/models/chunk.v2.schema.ts
var import_zod44 = require("zod");
var ChunkBaseV2Schema = import_zod44.z.object({
  uid: ChunkUidSchema,
  name: import_zod44.z.string().optional(),
  blockStyle: ChunkBlockStyleV1Schema.optional(),
  headingLevel: ChunkHeadingLevelV1Schema.optional(),
  headingMode: ChunkHeadingModeV1Schema.optional()
});
var ChunkTextV2Schema = ChunkBaseV2Schema.extend({
  type: import_zod44.z.literal("text"),
  content: import_zod44.z.string(),
  mentionedEntitiesUids: import_zod44.z.array(EntityUidSchema).optional()
});
var ChunkTextProxyV2Schema = ChunkBaseV2Schema.extend({
  type: import_zod44.z.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV2Schema = ChunkBaseV2Schema.extend({
  type: import_zod44.z.literal("gallery"),
  assetUids: import_zod44.z.array(AssetUidSchema).default([])
});
var ChunkRandomV2Schema = ChunkBaseV2Schema.extend({
  type: import_zod44.z.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: import_zod44.z.boolean().optional()
});
var ChunkV2Schema = import_zod44.z.discriminatedUnion("type", [
  ChunkTextV2Schema,
  ChunkTextProxyV2Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v11.schema.ts
var import_zod45 = require("zod");
var ChunkTextV11Schema = ChunkBaseV2Schema.extend({
  type: import_zod45.z.literal("text"),
  content: import_zod45.z.string(),
  mentionedEntitiesUids: import_zod45.z.array(EntityUidSchema).optional(),
  wrappedInEntityUid: EntityUidSchema.optional()
});
var ChunkV11Schema = import_zod45.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v12.schema.ts
var ChunkMarkdownV12Schema = ChunkBaseV2Schema.extend({
  type: import_zod46.z.literal("markdown"),
  content: import_zod46.z.string()
});
var ChunkV12Schema = import_zod46.z.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema
]);

// src/models/data-table.v4.schema.ts
var import_zod56 = require("zod");

// src/models/data-table.v3.schema.ts
var import_zod47 = require("zod");
var DataTableRowV3Schema = import_zod47.z.object({
  uid: DataTableRowUidSchema,
  data: import_zod47.z.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV3Schema = import_zod47.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_zod47.z.string().optional(),
  weight: import_zod47.z.number().optional(),
  adminOnly: import_zod47.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_zod47.z.array(DataTableColumnV2Schema).default([]),
  rows: import_zod47.z.array(DataTableRowV3Schema).default([])
});

// src/models/variable.v11.schema.ts
var import_zod55 = require("zod");

// src/models/variable.v8.schema.ts
var import_zod52 = require("zod");

// src/mixins/with-icon.v1.schema.ts
var import_zod48 = require("zod");
var WithIconV1Schema = import_zod48.z.object({
  icon: import_zod48.z.string().optional()
});

// src/models/variable.v5.schema.ts
var import_zod49 = require("zod");
var ImageVariableV5Schema = VariableBaseV1Schema.extend({
  type: import_zod49.z.literal("image")
});
var VariableV5Schema = import_zod49.z.discriminatedUnion("type", [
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
var import_zod50 = require("zod");
var DataTableDirectLookupVariableV6Schema = VariableBaseV1Schema.extend(
  {
    type: import_zod50.z.literal("dataTableDirectLookup"),
    dataTableUid: DataTableUidSchema.optional(),
    columnUid: DataTableColumnUidSchema.optional(),
    rowUids: import_zod50.z.array(DataTableRowUidSchema).optional(),
    chainedLabelColumnUids: import_zod50.z.array(DataTableColumnUidSchema).optional(),
    multiAggregator: import_zod50.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
    multiSeparator: import_zod50.z.string().optional()
  }
);
var VariableV6Schema = import_zod50.z.discriminatedUnion("type", [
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
var import_zod51 = require("zod");
var NumberVariableV2Schema = NumberVariableV1Schema.extend({
  min: import_zod51.z.number().optional(),
  max: import_zod51.z.number().optional(),
  step: import_zod51.z.number().optional()
});
var VariableV7Schema = import_zod51.z.discriminatedUnion("type", [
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
var VariableV8Schema = import_zod52.z.discriminatedUnion("type", [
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
var import_zod53 = require("zod");
var EntityRefVariableV9Schema = VariableBaseV8Schema.extend({
  type: import_zod53.z.literal("entityRef"),
  sourceVariableUid: VariableUidSchema.optional(),
  targetsTypes: import_zod53.z.array(import_zod53.z.string()).optional(),
  targetsTags: import_zod53.z.array(TagUidSchema).optional(),
  targetTagsGroup: import_zod53.z.enum(["every", "some"]).optional(),
  max: import_zod53.z.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var EntityLookupVariableV9Schema = VariableBaseV8Schema.extend({
  type: import_zod53.z.literal("entityLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  keyVariableUid: VariableUidSchema.optional(),
  labelVariableUid: VariableUidSchema.optional(),
  multiAggregator: import_zod53.z.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: import_zod53.z.string().optional()
});
var VariableV9Schema = import_zod53.z.discriminatedUnion("type", [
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
var import_zod54 = require("zod");
var VariableUpdateV26Schema = import_zod54.z.object({
  variableUid: VariableUidSchema,
  formula: import_zod54.z.string()
});
var ActionRollV26Schema = import_zod54.z.object({
  key: import_zod54.z.string(),
  label: import_zod54.z.string(),
  diceFormula: import_zod54.z.string()
});
var ActionSectionsV26Schema = import_zod54.z.object({
  rolls: import_zod54.z.array(ActionRollV26Schema).optional(),
  updates: import_zod54.z.array(VariableUpdateV26Schema).optional(),
  log: import_zod54.z.string().optional()
});
var RollVariableV10Schema = RollVariableV8Schema.merge(
  ActionSectionsV26Schema
);
var VariableV10Schema = import_zod54.z.discriminatedUnion("type", [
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

// src/models/variable.v11.schema.ts
var VariableLabelV27Schema = import_zod55.z.object({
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
  options: import_zod55.z.array(ChoiceOptionV27Schema).optional()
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
var VariableV11Schema = import_zod55.z.discriminatedUnion("type", [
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

// src/models/data-table.v4.schema.ts
var DataTableColumnChoiceV4Schema = DataTableColumnChoiceV2Schema.extend({
  options: import_zod56.z.array(ChoiceOptionV27Schema).optional()
});
var DataTableColumnV4Schema = import_zod56.z.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV4Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableV4Schema = import_zod56.z.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: import_zod56.z.string().optional(),
  weight: import_zod56.z.number().optional(),
  adminOnly: import_zod56.z.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: import_zod56.z.array(DataTableColumnV4Schema).default([]),
  rows: import_zod56.z.array(DataTableRowV3Schema).default([])
});

// src/models/attributes-set.v40.schema.ts
var import_zod62 = require("zod");

// src/models/dataset.v2.schema.ts
var import_zod57 = require("zod");
var DatasetTargetV2Schema = import_zod57.z.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV2Schema = import_zod57.z.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: import_zod57.z.number().optional(),
  targets: import_zod57.z.array(DatasetTargetV2Schema).default([]),
  targetTagsGroup: import_zod57.z.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dataset.v6.schema.ts
var import_zod61 = require("zod");

// src/models/dataset.v5.schema.ts
var import_zod60 = require("zod");

// src/models/dataset.v4.schema.ts
var import_zod59 = require("zod");

// src/models/dataset.v3.schema.ts
var import_zod58 = require("zod");
var DatasetV3Schema = DatasetV2Schema.extend({
  targetsSubtypes: import_zod58.z.array(EntitySubtypeUidSchema).default([])
});

// src/models/dataset.v4.schema.ts
var DatasetV4Schema = DatasetV3Schema.merge(WithIconV1Schema).extend({
  adminOnly: import_zod59.z.boolean().optional()
});

// src/models/dataset.v5.schema.ts
var DatasetV5Schema = DatasetV4Schema.extend({
  laneWidgetUids: import_zod60.z.array(WidgetUidSchema).optional()
});

// src/models/dataset.v6.schema.ts
var DatasetConditionV6Schema = import_zod61.z.object({
  variableUid: VariableUidSchema,
  values: import_zod61.z.array(
    import_zod61.z.union([VariableChoiceUidSchema, DataTableRowUidSchema, EntityUidSchema])
  )
});
var DatasetV6Schema = DatasetV5Schema.extend({
  onlyIf: import_zod61.z.array(DatasetConditionV6Schema).optional()
});

// src/models/attributes-set.v40.schema.ts
var AttributesSetLaneV40Schema = import_zod62.z.object({
  uid: AttributesSetLaneUidSchema,
  weight: import_zod62.z.number()
});
var AttributesSetV40Schema = import_zod62.z.object({
  uid: AttributesSetUidSchema,
  name: import_zod62.z.string(),
  targets: import_zod62.z.array(DatasetTargetV2Schema).default([]),
  targetsSubtypes: import_zod62.z.array(EntitySubtypeUidSchema).default([]),
  targetTagsGroup: import_zod62.z.enum(["every", "some"]).optional(),
  onlyIf: import_zod62.z.array(DatasetConditionV6Schema).optional(),
  lanes: import_zod62.z.array(AttributesSetLaneV40Schema).default([]),
  widgetUids: import_zod62.z.array(WidgetUidSchema).default([])
});

// src/models/dataset.v7.schema.ts
var import_zod63 = require("zod");
var DatasetCategoryV7Schema = import_zod63.z.object({
  uid: DatasetCategoryUidSchema,
  name: import_zod63.z.string(),
  icon: import_zod63.z.string()
});
var DatasetV7Schema = DatasetV6Schema.extend({
  categories: import_zod63.z.array(DatasetCategoryV7Schema).optional()
});

// src/models/dataset.v8.schema.ts
var DatasetV8Schema = DatasetV7Schema.omit({ laneWidgetUids: true });

// src/models/dialect.v3.schema.ts
var import_zod64 = require("zod");
var DialectV3Schema = import_zod64.z.object({
  uid: DialectUidSchema,
  name: import_zod64.z.string(),
  fontFamily: import_zod64.z.string().optional(),
  order: import_zod64.z.number().optional(),
  spokenByEntitiesUids: import_zod64.z.array(EntityUidSchema).default([])
});

// src/models/entity.v12.schema.ts
var import_zod81 = require("zod");

// src/models/entity.v11.schema.ts
var import_zod80 = require("zod");

// src/mixins/with-scenes.v2.schema.ts
var import_zod65 = require("zod");
var WithScenesV2Schema = import_zod65.z.object({
  scenesUids: import_zod65.z.array(SceneUidSchema).default([])
});

// src/models/entity-mode.v35.schema.ts
var import_zod67 = require("zod");

// src/models/entity-mode.v31.schema.ts
var import_zod66 = require("zod");
var EntityModeV31Schema = import_zod66.z.object({
  uid: EntityModeUidSchema,
  label: TranslatableTextV2Schema,
  icon: import_zod66.z.string().optional(),
  arrival: import_zod66.z.enum(["off", "on"]),
  locked: import_zod66.z.literal(true).optional(),
  gameDisplay: import_zod66.z.object({ color: import_zod66.z.string() }).optional(),
  updates: import_zod66.z.array(VariableUpdateV26Schema).default([])
});
var StackOrderEntryV31Schema = import_zod66.z.object({
  spawnUid: EntitySpawnUidSchema,
  modeUid: EntityModeUidSchema
});

// src/models/entity-mode.v35.schema.ts
var ListOptionV35Schema = import_zod67.z.union([
  VariableChoiceUidSchema,
  DataTableRowUidSchema
]);
var ModeListUpdateV35Schema = import_zod67.z.discriminatedUnion("kind", [
  import_zod67.z.object({
    kind: import_zod67.z.literal("add"),
    variableUid: VariableUidSchema,
    options: import_zod67.z.array(ListOptionV35Schema)
  }),
  import_zod67.z.object({
    kind: import_zod67.z.literal("remove"),
    variableUid: VariableUidSchema,
    options: import_zod67.z.array(ListOptionV35Schema)
  }),
  import_zod67.z.object({
    kind: import_zod67.z.literal("choose"),
    key: import_zod67.z.string(),
    variableUid: VariableUidSchema,
    count: import_zod67.z.number().int().positive(),
    options: import_zod67.z.array(ListOptionV35Schema)
  })
]);
var EntityModeV35Schema = EntityModeV31Schema.extend({
  lists: import_zod67.z.array(ModeListUpdateV35Schema).optional()
});

// src/models/entity.v10.schema.ts
var import_zod79 = require("zod");

// src/models/entity.v9.schema.ts
var import_zod78 = require("zod");

// src/models/entity.v8.schema.ts
var import_zod77 = require("zod");

// src/models/entity-action.v3.schema.ts
var import_zod69 = require("zod");

// src/models/entity-action.v2.schema.ts
var import_zod68 = require("zod");
var EntityActionV2Schema = import_zod68.z.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: import_zod68.z.number().nullable().optional(),
  type: import_zod68.z.literal("roll"),
  diceFormula: import_zod68.z.string().optional()
}).merge(ActionSectionsV26Schema);

// src/models/entity-action.v3.schema.ts
var EntityActionV3Schema = EntityActionV2Schema.extend({
  type: import_zod69.z.literal("roll").optional()
});

// src/models/entity-shortcut.v31.schema.ts
var import_zod70 = require("zod");
var ShortcutActionFromV31Schema = import_zod70.z.discriminatedUnion("kind", [
  import_zod70.z.object({ kind: import_zod70.z.literal("subject") }),
  import_zod70.z.object({ kind: import_zod70.z.literal("linked"), entityUid: EntityUidSchema }),
  import_zod70.z.object({ kind: import_zod70.z.literal("held"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutV31Schema = import_zod70.z.discriminatedUnion("kind", [
  import_zod70.z.object({
    kind: import_zod70.z.literal("action"),
    actionKey: import_zod70.z.string(),
    from: ShortcutActionFromV31Schema
  }),
  import_zod70.z.object({ kind: import_zod70.z.literal("item"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutRowV31Schema = import_zod70.z.object({
  slots: import_zod70.z.array(EntityShortcutV31Schema.nullable())
});

// src/models/entity.v7.schema.ts
var import_zod76 = require("zod");

// src/models/entity.v6.schema.ts
var import_zod75 = require("zod");

// src/models/entity.v4.schema.ts
var import_zod74 = require("zod");

// src/models/entity.v3.schema.ts
var import_zod73 = require("zod");

// src/mixins/with-archive.v2.schema.ts
var import_zod71 = require("zod");
var WithArchiveV2Schema = import_zod71.z.object({
  isArchived: import_zod71.z.boolean().default(false)
});

// src/mixins/with-pages.v2.schema.ts
var import_zod72 = require("zod");
var WithPagesV2Schema = import_zod72.z.object({
  pagesOrder: import_zod72.z.array(PageUidSchema).default([])
});

// src/models/entity.v3.schema.ts
var EntityBaseV3Schema = import_zod73.z.object({
  uid: EntityUidSchema,
  displayName: import_zod73.z.string().optional(),
  description: import_zod73.z.string().optional(),
  tagsUid: import_zod73.z.array(TagUidSchema).default([]),
  sheetOverrides: import_zod73.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV3Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_zod73.z.literal("character")
});
var CreatureEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_zod73.z.literal("creature")
});
var GroupEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_zod73.z.literal("group"),
  ranks: import_zod73.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod73.z.array(EntityUidSchema).default([])
});
var PlaceEntityV3Schema = EntityBaseV3Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod73.z.literal("place") });
var ItemEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_zod73.z.literal("item")
});
var NoteEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_zod73.z.literal("note")
});
var AbilityEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_zod73.z.literal("ability")
});
var StoryEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_zod73.z.literal("story")
});
var EventEntityV3Schema = EntityBaseV3Schema.extend({
  type: import_zod73.z.literal("event")
});
var EntityV3Schema = import_zod73.z.discriminatedUnion("type", [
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
  type: import_zod74.z.literal("character")
});
var CreatureEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_zod74.z.literal("creature")
});
var GroupEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_zod74.z.literal("group"),
  ranks: import_zod74.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod74.z.array(EntityUidSchema).default([])
});
var PlaceEntityV4Schema = EntityBaseV4Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod74.z.literal("place") });
var ItemEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_zod74.z.literal("item")
});
var NoteEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_zod74.z.literal("note")
});
var AbilityEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_zod74.z.literal("ability")
});
var StoryEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_zod74.z.literal("story")
});
var EventEntityV4Schema = EntityBaseV4Schema.extend({
  type: import_zod74.z.literal("event")
});
var EntityV4Schema = import_zod74.z.discriminatedUnion("type", [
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
  actions: import_zod75.z.array(EntityActionV2Schema).default([])
});
var CharacterEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_zod75.z.literal("character")
});
var CreatureEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_zod75.z.literal("creature")
});
var GroupEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_zod75.z.literal("group"),
  ranks: import_zod75.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod75.z.array(EntityUidSchema).default([])
});
var PlaceEntityV6Schema = EntityBaseV6Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod75.z.literal("place") });
var ItemEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_zod75.z.literal("item")
});
var NoteEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_zod75.z.literal("note")
});
var AbilityEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_zod75.z.literal("ability")
});
var StoryEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_zod75.z.literal("story")
});
var EventEntityV6Schema = EntityBaseV6Schema.extend({
  type: import_zod75.z.literal("event")
});
var EntityV6Schema = import_zod75.z.discriminatedUnion("type", [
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
  type: import_zod76.z.literal("character")
});
var CreatureEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_zod76.z.literal("creature")
});
var GroupEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_zod76.z.literal("group"),
  ranks: import_zod76.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod76.z.array(EntityUidSchema).default([])
});
var PlaceEntityV7Schema = EntityBaseV7Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod76.z.literal("place") });
var ItemEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_zod76.z.literal("item")
});
var NoteEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_zod76.z.literal("note")
});
var AbilityEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_zod76.z.literal("ability")
});
var StoryEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_zod76.z.literal("story")
});
var EventEntityV7Schema = EntityBaseV7Schema.extend({
  type: import_zod76.z.literal("event")
});
var EntityV7Schema = import_zod76.z.discriminatedUnion("type", [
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
var ItemKindV31Schema = import_zod77.z.discriminatedUnion("kind", [
  import_zod77.z.object({
    kind: import_zod77.z.literal("container"),
    slots: import_zod77.z.number().int().positive()
  }),
  import_zod77.z.object({ kind: import_zod77.z.literal("countable") })
]);
var EntityBaseV8Schema = EntityBaseV7Schema.extend({
  actions: import_zod77.z.array(EntityActionV3Schema).default([]),
  modes: import_zod77.z.array(EntityModeV31Schema).default([]),
  stackOrder: import_zod77.z.array(StackOrderEntryV31Schema).optional(),
  item: ItemKindV31Schema.optional(),
  synonyms: import_zod77.z.array(import_zod77.z.string()).optional(),
  shortcutRows: import_zod77.z.array(EntityShortcutRowV31Schema).optional()
});
var CharacterEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_zod77.z.literal("character")
});
var CreatureEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_zod77.z.literal("creature")
});
var GroupEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_zod77.z.literal("group"),
  ranks: import_zod77.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod77.z.array(EntityUidSchema).default([])
});
var PlaceEntityV8Schema = EntityBaseV8Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod77.z.literal("place") });
var ItemEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_zod77.z.literal("item")
});
var NoteEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_zod77.z.literal("note")
});
var AbilityEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_zod77.z.literal("ability")
});
var StoryEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_zod77.z.literal("story")
});
var EventEntityV8Schema = EntityBaseV8Schema.extend({
  type: import_zod77.z.literal("event")
});
var EntityV8Schema = import_zod77.z.discriminatedUnion("type", [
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
  type: import_zod78.z.literal("character")
});
var CreatureEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_zod78.z.literal("creature")
});
var GroupEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_zod78.z.literal("group"),
  ranks: import_zod78.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod78.z.array(EntityUidSchema).default([])
});
var PlaceEntityV9Schema = EntityBaseV9Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod78.z.literal("place") });
var ItemEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_zod78.z.literal("item")
});
var NoteEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_zod78.z.literal("note")
});
var AbilityEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_zod78.z.literal("ability")
});
var StoryEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_zod78.z.literal("story")
});
var EventEntityV9Schema = EntityBaseV9Schema.extend({
  type: import_zod78.z.literal("event")
});
var EntityV9Schema = import_zod78.z.discriminatedUnion("type", [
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
  hue: import_zod79.z.number().nullable().optional()
});
var CharacterEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_zod79.z.literal("character")
});
var CreatureEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_zod79.z.literal("creature")
});
var GroupEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_zod79.z.literal("group"),
  ranks: import_zod79.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod79.z.array(EntityUidSchema).default([])
});
var PlaceEntityV10Schema = EntityBaseV10Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod79.z.literal("place") });
var ItemEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_zod79.z.literal("item")
});
var NoteEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_zod79.z.literal("note")
});
var AbilityEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_zod79.z.literal("ability")
});
var StoryEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_zod79.z.literal("story")
});
var EventEntityV10Schema = EntityBaseV10Schema.extend({
  type: import_zod79.z.literal("event")
});
var EntityV10Schema = import_zod79.z.discriminatedUnion("type", [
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
  modes: import_zod80.z.array(EntityModeV35Schema).default([])
});
var CharacterEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_zod80.z.literal("character")
});
var CreatureEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_zod80.z.literal("creature")
});
var GroupEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_zod80.z.literal("group"),
  ranks: import_zod80.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod80.z.array(EntityUidSchema).default([])
});
var PlaceEntityV11Schema = EntityBaseV11Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod80.z.literal("place") });
var ItemEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_zod80.z.literal("item")
});
var NoteEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_zod80.z.literal("note")
});
var AbilityEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_zod80.z.literal("ability")
});
var StoryEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_zod80.z.literal("story")
});
var EventEntityV11Schema = EntityBaseV11Schema.extend({
  type: import_zod80.z.literal("event")
});
var EntityV11Schema = import_zod80.z.discriminatedUnion("type", [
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
var CharacterEntityV12Schema = CharacterEntityV11Schema.extend({
  activeModes: import_zod81.z.array(EntityModeUidSchema).optional()
});
var EntityV12Schema = import_zod81.z.discriminatedUnion("type", [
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

// src/models/entity-subtype.v30.schema.ts
var import_zod82 = require("zod");
var EntitySubtypeV30Schema = import_zod82.z.object({
  uid: EntitySubtypeUidSchema,
  name: TranslatableTextV2Schema,
  baseType: EntityTypeV1Schema,
  // A bare icon name, as `with-icon.v1` describes.
  icon: import_zod82.z.string().optional(),
  help: TranslatableTextV2Schema.optional()
});

// src/models/entity-spawn.v3.schema.ts
var import_zod84 = require("zod");

// src/models/entity-spawn.v2.schema.ts
var import_zod83 = require("zod");
var SpawnOwnerV2Schema = import_zod83.z.discriminatedUnion("kind", [
  import_zod83.z.object({ kind: import_zod83.z.literal("entity"), uid: EntityUidSchema }),
  import_zod83.z.object({ kind: import_zod83.z.literal("spawn"), uid: EntitySpawnUidSchema })
]);
var EntitySpawnV2Schema = import_zod83.z.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  owner: SpawnOwnerV2Schema.optional(),
  label: import_zod83.z.string().optional(),
  activeModes: import_zod83.z.array(EntityModeUidSchema).optional(),
  stackOrder: import_zod83.z.array(StackOrderEntryV31Schema).optional()
}).merge(WithDataV1Schema);

// src/models/entity-spawn.v3.schema.ts
var EntitySpawnV3Schema = EntitySpawnV2Schema.extend({
  choices: import_zod84.z.record(import_zod84.z.string(), import_zod84.z.array(ListOptionV35Schema)).optional()
});

// src/models/random-table.v7.schema.ts
var import_zod85 = require("zod");
var RandomTableRowV7Schema = import_zod85.z.object({
  uid: RandomTableRowUidSchema,
  range: import_zod85.z.number().default(1),
  content: import_zod85.z.string(),
  randomTableRefs: import_zod85.z.record(RandomTableUidSchema).optional()
});
var RandomTableV7Schema = import_zod85.z.object({
  uid: RandomTableUidSchema,
  title: import_zod85.z.string(),
  rows: import_zod85.z.array(RandomTableRowV7Schema).default([]),
  diceFormula: import_zod85.z.string().optional()
});

// src/models/requirement.v1.schema.ts
var import_zod86 = require("zod");
var ByppFileUrlV1Schema = import_zod86.z.string().url().refine(
  (url) => {
    try {
      return /\.bypp$/i.test(new URL(url).pathname);
    } catch {
      return false;
    }
  },
  { message: "must be the address of a .bypp file" }
);
var RequirementSourceV1Schema = import_zod86.z.object({
  byppUrl: ByppFileUrlV1Schema,
  bundleName: import_zod86.z.string().optional(),
  bundleVersion: import_zod86.z.string().optional()
});
var RequirementV1Schema = import_zod86.z.object({
  category: import_zod86.z.string(),
  uid: import_zod86.z.string(),
  name: import_zod86.z.string().optional(),
  from: RequirementSourceV1Schema.optional()
});

// src/models/scene.v2.schema.ts
var import_zod87 = require("zod");
var SceneV2Schema = import_zod87.z.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.optional(),
  backgroundUid: SceneBackgroundUidSchema.optional(),
  lightPositionX: import_zod87.z.number().optional(),
  lightPositionY: import_zod87.z.number().optional(),
  lightPositionZ: import_zod87.z.number().optional(),
  lightIntensity: import_zod87.z.number().optional(),
  lightColor: import_zod87.z.string().optional(),
  useCustomLightPosition: import_zod87.z.boolean().optional(),
  indoorLight: import_zod87.z.boolean().optional()
});

// src/models/scene-background.v5.schema.ts
var import_zod91 = require("zod");

// src/models/scene-background.v4.schema.ts
var import_zod90 = require("zod");

// src/models/scene-background.v3.schema.ts
var import_zod89 = require("zod");

// src/models/scene-background.v2.schema.ts
var import_zod88 = require("zod");
var SceneBackgroundBaseV2Schema = import_zod88.z.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: import_zod88.z.number().optional()
});
var CustomImageSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV2Schema).extend({
  type: import_zod88.z.literal("customImage")
});
var CustomVideoSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: import_zod88.z.literal("customVideo")
});
var SceneBackgroundV2Schema = import_zod88.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV2Schema
]);

// src/models/scene-background.v3.schema.ts
var CustomImageSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV3Schema).extend({
  type: import_zod89.z.literal("customImage")
});
var CustomVideoSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: import_zod89.z.literal("customVideo")
});
var SceneBackgroundV3Schema = import_zod89.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV3Schema
]);

// src/models/scene-background.v4.schema.ts
var CustomImageSceneBackgroundV4Schema = CustomImageSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var CustomVideoSceneBackgroundV4Schema = CustomVideoSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var SceneBackgroundV4Schema = import_zod90.z.discriminatedUnion("type", [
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
var SceneBackgroundV5Schema = import_zod91.z.discriminatedUnion("type", [
  CustomImageSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV5Schema
]);

// src/models/scene-map.v5.schema.ts
var import_zod95 = require("zod");

// src/models/scene-map.v4.schema.ts
var import_zod94 = require("zod");

// src/models/scene-map.v3.schema.ts
var import_zod93 = require("zod");

// src/models/scene-map.v2.schema.ts
var import_zod92 = require("zod");
var SceneMapBaseV2Schema = import_zod92.z.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema,
  sourceFormat: import_zod92.z.string().optional()
});
var CustomImageSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: import_zod92.z.literal("customImage")
});
var CustomVideoSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_zod92.z.literal("customVideo")
});
var SceneMapV2Schema = import_zod92.z.discriminatedUnion("type", [
  CustomImageSceneMapV2Schema,
  CustomVideoSceneMapV2Schema
]);

// src/models/scene-map.v3.schema.ts
var CustomImageSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV3Schema
).extend({
  type: import_zod93.z.literal("customImage")
});
var CustomVideoSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: import_zod93.z.literal("customVideo")
});
var SceneMapV3Schema = import_zod93.z.discriminatedUnion("type", [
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
var SceneMapV4Schema = import_zod94.z.discriminatedUnion("type", [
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
var SceneMapV5Schema = import_zod95.z.discriminatedUnion("type", [
  CustomImageSceneMapV5Schema,
  CustomVideoSceneMapV5Schema
]);

// src/models/sheet.v8.schema.ts
var import_zod101 = require("zod");

// src/models/sheet.v5.schema.ts
var import_zod100 = require("zod");

// src/mixins/with-style.v3.schema.ts
var import_zod97 = require("zod");

// src/mixins/with-style.v2.schema.ts
var import_zod96 = require("zod");
var ObjectFitV6Schema = import_zod96.z.enum([
  "cover",
  "contain",
  "fill",
  "none",
  "scale-down"
]);
var WidgetBackgroundV6Schema = import_zod96.z.object({
  assetUid: AssetUidSchema,
  objectFit: ObjectFitV6Schema.optional()
});
var StyleV2Schema = import_zod96.z.object({
  justifyContent: import_zod96.z.string().optional(),
  alignItems: import_zod96.z.string().optional(),
  flexDirection: import_zod96.z.string().optional(),
  lineHeight: import_zod96.z.number().optional(),
  fontFamilyId: import_zod96.z.string().optional(),
  fontScale: import_zod96.z.number().optional(),
  color: import_zod96.z.string().optional(),
  paddingTop: import_zod96.z.number().optional(),
  paddingRight: import_zod96.z.number().optional(),
  paddingBottom: import_zod96.z.number().optional(),
  paddingLeft: import_zod96.z.number().optional(),
  // New in v2:
  borderWidth: import_zod96.z.number().optional(),
  borderStyle: import_zod96.z.string().optional(),
  borderColor: import_zod96.z.string().optional(),
  borderRadius: import_zod96.z.string().optional(),
  background: WidgetBackgroundV6Schema.optional()
}).nullable().optional();
var WithStyleV2Schema = import_zod96.z.object({
  style: StyleV2Schema
});

// src/mixins/with-style.v3.schema.ts
var StyleV3Schema = StyleV2Schema.unwrap().unwrap().extend({
  rotation: import_zod97.z.number().optional()
}).nullable().optional();
var WithStyleV3Schema = import_zod97.z.object({
  style: StyleV3Schema
});

// src/models/sheet.v4.schema.ts
var import_zod99 = require("zod");

// src/models/sheet.v3.schema.ts
var import_zod98 = require("zod");
var SheetV3Schema = import_zod98.z.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV2Schema).extend({
  name: import_zod98.z.string().optional(),
  widgetUids: import_zod98.z.array(WidgetUidSchema).default([]),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/sheet.v4.schema.ts
var SheetV4Schema = SheetV3Schema.extend({
  styles: import_zod99.z.record(import_zod99.z.string(), StyleV2Schema).optional()
});

// src/models/sheet.v5.schema.ts
var SheetV5Schema = SheetV4Schema.extend({
  styles: import_zod100.z.record(import_zod100.z.string(), StyleV3Schema).optional()
});

// src/models/sheet.v6.schema.ts
var SheetV6Schema = SheetV5Schema.merge(WithImagesUrlsV3Schema);

// src/models/sheet.v7.schema.ts
var SheetV7Schema = SheetV6Schema.merge(WithCreditV1Schema);

// src/models/sheet.v8.schema.ts
var SheetV8Schema = SheetV7Schema.extend({
  height: import_zod101.z.number().positive().optional()
});

// src/models/sheet.v9.schema.ts
var SheetV9Schema = SheetV8Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);

// src/models/tag.v2.schema.ts
var import_zod102 = require("zod");
var TagV2Schema = import_zod102.z.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.optional(),
  useAsFolder: import_zod102.z.boolean().default(false)
});

// src/models/tag.v3.schema.ts
var TagV3Schema = TagV2Schema.merge(WithIconV1Schema);

// src/models/tag-category.v2.schema.ts
var TagCategoryV2Schema = TagCategoryV1Schema.merge(WithIconV1Schema);

// src/models/theme.v25.schema.ts
var import_zod106 = require("zod");

// src/mixins/with-style.v6.schema.ts
var import_zod105 = require("zod");

// src/mixins/with-style.v5.schema.ts
var import_zod104 = require("zod");

// src/mixins/with-style.v4.schema.ts
var import_zod103 = require("zod");
var StyleV4Schema = StyleV3Schema.unwrap().unwrap().extend({
  fontWeight: import_zod103.z.string().optional(),
  fontStyle: import_zod103.z.string().optional()
}).nullable().optional();
var WithStyleV4Schema = import_zod103.z.object({
  style: StyleV4Schema
});

// src/mixins/with-style.v5.schema.ts
var StyleV5Schema = StyleV4Schema.unwrap().unwrap().extend({
  marginTop: import_zod104.z.number().optional(),
  marginRight: import_zod104.z.number().optional(),
  marginBottom: import_zod104.z.number().optional(),
  marginLeft: import_zod104.z.number().optional(),
  backgroundColor: import_zod104.z.string().optional(),
  textDecoration: import_zod104.z.string().optional(),
  backgroundRepeat: import_zod104.z.boolean().optional()
}).nullable().optional();
var WithStyleV5Schema = import_zod104.z.object({
  style: StyleV5Schema
});

// src/mixins/with-style.v6.schema.ts
var SideV6Schema = import_zod105.z.number();
var SidesV6Schema = import_zod105.z.union([
  SideV6Schema,
  import_zod105.z.array(SideV6Schema).refine((sides) => sides.length === 2 || sides.length === 4, {
    message: "two values for vertical and horizontal, or four clockwise"
  })
]);
var StyleV6Schema = StyleV5Schema.unwrap().unwrap().extend({
  margin: SidesV6Schema.optional(),
  padding: SidesV6Schema.optional(),
  borderWidth: SidesV6Schema.optional()
}).nullable().optional();
var WithStyleV6Schema = import_zod105.z.object({
  style: StyleV6Schema
});

// src/models/theme.v25.schema.ts
var ThemeStyleV25Schema = StyleV6Schema.unwrap().unwrap();
var ThemeTagStyleV25Schema = import_zod106.z.object({
  tagUid: TagUidSchema,
  style: ThemeStyleV25Schema
});
var ThemeV25Schema = import_zod106.z.object({
  slug: import_zod106.z.string().optional(),
  elements: import_zod106.z.record(import_zod106.z.string(), ThemeStyleV25Schema).default({}),
  tagStyles: import_zod106.z.array(ThemeTagStyleV25Schema).default([])
});

// src/models/variable.v17.schema.ts
var import_zod112 = require("zod");

// src/models/variable.v16.schema.ts
var import_zod111 = require("zod");

// src/models/variable.v14.schema.ts
var import_zod109 = require("zod");

// src/models/variable.v12.schema.ts
var import_zod107 = require("zod");
var EntitySpawnRefVariableV12Schema = EntityRefVariableV9Schema.merge(
  VariableLabelV27Schema
).extend({
  type: import_zod107.z.literal("entitySpawnRef")
});
var VariableV12Schema = import_zod107.z.discriminatedUnion("type", [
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
var import_zod108 = require("zod");
var NumberVariableV13Schema = NumberVariableV11Schema.extend({
  maxVariable: VariableUidSchema.nullable().optional()
});
var VariableV13Schema = import_zod108.z.discriminatedUnion("type", [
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
var GameDisplayShapeV14Schema = import_zod109.z.object({
  kind: import_zod109.z.string(),
  visibility: import_zod109.z.string()
});
var GameDisplayPortraitV14Schema = import_zod109.z.object({
  kind: import_zod109.z.string(),
  place: import_zod109.z.string()
});
var NumberGameDisplayV14Schema = import_zod109.z.object({
  color: import_zod109.z.string(),
  icon: import_zod109.z.string().optional(),
  audience: import_zod109.z.string().optional(),
  pipsIcon: import_zod109.z.string().optional(),
  strip: GameDisplayShapeV14Schema.optional(),
  token: GameDisplayShapeV14Schema.optional(),
  portrait: GameDisplayPortraitV14Schema.optional()
});
var FormulaGameDisplayV14Schema = NumberGameDisplayV14Schema.extend({
  max: import_zod109.z.number().optional(),
  maxVariable: VariableUidSchema.optional()
});
var SpawnRefGameDisplayV14Schema = import_zod109.z.object({
  places: import_zod109.z.object({
    strip: import_zod109.z.string().optional(),
    token: import_zod109.z.string().optional(),
    portrait: import_zod109.z.boolean().optional()
  }).optional(),
  audience: import_zod109.z.string().optional()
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
var VariableV14Schema = import_zod109.z.discriminatedUnion("type", [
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
var import_zod110 = require("zod");
var NumberVariableV15Schema = NumberVariableV14Schema.extend({
  refresh: import_zod110.z.string().optional()
});
var VariableV15Schema = import_zod110.z.discriminatedUnion("type", [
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
var CategoryByDatasetV16Schema = import_zod111.z.record(
  import_zod111.z.string(),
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
var VariableV16Schema = import_zod111.z.discriminatedUnion("type", [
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
var NumberVariableV17Schema = NumberVariableV16Schema.omit({
  gameDisplay: true
});
var FormulaVariableV17Schema = FormulaVariableV16Schema.omit({
  gameDisplay: true
});
var VariableV17Schema = import_zod112.z.discriminatedUnion("type", [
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

// src/models/widget.v19.schema.ts
var import_zod124 = require("zod");

// src/models/widget.v18.schema.ts
var import_zod123 = require("zod");

// src/models/widget.v17.schema.ts
var import_zod122 = require("zod");

// src/models/widget.v16.schema.ts
var import_zod121 = require("zod");

// src/models/widget.v15.schema.ts
var import_zod120 = require("zod");

// src/models/widget.v6.schema.ts
var import_zod115 = require("zod");

// src/models/widget.v5.schema.ts
var import_zod114 = require("zod");

// src/models/entity-image-format.v5.schema.ts
var import_zod113 = require("zod");
var ENTITY_IMAGE_RENDITIONS = [
  "original",
  "thumbnail",
  "square",
  "closeup"
];
var EntityImageFormatV5Schema = import_zod113.z.enum(ENTITY_IMAGE_RENDITIONS);

// src/models/widget.v5.schema.ts
var EntityImageObjectFitV5Schema = import_zod114.z.enum([
  "contain",
  "cover",
  "fill",
  "none",
  "scale-down"
]);
var WidgetEntityImageV5Schema = WidgetBaseV1Schema.extend({
  type: import_zod114.z.literal("entityImage"),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional()
});
var WidgetV5Schema = import_zod114.z.discriminatedUnion("type", [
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
var WidgetV6Schema = import_zod115.z.discriminatedUnion("type", [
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
var import_zod116 = require("zod");
var WidgetWheelV7Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).extend({
  type: import_zod116.z.literal("wheel"),
  readingPosition: import_zod116.z.string().optional(),
  labelOrientation: import_zod116.z.string().optional(),
  radius: import_zod116.z.number().optional()
});
var WidgetV7Schema = import_zod116.z.discriminatedUnion("type", [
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
var import_zod117 = require("zod");
var WithWidgetActionsV8Schema = import_zod117.z.object({
  actionsVariablesUids: import_zod117.z.array(VariableUidSchema).optional()
});
var WidgetActionRollV8Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).merge(WithWidgetActionsV8Schema).extend({
  type: import_zod117.z.literal("actionRoll")
});
var WidgetV8Schema = import_zod117.z.discriminatedUnion("type", [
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
var import_zod118 = require("zod");
var WidgetActionRollV9Schema = WidgetActionRollV8Schema.merge(WithCreditV1Schema);
var WidgetV9Schema = import_zod118.z.discriminatedUnion("type", [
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
var import_zod119 = require("zod");
var WidgetEntityGridV14Schema = WidgetBaseV1Schema.extend({
  type: import_zod119.z.literal("entityGrid"),
  gapX: import_zod119.z.number().optional(),
  gapY: import_zod119.z.number().optional(),
  imageWidth: import_zod119.z.number().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV14Schema = import_zod119.z.discriminatedUnion("type", [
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
var PipsLayoutV15Schema = import_zod120.z.enum(["wrap", "path"]);
var WidgetPipsV15Schema = WidgetPipsV6Schema.extend({
  layout: PipsLayoutV15Schema.optional(),
  curve: import_zod120.z.number().optional(),
  startAngle: import_zod120.z.number().optional(),
  closed: import_zod120.z.boolean().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV15Schema = import_zod120.z.discriminatedUnion("type", [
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
var WidgetV16Schema = import_zod121.z.discriminatedUnion("type", [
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
var WidgetLaneV17Schema = import_zod122.z.object({
  index: import_zod122.z.number().int().nonnegative(),
  weight: import_zod122.z.number(),
  audience: import_zod122.z.string().optional(),
  grow: import_zod122.z.number().positive().optional()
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
var WidgetV17Schema = import_zod122.z.discriminatedUnion("type", [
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
var WidgetSlotV18Schema = import_zod123.z.object({
  kind: import_zod123.z.string(),
  weight: import_zod123.z.number(),
  laneUid: AttributesSetLaneUidSchema.optional(),
  place: import_zod123.z.string().optional(),
  visibility: import_zod123.z.string().optional(),
  audience: import_zod123.z.string().optional()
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
var WidgetV18Schema = import_zod123.z.discriminatedUnion("type", [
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
  icon: import_zod124.z.string().optional()
});
var WidgetV19Schema = import_zod124.z.discriminatedUnion("type", [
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

// src/schemas/bypp.v4.schema.ts
var import_zod128 = require("zod");

// src/models/dialect.v2.schema.ts
var import_zod125 = require("zod");
var DialectFontV2Schema = import_zod125.z.object({
  fontFamily: import_zod125.z.string(),
  fontUrl: import_zod125.z.string().url()
});
var DialectV2Schema = import_zod125.z.object({
  uid: DialectUidSchema,
  name: import_zod125.z.string(),
  font: DialectFontV2Schema,
  order: import_zod125.z.number().optional(),
  spokenByEntitiesUids: import_zod125.z.array(EntityUidSchema).default([])
});

// src/models/entity.v2.schema.ts
var import_zod126 = require("zod");
var EntityBaseV2Schema = import_zod126.z.object({
  uid: EntityUidSchema,
  displayName: import_zod126.z.string().optional(),
  description: import_zod126.z.string().optional(),
  tagsUid: import_zod126.z.array(TagUidSchema).default([]),
  sheetOverrides: import_zod126.z.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV2Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_zod126.z.literal("character")
});
var CreatureEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_zod126.z.literal("creature")
});
var GroupEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_zod126.z.literal("group"),
  ranks: import_zod126.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod126.z.array(EntityUidSchema).default([])
});
var PlaceEntityV2Schema = EntityBaseV2Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod126.z.literal("place") });
var ItemEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_zod126.z.literal("item")
});
var NoteEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_zod126.z.literal("note")
});
var AbilityEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_zod126.z.literal("ability")
});
var StoryEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_zod126.z.literal("story")
});
var EventEntityV2Schema = EntityBaseV2Schema.extend({
  type: import_zod126.z.literal("event")
});
var EntityV2Schema = import_zod126.z.discriminatedUnion("type", [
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
var import_zod127 = require("zod");
var RandomTableRowV2Schema = import_zod127.z.object({
  uid: RandomTableRowUidSchema,
  range: import_zod127.z.number().default(1),
  content: import_zod127.z.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV2Schema = import_zod127.z.object({
  uid: RandomTableUidSchema,
  title: import_zod127.z.string(),
  rows: import_zod127.z.array(RandomTableRowV2Schema).default([])
});

// src/schemas/bypp.v4.schema.ts
var ParentAttributionV4Schema = import_zod128.z.object({
  bundleName: import_zod128.z.string().min(1),
  authorName: import_zod128.z.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: import_zod128.z.string().url().optional()
});
var BeyondPaperV4Schema = import_zod128.z.object({
  // Format metadata
  version: import_zod128.z.literal(4),
  format: import_zod128.z.literal("bypp"),
  // Bundle metadata
  name: import_zod128.z.string(),
  exportedAt: import_zod128.z.string(),
  bundleVersion: import_zod128.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod128.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod128.z.array(import_zod128.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod128.z.array(DialectV2Schema).default([]),
  entities: import_zod128.z.array(EntityV2Schema).default([]),
  pages: import_zod128.z.array(PageV1Schema).default([]),
  chunks: import_zod128.z.array(ChunkV2Schema).default([]),
  datasets: import_zod128.z.array(DatasetV2Schema).default([]),
  variables: import_zod128.z.array(VariableV2Schema).default([]),
  widgets: import_zod128.z.array(WidgetV1Schema).default([]),
  sheets: import_zod128.z.array(SheetV3Schema).default([]),
  dataTables: import_zod128.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod128.z.array(RandomTableV2Schema).default([]),
  tags: import_zod128.z.array(TagV2Schema).default([]),
  tagCategories: import_zod128.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod128.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod128.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_zod128.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_zod128.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v41.schema.ts
var BeyondPaperV41Schema = import_zod129.z.object({
  // Format metadata
  version: import_zod129.z.literal(41),
  format: import_zod129.z.literal("bypp"),
  // Bundle metadata
  name: import_zod129.z.string(),
  exportedAt: import_zod129.z.string(),
  bundleVersion: import_zod129.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod129.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod129.z.array(import_zod129.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod129.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod129.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod129.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod129.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod129.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod129.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod129.z.array(EntitySpawnV3Schema).default([]),
  pages: import_zod129.z.array(PageV1Schema).default([]),
  chunks: import_zod129.z.array(ChunkV12Schema).default([]),
  datasets: import_zod129.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_zod129.z.array(AttributesSetV40Schema).default([]),
  variables: import_zod129.z.array(VariableV17Schema).default([]),
  widgets: import_zod129.z.array(WidgetV19Schema).default([]),
  sheets: import_zod129.z.array(SheetV9Schema).default([]),
  dataTables: import_zod129.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod129.z.array(RandomTableV7Schema).default([]),
  tags: import_zod129.z.array(TagV3Schema).default([]),
  tagCategories: import_zod129.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod129.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod129.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod129.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod129.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v1.schema.ts
var import_zod130 = require("zod");
var BeyondPaperV1Schema = import_zod130.z.object({
  // Format metadata
  version: import_zod130.z.literal(1),
  format: import_zod130.z.literal("bypp"),
  // Bundle metadata
  name: import_zod130.z.string(),
  exportedAt: import_zod130.z.string(),
  bundleVersion: import_zod130.z.string(),
  // Content
  dialects: import_zod130.z.array(DialectV1Schema),
  entities: import_zod130.z.array(EntityV1Schema),
  pages: import_zod130.z.array(PageV1Schema),
  chunks: import_zod130.z.array(ChunkV1Schema),
  datasets: import_zod130.z.array(DatasetV1Schema),
  variables: import_zod130.z.array(VariableV1Schema),
  widgets: import_zod130.z.array(WidgetV1Schema),
  randomTables: import_zod130.z.array(RandomTableV1Schema),
  tags: import_zod130.z.array(TagV1Schema),
  tagCategories: import_zod130.z.array(TagCategoryV1Schema),
  scenes: import_zod130.z.array(SceneV1Schema),
  sceneMaps: import_zod130.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_zod130.z.array(SceneBackgroundV1Schema),
  assets: import_zod130.z.array(AssetV1Schema)
});

// src/schemas/bypp.v2.schema.ts
var import_zod131 = require("zod");
var BeyondPaperV2Schema = import_zod131.z.object({
  // Format metadata
  version: import_zod131.z.literal(2),
  format: import_zod131.z.literal("bypp"),
  // Bundle metadata
  name: import_zod131.z.string(),
  exportedAt: import_zod131.z.string(),
  bundleVersion: import_zod131.z.string(),
  // Content
  dialects: import_zod131.z.array(DialectV1Schema),
  entities: import_zod131.z.array(EntityV1Schema),
  pages: import_zod131.z.array(PageV1Schema),
  chunks: import_zod131.z.array(ChunkV1Schema),
  datasets: import_zod131.z.array(DatasetV1Schema),
  variables: import_zod131.z.array(VariableV2Schema),
  widgets: import_zod131.z.array(WidgetV1Schema),
  sheets: import_zod131.z.array(SheetV2Schema),
  dataTables: import_zod131.z.array(DataTableV2Schema),
  randomTables: import_zod131.z.array(RandomTableV1Schema),
  tags: import_zod131.z.array(TagV1Schema),
  tagCategories: import_zod131.z.array(TagCategoryV1Schema),
  scenes: import_zod131.z.array(SceneV1Schema),
  sceneMaps: import_zod131.z.array(SceneMapV1Schema),
  sceneBackgrounds: import_zod131.z.array(SceneBackgroundV1Schema),
  assets: import_zod131.z.array(AssetV1Schema)
});

// src/schemas/bypp.v5.schema.ts
var import_zod132 = require("zod");
var BeyondPaperV5Schema = import_zod132.z.object({
  // Format metadata
  version: import_zod132.z.literal(5),
  format: import_zod132.z.literal("bypp"),
  // Bundle metadata
  name: import_zod132.z.string(),
  exportedAt: import_zod132.z.string(),
  bundleVersion: import_zod132.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod132.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod132.z.array(import_zod132.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod132.z.array(DialectV2Schema).default([]),
  entities: import_zod132.z.array(EntityV2Schema).default([]),
  pages: import_zod132.z.array(PageV1Schema).default([]),
  chunks: import_zod132.z.array(ChunkV2Schema).default([]),
  datasets: import_zod132.z.array(DatasetV2Schema).default([]),
  variables: import_zod132.z.array(VariableV5Schema).default([]),
  widgets: import_zod132.z.array(WidgetV5Schema).default([]),
  sheets: import_zod132.z.array(SheetV3Schema).default([]),
  dataTables: import_zod132.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod132.z.array(RandomTableV2Schema).default([]),
  tags: import_zod132.z.array(TagV2Schema).default([]),
  tagCategories: import_zod132.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod132.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod132.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_zod132.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_zod132.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v6.schema.ts
var import_zod133 = require("zod");
var BeyondPaperV6Schema = import_zod133.z.object({
  // Format metadata
  version: import_zod133.z.literal(6),
  format: import_zod133.z.literal("bypp"),
  // Bundle metadata
  name: import_zod133.z.string(),
  exportedAt: import_zod133.z.string(),
  bundleVersion: import_zod133.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod133.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod133.z.array(import_zod133.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod133.z.array(DialectV2Schema).default([]),
  entities: import_zod133.z.array(EntityV2Schema).default([]),
  pages: import_zod133.z.array(PageV1Schema).default([]),
  chunks: import_zod133.z.array(ChunkV2Schema).default([]),
  datasets: import_zod133.z.array(DatasetV2Schema).default([]),
  variables: import_zod133.z.array(VariableV6Schema).default([]),
  widgets: import_zod133.z.array(WidgetV5Schema).default([]),
  sheets: import_zod133.z.array(SheetV3Schema).default([]),
  dataTables: import_zod133.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod133.z.array(RandomTableV2Schema).default([]),
  tags: import_zod133.z.array(TagV2Schema).default([]),
  tagCategories: import_zod133.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod133.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod133.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_zod133.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_zod133.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v7.schema.ts
var import_zod134 = require("zod");
var BeyondPaperV7Schema = import_zod134.z.object({
  // Format metadata
  version: import_zod134.z.literal(7),
  format: import_zod134.z.literal("bypp"),
  // Bundle metadata
  name: import_zod134.z.string(),
  exportedAt: import_zod134.z.string(),
  bundleVersion: import_zod134.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod134.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod134.z.array(import_zod134.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod134.z.array(DialectV2Schema).default([]),
  entities: import_zod134.z.array(EntityV2Schema).default([]),
  pages: import_zod134.z.array(PageV1Schema).default([]),
  chunks: import_zod134.z.array(ChunkV2Schema).default([]),
  datasets: import_zod134.z.array(DatasetV2Schema).default([]),
  variables: import_zod134.z.array(VariableV6Schema).default([]),
  widgets: import_zod134.z.array(WidgetV5Schema).default([]),
  sheets: import_zod134.z.array(SheetV3Schema).default([]),
  dataTables: import_zod134.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod134.z.array(RandomTableV7Schema).default([]),
  tags: import_zod134.z.array(TagV2Schema).default([]),
  tagCategories: import_zod134.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod134.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod134.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_zod134.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_zod134.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v8.schema.ts
var import_zod135 = require("zod");
var BeyondPaperV8Schema = import_zod135.z.object({
  // Format metadata
  version: import_zod135.z.literal(8),
  format: import_zod135.z.literal("bypp"),
  // Bundle metadata
  name: import_zod135.z.string(),
  exportedAt: import_zod135.z.string(),
  bundleVersion: import_zod135.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod135.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod135.z.array(import_zod135.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod135.z.array(DialectV2Schema).default([]),
  entities: import_zod135.z.array(EntityV2Schema).default([]),
  pages: import_zod135.z.array(PageV1Schema).default([]),
  chunks: import_zod135.z.array(ChunkV2Schema).default([]),
  datasets: import_zod135.z.array(DatasetV2Schema).default([]),
  variables: import_zod135.z.array(VariableV6Schema).default([]),
  widgets: import_zod135.z.array(WidgetV6Schema).default([]),
  sheets: import_zod135.z.array(SheetV4Schema).default([]),
  dataTables: import_zod135.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod135.z.array(RandomTableV7Schema).default([]),
  tags: import_zod135.z.array(TagV2Schema).default([]),
  tagCategories: import_zod135.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod135.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod135.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_zod135.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_zod135.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v9.schema.ts
var import_zod136 = require("zod");
var BeyondPaperV9Schema = import_zod136.z.object({
  // Format metadata
  version: import_zod136.z.literal(9),
  format: import_zod136.z.literal("bypp"),
  // Bundle metadata
  name: import_zod136.z.string(),
  exportedAt: import_zod136.z.string(),
  bundleVersion: import_zod136.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod136.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod136.z.array(import_zod136.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod136.z.array(DialectV2Schema).default([]),
  entities: import_zod136.z.array(EntityV2Schema).default([]),
  pages: import_zod136.z.array(PageV1Schema).default([]),
  chunks: import_zod136.z.array(ChunkV2Schema).default([]),
  datasets: import_zod136.z.array(DatasetV2Schema).default([]),
  variables: import_zod136.z.array(VariableV7Schema).default([]),
  widgets: import_zod136.z.array(WidgetV7Schema).default([]),
  sheets: import_zod136.z.array(SheetV5Schema).default([]),
  dataTables: import_zod136.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod136.z.array(RandomTableV7Schema).default([]),
  tags: import_zod136.z.array(TagV2Schema).default([]),
  tagCategories: import_zod136.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod136.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod136.z.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: import_zod136.z.array(SceneBackgroundV2Schema).default([]),
  assets: import_zod136.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v10.schema.ts
var import_zod137 = require("zod");
var BeyondPaperV10Schema = import_zod137.z.object({
  // Format metadata
  version: import_zod137.z.literal(10),
  format: import_zod137.z.literal("bypp"),
  // Bundle metadata
  name: import_zod137.z.string(),
  exportedAt: import_zod137.z.string(),
  bundleVersion: import_zod137.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod137.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod137.z.array(import_zod137.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod137.z.array(DialectV2Schema).default([]),
  entities: import_zod137.z.array(EntityV3Schema).default([]),
  pages: import_zod137.z.array(PageV1Schema).default([]),
  chunks: import_zod137.z.array(ChunkV2Schema).default([]),
  datasets: import_zod137.z.array(DatasetV2Schema).default([]),
  variables: import_zod137.z.array(VariableV7Schema).default([]),
  widgets: import_zod137.z.array(WidgetV7Schema).default([]),
  sheets: import_zod137.z.array(SheetV6Schema).default([]),
  dataTables: import_zod137.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod137.z.array(RandomTableV7Schema).default([]),
  tags: import_zod137.z.array(TagV2Schema).default([]),
  tagCategories: import_zod137.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod137.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod137.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_zod137.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_zod137.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v11.schema.ts
var import_zod138 = require("zod");
var BeyondPaperV11Schema = import_zod138.z.object({
  // Format metadata
  version: import_zod138.z.literal(11),
  format: import_zod138.z.literal("bypp"),
  // Bundle metadata
  name: import_zod138.z.string(),
  exportedAt: import_zod138.z.string(),
  bundleVersion: import_zod138.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod138.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod138.z.array(import_zod138.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod138.z.array(DialectV2Schema).default([]),
  entities: import_zod138.z.array(EntityV3Schema).default([]),
  pages: import_zod138.z.array(PageV1Schema).default([]),
  chunks: import_zod138.z.array(ChunkV11Schema).default([]),
  datasets: import_zod138.z.array(DatasetV2Schema).default([]),
  variables: import_zod138.z.array(VariableV7Schema).default([]),
  widgets: import_zod138.z.array(WidgetV7Schema).default([]),
  sheets: import_zod138.z.array(SheetV6Schema).default([]),
  dataTables: import_zod138.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod138.z.array(RandomTableV7Schema).default([]),
  tags: import_zod138.z.array(TagV2Schema).default([]),
  tagCategories: import_zod138.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod138.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod138.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_zod138.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_zod138.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v12.schema.ts
var import_zod139 = require("zod");
var BeyondPaperV12Schema = import_zod139.z.object({
  // Format metadata
  version: import_zod139.z.literal(12),
  format: import_zod139.z.literal("bypp"),
  // Bundle metadata
  name: import_zod139.z.string(),
  exportedAt: import_zod139.z.string(),
  bundleVersion: import_zod139.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod139.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod139.z.array(import_zod139.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod139.z.array(DialectV2Schema).default([]),
  entities: import_zod139.z.array(EntityV3Schema).default([]),
  pages: import_zod139.z.array(PageV1Schema).default([]),
  chunks: import_zod139.z.array(ChunkV11Schema).default([]),
  datasets: import_zod139.z.array(DatasetV2Schema).default([]),
  variables: import_zod139.z.array(VariableV7Schema).default([]),
  widgets: import_zod139.z.array(WidgetV8Schema).default([]),
  sheets: import_zod139.z.array(SheetV6Schema).default([]),
  dataTables: import_zod139.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod139.z.array(RandomTableV7Schema).default([]),
  tags: import_zod139.z.array(TagV2Schema).default([]),
  tagCategories: import_zod139.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod139.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod139.z.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: import_zod139.z.array(SceneBackgroundV3Schema).default([]),
  assets: import_zod139.z.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v13.schema.ts
var import_zod140 = require("zod");
var BeyondPaperV13Schema = import_zod140.z.object({
  // Format metadata
  version: import_zod140.z.literal(13),
  format: import_zod140.z.literal("bypp"),
  // Bundle metadata
  name: import_zod140.z.string(),
  exportedAt: import_zod140.z.string(),
  bundleVersion: import_zod140.z.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod140.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod140.z.array(import_zod140.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod140.z.array(DialectV2Schema).default([]),
  entities: import_zod140.z.array(EntityV4Schema).default([]),
  pages: import_zod140.z.array(PageV1Schema).default([]),
  chunks: import_zod140.z.array(ChunkV11Schema).default([]),
  datasets: import_zod140.z.array(DatasetV2Schema).default([]),
  variables: import_zod140.z.array(VariableV7Schema).default([]),
  widgets: import_zod140.z.array(WidgetV9Schema).default([]),
  sheets: import_zod140.z.array(SheetV7Schema).default([]),
  dataTables: import_zod140.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod140.z.array(RandomTableV7Schema).default([]),
  tags: import_zod140.z.array(TagV2Schema).default([]),
  tagCategories: import_zod140.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod140.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod140.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod140.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod140.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v14.schema.ts
var import_zod141 = require("zod");

// src/models/bundle-image.v14.schema.ts
var BundleImageV14Schema = WithImagesUrlsV3Schema.merge(WithCreditV1Schema);

// src/schemas/bypp.v14.schema.ts
var BeyondPaperV14Schema = import_zod141.z.object({
  // Format metadata
  version: import_zod141.z.literal(14),
  format: import_zod141.z.literal("bypp"),
  // Bundle metadata
  name: import_zod141.z.string(),
  exportedAt: import_zod141.z.string(),
  bundleVersion: import_zod141.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod141.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod141.z.array(import_zod141.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod141.z.array(DialectV2Schema).default([]),
  entities: import_zod141.z.array(EntityV4Schema).default([]),
  pages: import_zod141.z.array(PageV1Schema).default([]),
  chunks: import_zod141.z.array(ChunkV11Schema).default([]),
  datasets: import_zod141.z.array(DatasetV2Schema).default([]),
  variables: import_zod141.z.array(VariableV7Schema).default([]),
  widgets: import_zod141.z.array(WidgetV9Schema).default([]),
  sheets: import_zod141.z.array(SheetV7Schema).default([]),
  dataTables: import_zod141.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod141.z.array(RandomTableV7Schema).default([]),
  tags: import_zod141.z.array(TagV2Schema).default([]),
  tagCategories: import_zod141.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod141.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod141.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod141.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod141.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v15.schema.ts
var import_zod142 = require("zod");
var BeyondPaperV15Schema = import_zod142.z.object({
  // Format metadata
  version: import_zod142.z.literal(15),
  format: import_zod142.z.literal("bypp"),
  // Bundle metadata
  name: import_zod142.z.string(),
  exportedAt: import_zod142.z.string(),
  bundleVersion: import_zod142.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod142.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod142.z.array(import_zod142.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod142.z.array(DialectV3Schema).default([]),
  entities: import_zod142.z.array(EntityV4Schema).default([]),
  pages: import_zod142.z.array(PageV1Schema).default([]),
  chunks: import_zod142.z.array(ChunkV11Schema).default([]),
  datasets: import_zod142.z.array(DatasetV2Schema).default([]),
  variables: import_zod142.z.array(VariableV7Schema).default([]),
  widgets: import_zod142.z.array(WidgetV9Schema).default([]),
  sheets: import_zod142.z.array(SheetV7Schema).default([]),
  dataTables: import_zod142.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod142.z.array(RandomTableV7Schema).default([]),
  tags: import_zod142.z.array(TagV2Schema).default([]),
  tagCategories: import_zod142.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod142.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod142.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod142.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod142.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v16.schema.ts
var import_zod143 = require("zod");
var BeyondPaperV16Schema = import_zod143.z.object({
  // Format metadata
  version: import_zod143.z.literal(16),
  format: import_zod143.z.literal("bypp"),
  // Bundle metadata
  name: import_zod143.z.string(),
  exportedAt: import_zod143.z.string(),
  bundleVersion: import_zod143.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod143.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod143.z.array(import_zod143.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod143.z.array(DialectV3Schema).default([]),
  entities: import_zod143.z.array(EntityV4Schema).default([]),
  pages: import_zod143.z.array(PageV1Schema).default([]),
  chunks: import_zod143.z.array(ChunkV11Schema).default([]),
  datasets: import_zod143.z.array(DatasetV2Schema).default([]),
  variables: import_zod143.z.array(VariableV8Schema).default([]),
  widgets: import_zod143.z.array(WidgetV9Schema).default([]),
  sheets: import_zod143.z.array(SheetV7Schema).default([]),
  dataTables: import_zod143.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod143.z.array(RandomTableV7Schema).default([]),
  tags: import_zod143.z.array(TagV2Schema).default([]),
  tagCategories: import_zod143.z.array(TagCategoryV1Schema).default([]),
  scenes: import_zod143.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod143.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod143.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod143.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v17.schema.ts
var import_zod144 = require("zod");
var BeyondPaperV17Schema = import_zod144.z.object({
  // Format metadata
  version: import_zod144.z.literal(17),
  format: import_zod144.z.literal("bypp"),
  // Bundle metadata
  name: import_zod144.z.string(),
  exportedAt: import_zod144.z.string(),
  bundleVersion: import_zod144.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod144.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod144.z.array(import_zod144.z.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod144.z.array(DialectV3Schema).default([]),
  entities: import_zod144.z.array(EntityV4Schema).default([]),
  pages: import_zod144.z.array(PageV1Schema).default([]),
  chunks: import_zod144.z.array(ChunkV11Schema).default([]),
  datasets: import_zod144.z.array(DatasetV2Schema).default([]),
  variables: import_zod144.z.array(VariableV8Schema).default([]),
  widgets: import_zod144.z.array(WidgetV9Schema).default([]),
  sheets: import_zod144.z.array(SheetV7Schema).default([]),
  dataTables: import_zod144.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod144.z.array(RandomTableV7Schema).default([]),
  tags: import_zod144.z.array(TagV3Schema).default([]),
  tagCategories: import_zod144.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod144.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod144.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod144.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod144.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v18.schema.ts
var import_zod145 = require("zod");
var BeyondPaperV18Schema = import_zod145.z.object({
  // Format metadata
  version: import_zod145.z.literal(18),
  format: import_zod145.z.literal("bypp"),
  // Bundle metadata
  name: import_zod145.z.string(),
  exportedAt: import_zod145.z.string(),
  bundleVersion: import_zod145.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod145.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod145.z.array(import_zod145.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod145.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod145.z.array(DialectV3Schema).default([]),
  entities: import_zod145.z.array(EntityV4Schema).default([]),
  pages: import_zod145.z.array(PageV1Schema).default([]),
  chunks: import_zod145.z.array(ChunkV11Schema).default([]),
  datasets: import_zod145.z.array(DatasetV2Schema).default([]),
  variables: import_zod145.z.array(VariableV8Schema).default([]),
  widgets: import_zod145.z.array(WidgetV9Schema).default([]),
  sheets: import_zod145.z.array(SheetV7Schema).default([]),
  dataTables: import_zod145.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod145.z.array(RandomTableV7Schema).default([]),
  tags: import_zod145.z.array(TagV3Schema).default([]),
  tagCategories: import_zod145.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod145.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod145.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod145.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod145.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v19.schema.ts
var import_zod147 = require("zod");

// src/models/widget.v10.schema.ts
var import_zod146 = require("zod");
var WidgetEntityGridV10Schema = WidgetBaseV1Schema.extend({
  type: import_zod146.z.literal("entityGrid"),
  gapX: import_zod146.z.number().optional(),
  gapY: import_zod146.z.number().optional(),
  listOptionStyle: import_zod146.z.string().optional(),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional(),
  imageWidth: import_zod146.z.number().optional(),
  imageHeight: import_zod146.z.number().optional()
}).merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV10Schema = import_zod146.z.discriminatedUnion("type", [
  ...WidgetV9Schema.options,
  WidgetEntityGridV10Schema
]);

// src/schemas/bypp.v19.schema.ts
var BeyondPaperV19Schema = import_zod147.z.object({
  // Format metadata
  version: import_zod147.z.literal(19),
  format: import_zod147.z.literal("bypp"),
  // Bundle metadata
  name: import_zod147.z.string(),
  exportedAt: import_zod147.z.string(),
  bundleVersion: import_zod147.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod147.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod147.z.array(import_zod147.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod147.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod147.z.array(DialectV3Schema).default([]),
  entities: import_zod147.z.array(EntityV4Schema).default([]),
  pages: import_zod147.z.array(PageV1Schema).default([]),
  chunks: import_zod147.z.array(ChunkV11Schema).default([]),
  datasets: import_zod147.z.array(DatasetV2Schema).default([]),
  variables: import_zod147.z.array(VariableV9Schema).default([]),
  widgets: import_zod147.z.array(WidgetV10Schema).default([]),
  sheets: import_zod147.z.array(SheetV7Schema).default([]),
  dataTables: import_zod147.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod147.z.array(RandomTableV7Schema).default([]),
  tags: import_zod147.z.array(TagV3Schema).default([]),
  tagCategories: import_zod147.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod147.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod147.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod147.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod147.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v20.schema.ts
var import_zod150 = require("zod");

// src/models/entity.v5.schema.ts
var import_zod149 = require("zod");

// src/models/entity-action.v1.schema.ts
var import_zod148 = require("zod");
var EntityActionV1Schema = import_zod148.z.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: import_zod148.z.number().nullable().optional(),
  type: import_zod148.z.literal("roll"),
  diceFormula: import_zod148.z.string().optional()
});

// src/models/entity.v5.schema.ts
var EntityBaseV5Schema = EntityBaseV4Schema.extend({
  actions: import_zod149.z.array(EntityActionV1Schema).default([])
});
var CharacterEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_zod149.z.literal("character")
});
var CreatureEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_zod149.z.literal("creature")
});
var GroupEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_zod149.z.literal("group"),
  ranks: import_zod149.z.array(GroupRankV1Schema).default([]),
  charactersUids: import_zod149.z.array(EntityUidSchema).default([])
});
var PlaceEntityV5Schema = EntityBaseV5Schema.merge(
  WithScenesV2Schema
).extend({ type: import_zod149.z.literal("place") });
var ItemEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_zod149.z.literal("item")
});
var NoteEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_zod149.z.literal("note")
});
var AbilityEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_zod149.z.literal("ability")
});
var StoryEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_zod149.z.literal("story")
});
var EventEntityV5Schema = EntityBaseV5Schema.extend({
  type: import_zod149.z.literal("event")
});
var EntityV5Schema = import_zod149.z.discriminatedUnion("type", [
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
var BeyondPaperV20Schema = import_zod150.z.object({
  // Format metadata
  version: import_zod150.z.literal(20),
  format: import_zod150.z.literal("bypp"),
  // Bundle metadata
  name: import_zod150.z.string(),
  exportedAt: import_zod150.z.string(),
  bundleVersion: import_zod150.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod150.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod150.z.array(import_zod150.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod150.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod150.z.array(DialectV3Schema).default([]),
  entities: import_zod150.z.array(EntityV5Schema).default([]),
  pages: import_zod150.z.array(PageV1Schema).default([]),
  chunks: import_zod150.z.array(ChunkV11Schema).default([]),
  datasets: import_zod150.z.array(DatasetV2Schema).default([]),
  variables: import_zod150.z.array(VariableV9Schema).default([]),
  widgets: import_zod150.z.array(WidgetV10Schema).default([]),
  sheets: import_zod150.z.array(SheetV7Schema).default([]),
  dataTables: import_zod150.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod150.z.array(RandomTableV7Schema).default([]),
  tags: import_zod150.z.array(TagV3Schema).default([]),
  tagCategories: import_zod150.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod150.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod150.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod150.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod150.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v21.schema.ts
var import_zod151 = require("zod");
var BeyondPaperV21Schema = import_zod151.z.object({
  // Format metadata
  version: import_zod151.z.literal(21),
  format: import_zod151.z.literal("bypp"),
  // Bundle metadata
  name: import_zod151.z.string(),
  exportedAt: import_zod151.z.string(),
  bundleVersion: import_zod151.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod151.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod151.z.array(import_zod151.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod151.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod151.z.array(DialectV3Schema).default([]),
  entities: import_zod151.z.array(EntityV5Schema).default([]),
  pages: import_zod151.z.array(PageV1Schema).default([]),
  chunks: import_zod151.z.array(ChunkV12Schema).default([]),
  datasets: import_zod151.z.array(DatasetV2Schema).default([]),
  variables: import_zod151.z.array(VariableV9Schema).default([]),
  widgets: import_zod151.z.array(WidgetV10Schema).default([]),
  sheets: import_zod151.z.array(SheetV7Schema).default([]),
  dataTables: import_zod151.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod151.z.array(RandomTableV7Schema).default([]),
  tags: import_zod151.z.array(TagV3Schema).default([]),
  tagCategories: import_zod151.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod151.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod151.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod151.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod151.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v22.schema.ts
var import_zod153 = require("zod");

// src/models/widget.v11.schema.ts
var import_zod152 = require("zod");
var WidgetV11Schema = import_zod152.z.discriminatedUnion("type", [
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
var BeyondPaperV22Schema = import_zod153.z.object({
  // Format metadata
  version: import_zod153.z.literal(22),
  format: import_zod153.z.literal("bypp"),
  // Bundle metadata
  name: import_zod153.z.string(),
  exportedAt: import_zod153.z.string(),
  bundleVersion: import_zod153.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod153.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod153.z.array(import_zod153.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod153.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod153.z.array(DialectV3Schema).default([]),
  entities: import_zod153.z.array(EntityV5Schema).default([]),
  pages: import_zod153.z.array(PageV1Schema).default([]),
  chunks: import_zod153.z.array(ChunkV12Schema).default([]),
  datasets: import_zod153.z.array(DatasetV2Schema).default([]),
  variables: import_zod153.z.array(VariableV9Schema).default([]),
  widgets: import_zod153.z.array(WidgetV11Schema).default([]),
  sheets: import_zod153.z.array(SheetV7Schema).default([]),
  dataTables: import_zod153.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod153.z.array(RandomTableV7Schema).default([]),
  tags: import_zod153.z.array(TagV3Schema).default([]),
  tagCategories: import_zod153.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod153.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod153.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod153.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod153.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v23.schema.ts
var import_zod155 = require("zod");

// src/models/widget.v12.schema.ts
var import_zod154 = require("zod");
var WidgetV12Schema = import_zod154.z.discriminatedUnion("type", [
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
var BeyondPaperV23Schema = import_zod155.z.object({
  // Format metadata
  version: import_zod155.z.literal(23),
  format: import_zod155.z.literal("bypp"),
  // Bundle metadata
  name: import_zod155.z.string(),
  exportedAt: import_zod155.z.string(),
  bundleVersion: import_zod155.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod155.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod155.z.array(import_zod155.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod155.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod155.z.array(DialectV3Schema).default([]),
  entities: import_zod155.z.array(EntityV5Schema).default([]),
  pages: import_zod155.z.array(PageV1Schema).default([]),
  chunks: import_zod155.z.array(ChunkV12Schema).default([]),
  datasets: import_zod155.z.array(DatasetV2Schema).default([]),
  variables: import_zod155.z.array(VariableV9Schema).default([]),
  widgets: import_zod155.z.array(WidgetV12Schema).default([]),
  sheets: import_zod155.z.array(SheetV7Schema).default([]),
  dataTables: import_zod155.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod155.z.array(RandomTableV7Schema).default([]),
  tags: import_zod155.z.array(TagV3Schema).default([]),
  tagCategories: import_zod155.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod155.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod155.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod155.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod155.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v24.schema.ts
var import_zod157 = require("zod");

// src/models/widget.v13.schema.ts
var import_zod156 = require("zod");
var WidgetV13Schema = import_zod156.z.discriminatedUnion("type", [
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
var BeyondPaperV24Schema = import_zod157.z.object({
  // Format metadata
  version: import_zod157.z.literal(24),
  format: import_zod157.z.literal("bypp"),
  // Bundle metadata
  name: import_zod157.z.string(),
  exportedAt: import_zod157.z.string(),
  bundleVersion: import_zod157.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod157.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod157.z.array(import_zod157.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod157.z.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod157.z.array(DialectV3Schema).default([]),
  entities: import_zod157.z.array(EntityV5Schema).default([]),
  pages: import_zod157.z.array(PageV1Schema).default([]),
  chunks: import_zod157.z.array(ChunkV12Schema).default([]),
  datasets: import_zod157.z.array(DatasetV2Schema).default([]),
  variables: import_zod157.z.array(VariableV9Schema).default([]),
  widgets: import_zod157.z.array(WidgetV13Schema).default([]),
  sheets: import_zod157.z.array(SheetV7Schema).default([]),
  dataTables: import_zod157.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod157.z.array(RandomTableV7Schema).default([]),
  tags: import_zod157.z.array(TagV3Schema).default([]),
  tagCategories: import_zod157.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod157.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod157.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod157.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod157.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v25.schema.ts
var import_zod158 = require("zod");
var BeyondPaperV25Schema = import_zod158.z.object({
  // Format metadata
  version: import_zod158.z.literal(25),
  format: import_zod158.z.literal("bypp"),
  // Bundle metadata
  name: import_zod158.z.string(),
  exportedAt: import_zod158.z.string(),
  bundleVersion: import_zod158.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod158.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod158.z.array(import_zod158.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod158.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25: a document that says nothing here is
  // painted by whatever surrounds it, which is what they all were.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod158.z.array(DialectV3Schema).default([]),
  entities: import_zod158.z.array(EntityV5Schema).default([]),
  pages: import_zod158.z.array(PageV1Schema).default([]),
  chunks: import_zod158.z.array(ChunkV12Schema).default([]),
  datasets: import_zod158.z.array(DatasetV2Schema).default([]),
  variables: import_zod158.z.array(VariableV9Schema).default([]),
  widgets: import_zod158.z.array(WidgetV13Schema).default([]),
  sheets: import_zod158.z.array(SheetV7Schema).default([]),
  dataTables: import_zod158.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod158.z.array(RandomTableV7Schema).default([]),
  tags: import_zod158.z.array(TagV3Schema).default([]),
  tagCategories: import_zod158.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod158.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod158.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod158.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod158.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v26.schema.ts
var import_zod159 = require("zod");
var BeyondPaperV26Schema = import_zod159.z.object({
  // Format metadata
  version: import_zod159.z.literal(26),
  format: import_zod159.z.literal("bypp"),
  // Bundle metadata
  name: import_zod159.z.string(),
  exportedAt: import_zod159.z.string(),
  bundleVersion: import_zod159.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod159.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod159.z.array(import_zod159.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod159.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod159.z.array(DialectV3Schema).default([]),
  entities: import_zod159.z.array(EntityV6Schema).default([]),
  pages: import_zod159.z.array(PageV1Schema).default([]),
  chunks: import_zod159.z.array(ChunkV12Schema).default([]),
  datasets: import_zod159.z.array(DatasetV2Schema).default([]),
  variables: import_zod159.z.array(VariableV10Schema).default([]),
  widgets: import_zod159.z.array(WidgetV13Schema).default([]),
  sheets: import_zod159.z.array(SheetV7Schema).default([]),
  dataTables: import_zod159.z.array(DataTableV3Schema).default([]),
  randomTables: import_zod159.z.array(RandomTableV7Schema).default([]),
  tags: import_zod159.z.array(TagV3Schema).default([]),
  tagCategories: import_zod159.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod159.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod159.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod159.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod159.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v27.schema.ts
var import_zod160 = require("zod");
var BeyondPaperV27Schema = import_zod160.z.object({
  // Format metadata
  version: import_zod160.z.literal(27),
  format: import_zod160.z.literal("bypp"),
  // Bundle metadata
  name: import_zod160.z.string(),
  exportedAt: import_zod160.z.string(),
  bundleVersion: import_zod160.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod160.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod160.z.array(import_zod160.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod160.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod160.z.array(DialectV3Schema).default([]),
  entities: import_zod160.z.array(EntityV6Schema).default([]),
  pages: import_zod160.z.array(PageV1Schema).default([]),
  chunks: import_zod160.z.array(ChunkV12Schema).default([]),
  datasets: import_zod160.z.array(DatasetV2Schema).default([]),
  variables: import_zod160.z.array(VariableV11Schema).default([]),
  widgets: import_zod160.z.array(WidgetV13Schema).default([]),
  sheets: import_zod160.z.array(SheetV7Schema).default([]),
  dataTables: import_zod160.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod160.z.array(RandomTableV7Schema).default([]),
  tags: import_zod160.z.array(TagV3Schema).default([]),
  tagCategories: import_zod160.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod160.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod160.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod160.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod160.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v28.schema.ts
var import_zod162 = require("zod");

// src/models/entity-spawn.v1.schema.ts
var import_zod161 = require("zod");
var EntitySpawnV1Schema = import_zod161.z.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  ownerUid: EntityUidSchema.optional(),
  label: import_zod161.z.string().optional()
}).merge(WithDataV1Schema);

// src/schemas/bypp.v28.schema.ts
var BeyondPaperV28Schema = import_zod162.z.object({
  // Format metadata
  version: import_zod162.z.literal(28),
  format: import_zod162.z.literal("bypp"),
  // Bundle metadata
  name: import_zod162.z.string(),
  exportedAt: import_zod162.z.string(),
  bundleVersion: import_zod162.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod162.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod162.z.array(import_zod162.z.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod162.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod162.z.array(DialectV3Schema).default([]),
  entities: import_zod162.z.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod162.z.array(EntitySpawnV1Schema).default([]),
  pages: import_zod162.z.array(PageV1Schema).default([]),
  chunks: import_zod162.z.array(ChunkV12Schema).default([]),
  datasets: import_zod162.z.array(DatasetV2Schema).default([]),
  variables: import_zod162.z.array(VariableV12Schema).default([]),
  widgets: import_zod162.z.array(WidgetV13Schema).default([]),
  sheets: import_zod162.z.array(SheetV7Schema).default([]),
  dataTables: import_zod162.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod162.z.array(RandomTableV7Schema).default([]),
  tags: import_zod162.z.array(TagV3Schema).default([]),
  tagCategories: import_zod162.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod162.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod162.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod162.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod162.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v29.schema.ts
var import_zod163 = require("zod");
var BeyondPaperV29Schema = import_zod163.z.object({
  // Format metadata
  version: import_zod163.z.literal(29),
  format: import_zod163.z.literal("bypp"),
  // Bundle metadata
  name: import_zod163.z.string(),
  exportedAt: import_zod163.z.string(),
  bundleVersion: import_zod163.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod163.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod163.z.array(import_zod163.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod163.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod163.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod163.z.array(DialectV3Schema).default([]),
  entities: import_zod163.z.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod163.z.array(EntitySpawnV1Schema).default([]),
  pages: import_zod163.z.array(PageV1Schema).default([]),
  chunks: import_zod163.z.array(ChunkV12Schema).default([]),
  datasets: import_zod163.z.array(DatasetV2Schema).default([]),
  variables: import_zod163.z.array(VariableV12Schema).default([]),
  widgets: import_zod163.z.array(WidgetV13Schema).default([]),
  sheets: import_zod163.z.array(SheetV7Schema).default([]),
  dataTables: import_zod163.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod163.z.array(RandomTableV7Schema).default([]),
  tags: import_zod163.z.array(TagV3Schema).default([]),
  tagCategories: import_zod163.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod163.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod163.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod163.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod163.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v30.schema.ts
var import_zod164 = require("zod");
var BeyondPaperV30Schema = import_zod164.z.object({
  // Format metadata
  version: import_zod164.z.literal(30),
  format: import_zod164.z.literal("bypp"),
  // Bundle metadata
  name: import_zod164.z.string(),
  exportedAt: import_zod164.z.string(),
  bundleVersion: import_zod164.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod164.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod164.z.array(import_zod164.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod164.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod164.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod164.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod164.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod164.z.array(EntityV7Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod164.z.array(EntitySpawnV1Schema).default([]),
  pages: import_zod164.z.array(PageV1Schema).default([]),
  chunks: import_zod164.z.array(ChunkV12Schema).default([]),
  datasets: import_zod164.z.array(DatasetV3Schema).default([]),
  variables: import_zod164.z.array(VariableV12Schema).default([]),
  widgets: import_zod164.z.array(WidgetV13Schema).default([]),
  sheets: import_zod164.z.array(SheetV7Schema).default([]),
  dataTables: import_zod164.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod164.z.array(RandomTableV7Schema).default([]),
  tags: import_zod164.z.array(TagV3Schema).default([]),
  tagCategories: import_zod164.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod164.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod164.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod164.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod164.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v31.schema.ts
var import_zod165 = require("zod");
var BeyondPaperV31Schema = import_zod165.z.object({
  // Format metadata
  version: import_zod165.z.literal(31),
  format: import_zod165.z.literal("bypp"),
  // Bundle metadata
  name: import_zod165.z.string(),
  exportedAt: import_zod165.z.string(),
  bundleVersion: import_zod165.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod165.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod165.z.array(import_zod165.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod165.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod165.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod165.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod165.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod165.z.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod165.z.array(EntitySpawnV2Schema).default([]),
  pages: import_zod165.z.array(PageV1Schema).default([]),
  chunks: import_zod165.z.array(ChunkV12Schema).default([]),
  datasets: import_zod165.z.array(DatasetV4Schema).default([]),
  variables: import_zod165.z.array(VariableV13Schema).default([]),
  widgets: import_zod165.z.array(WidgetV14Schema).default([]),
  sheets: import_zod165.z.array(SheetV8Schema).default([]),
  dataTables: import_zod165.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod165.z.array(RandomTableV7Schema).default([]),
  tags: import_zod165.z.array(TagV3Schema).default([]),
  tagCategories: import_zod165.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod165.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod165.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod165.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod165.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v32.schema.ts
var import_zod166 = require("zod");
var BeyondPaperV32Schema = import_zod166.z.object({
  // Format metadata
  version: import_zod166.z.literal(32),
  format: import_zod166.z.literal("bypp"),
  // Bundle metadata
  name: import_zod166.z.string(),
  exportedAt: import_zod166.z.string(),
  bundleVersion: import_zod166.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod166.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod166.z.array(import_zod166.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod166.z.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod166.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod166.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod166.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod166.z.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod166.z.array(EntitySpawnV2Schema).default([]),
  pages: import_zod166.z.array(PageV1Schema).default([]),
  chunks: import_zod166.z.array(ChunkV12Schema).default([]),
  datasets: import_zod166.z.array(DatasetV4Schema).default([]),
  variables: import_zod166.z.array(VariableV13Schema).default([]),
  widgets: import_zod166.z.array(WidgetV15Schema).default([]),
  sheets: import_zod166.z.array(SheetV8Schema).default([]),
  dataTables: import_zod166.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod166.z.array(RandomTableV7Schema).default([]),
  tags: import_zod166.z.array(TagV3Schema).default([]),
  tagCategories: import_zod166.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod166.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod166.z.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: import_zod166.z.array(SceneBackgroundV4Schema).default([]),
  assets: import_zod166.z.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v33.schema.ts
var import_zod167 = require("zod");
var BeyondPaperV33Schema = import_zod167.z.object({
  // Format metadata
  version: import_zod167.z.literal(33),
  format: import_zod167.z.literal("bypp"),
  // Bundle metadata
  name: import_zod167.z.string(),
  exportedAt: import_zod167.z.string(),
  bundleVersion: import_zod167.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod167.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod167.z.array(import_zod167.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod167.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod167.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod167.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod167.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod167.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod167.z.array(EntityV9Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod167.z.array(EntitySpawnV2Schema).default([]),
  pages: import_zod167.z.array(PageV1Schema).default([]),
  chunks: import_zod167.z.array(ChunkV12Schema).default([]),
  datasets: import_zod167.z.array(DatasetV4Schema).default([]),
  variables: import_zod167.z.array(VariableV13Schema).default([]),
  widgets: import_zod167.z.array(WidgetV16Schema).default([]),
  sheets: import_zod167.z.array(SheetV9Schema).default([]),
  dataTables: import_zod167.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod167.z.array(RandomTableV7Schema).default([]),
  tags: import_zod167.z.array(TagV3Schema).default([]),
  tagCategories: import_zod167.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod167.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod167.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod167.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod167.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v34.schema.ts
var import_zod168 = require("zod");
var BeyondPaperV34Schema = import_zod168.z.object({
  // Format metadata
  version: import_zod168.z.literal(34),
  format: import_zod168.z.literal("bypp"),
  // Bundle metadata
  name: import_zod168.z.string(),
  exportedAt: import_zod168.z.string(),
  bundleVersion: import_zod168.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod168.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod168.z.array(import_zod168.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod168.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod168.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod168.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod168.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod168.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod168.z.array(EntityV10Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod168.z.array(EntitySpawnV2Schema).default([]),
  pages: import_zod168.z.array(PageV1Schema).default([]),
  chunks: import_zod168.z.array(ChunkV12Schema).default([]),
  datasets: import_zod168.z.array(DatasetV4Schema).default([]),
  variables: import_zod168.z.array(VariableV13Schema).default([]),
  widgets: import_zod168.z.array(WidgetV16Schema).default([]),
  sheets: import_zod168.z.array(SheetV9Schema).default([]),
  dataTables: import_zod168.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod168.z.array(RandomTableV7Schema).default([]),
  tags: import_zod168.z.array(TagV3Schema).default([]),
  tagCategories: import_zod168.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod168.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod168.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod168.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod168.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v35.schema.ts
var import_zod169 = require("zod");
var BeyondPaperV35Schema = import_zod169.z.object({
  // Format metadata
  version: import_zod169.z.literal(35),
  format: import_zod169.z.literal("bypp"),
  // Bundle metadata
  name: import_zod169.z.string(),
  exportedAt: import_zod169.z.string(),
  bundleVersion: import_zod169.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod169.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod169.z.array(import_zod169.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod169.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod169.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod169.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod169.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod169.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod169.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod169.z.array(EntitySpawnV3Schema).default([]),
  pages: import_zod169.z.array(PageV1Schema).default([]),
  chunks: import_zod169.z.array(ChunkV12Schema).default([]),
  datasets: import_zod169.z.array(DatasetV4Schema).default([]),
  variables: import_zod169.z.array(VariableV13Schema).default([]),
  widgets: import_zod169.z.array(WidgetV16Schema).default([]),
  sheets: import_zod169.z.array(SheetV9Schema).default([]),
  dataTables: import_zod169.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod169.z.array(RandomTableV7Schema).default([]),
  tags: import_zod169.z.array(TagV3Schema).default([]),
  tagCategories: import_zod169.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod169.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod169.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod169.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod169.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v36.schema.ts
var import_zod170 = require("zod");
var BeyondPaperV36Schema = import_zod170.z.object({
  // Format metadata
  version: import_zod170.z.literal(36),
  format: import_zod170.z.literal("bypp"),
  // Bundle metadata
  name: import_zod170.z.string(),
  exportedAt: import_zod170.z.string(),
  bundleVersion: import_zod170.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod170.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod170.z.array(import_zod170.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod170.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod170.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod170.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod170.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod170.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod170.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod170.z.array(EntitySpawnV3Schema).default([]),
  pages: import_zod170.z.array(PageV1Schema).default([]),
  chunks: import_zod170.z.array(ChunkV12Schema).default([]),
  datasets: import_zod170.z.array(DatasetV5Schema).default([]),
  variables: import_zod170.z.array(VariableV14Schema).default([]),
  widgets: import_zod170.z.array(WidgetV17Schema).default([]),
  sheets: import_zod170.z.array(SheetV9Schema).default([]),
  dataTables: import_zod170.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod170.z.array(RandomTableV7Schema).default([]),
  tags: import_zod170.z.array(TagV3Schema).default([]),
  tagCategories: import_zod170.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod170.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod170.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod170.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod170.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v37.schema.ts
var import_zod171 = require("zod");
var BeyondPaperV37Schema = import_zod171.z.object({
  // Format metadata
  version: import_zod171.z.literal(37),
  format: import_zod171.z.literal("bypp"),
  // Bundle metadata
  name: import_zod171.z.string(),
  exportedAt: import_zod171.z.string(),
  bundleVersion: import_zod171.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod171.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod171.z.array(import_zod171.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod171.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod171.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod171.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod171.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod171.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod171.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod171.z.array(EntitySpawnV3Schema).default([]),
  pages: import_zod171.z.array(PageV1Schema).default([]),
  chunks: import_zod171.z.array(ChunkV12Schema).default([]),
  datasets: import_zod171.z.array(DatasetV6Schema).default([]),
  variables: import_zod171.z.array(VariableV15Schema).default([]),
  widgets: import_zod171.z.array(WidgetV17Schema).default([]),
  sheets: import_zod171.z.array(SheetV9Schema).default([]),
  dataTables: import_zod171.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod171.z.array(RandomTableV7Schema).default([]),
  tags: import_zod171.z.array(TagV3Schema).default([]),
  tagCategories: import_zod171.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod171.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod171.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod171.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod171.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v38.schema.ts
var import_zod172 = require("zod");
var BeyondPaperV38Schema = import_zod172.z.object({
  // Format metadata
  version: import_zod172.z.literal(38),
  format: import_zod172.z.literal("bypp"),
  // Bundle metadata
  name: import_zod172.z.string(),
  exportedAt: import_zod172.z.string(),
  bundleVersion: import_zod172.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod172.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod172.z.array(import_zod172.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod172.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod172.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod172.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod172.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod172.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod172.z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod172.z.array(EntitySpawnV3Schema).default([]),
  pages: import_zod172.z.array(PageV1Schema).default([]),
  chunks: import_zod172.z.array(ChunkV12Schema).default([]),
  datasets: import_zod172.z.array(DatasetV7Schema).default([]),
  variables: import_zod172.z.array(VariableV16Schema).default([]),
  widgets: import_zod172.z.array(WidgetV17Schema).default([]),
  sheets: import_zod172.z.array(SheetV9Schema).default([]),
  dataTables: import_zod172.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod172.z.array(RandomTableV7Schema).default([]),
  tags: import_zod172.z.array(TagV3Schema).default([]),
  tagCategories: import_zod172.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod172.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod172.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod172.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod172.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v39.schema.ts
var import_zod173 = require("zod");
var BeyondPaperV39Schema = import_zod173.z.object({
  // Format metadata
  version: import_zod173.z.literal(39),
  format: import_zod173.z.literal("bypp"),
  // Bundle metadata
  name: import_zod173.z.string(),
  exportedAt: import_zod173.z.string(),
  bundleVersion: import_zod173.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod173.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod173.z.array(import_zod173.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod173.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod173.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod173.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod173.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod173.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod173.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod173.z.array(EntitySpawnV3Schema).default([]),
  pages: import_zod173.z.array(PageV1Schema).default([]),
  chunks: import_zod173.z.array(ChunkV12Schema).default([]),
  datasets: import_zod173.z.array(DatasetV7Schema).default([]),
  variables: import_zod173.z.array(VariableV16Schema).default([]),
  widgets: import_zod173.z.array(WidgetV17Schema).default([]),
  sheets: import_zod173.z.array(SheetV9Schema).default([]),
  dataTables: import_zod173.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod173.z.array(RandomTableV7Schema).default([]),
  tags: import_zod173.z.array(TagV3Schema).default([]),
  tagCategories: import_zod173.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod173.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod173.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod173.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod173.z.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v40.schema.ts
var import_zod174 = require("zod");
var BeyondPaperV40Schema = import_zod174.z.object({
  // Format metadata
  version: import_zod174.z.literal(40),
  format: import_zod174.z.literal("bypp"),
  // Bundle metadata
  name: import_zod174.z.string(),
  exportedAt: import_zod174.z.string(),
  bundleVersion: import_zod174.z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: import_zod174.z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: import_zod174.z.array(import_zod174.z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: import_zod174.z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: import_zod174.z.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: import_zod174.z.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: import_zod174.z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: import_zod174.z.array(EntitySubtypeV30Schema).default([]),
  entities: import_zod174.z.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: import_zod174.z.array(EntitySpawnV3Schema).default([]),
  pages: import_zod174.z.array(PageV1Schema).default([]),
  chunks: import_zod174.z.array(ChunkV12Schema).default([]),
  datasets: import_zod174.z.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: import_zod174.z.array(AttributesSetV40Schema).default([]),
  variables: import_zod174.z.array(VariableV16Schema).default([]),
  widgets: import_zod174.z.array(WidgetV18Schema).default([]),
  sheets: import_zod174.z.array(SheetV9Schema).default([]),
  dataTables: import_zod174.z.array(DataTableV4Schema).default([]),
  randomTables: import_zod174.z.array(RandomTableV7Schema).default([]),
  tags: import_zod174.z.array(TagV3Schema).default([]),
  tagCategories: import_zod174.z.array(TagCategoryV2Schema).default([]),
  scenes: import_zod174.z.array(SceneV2Schema).default([]),
  sceneMaps: import_zod174.z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: import_zod174.z.array(SceneBackgroundV5Schema).default([]),
  assets: import_zod174.z.array(AssetV4Schema).default([])
});

// src/models/system-variable.v31.schema.ts
var import_zod175 = require("zod");
var SystemVariableUidV31Schema = import_zod175.z.enum([
  "system-name",
  "system-description",
  "system-image",
  "system-inventory",
  "system-quantity",
  "system-weight"
]);

// src/v40.ts
var BYPP_FORMAT_VERSION2 = 40;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ActionRollSchema,
  ActionSectionsSchema,
  ArtistCreditSchema,
  ArtistSchema,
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
  ChunkMarkdownSchema,
  ChunkSchema,
  CreditSchema,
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
  FormulaGameDisplaySchema,
  GameDisplayPortraitSchema,
  GameDisplayShapeSchema,
  ItemKindSchema,
  ListOptionSchema,
  ModeListUpdateSchema,
  NumberGameDisplaySchema,
  NumberVariableSchema,
  PageSchema,
  PipsLayoutSchema,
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
  WidgetPipsSchema,
  WidgetSchema,
  WidgetSlotSchema,
  WithArtistCreditSchema,
  WithIconSchema
});
//# sourceMappingURL=v40.cjs.map