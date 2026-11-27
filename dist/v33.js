// src/schemas/bypp.v33.schema.ts
import { z as z113 } from "zod";

// src/models/artist.v33.schema.ts
import { z as z34 } from "zod";

// src/schemas/bypp.v3.schema.ts
import { z as z33 } from "zod";

// src/models/asset.v1.schema.ts
import { z as z6 } from "zod";

// src/mixins/with-audio-urls.v1.schema.ts
import { z } from "zod";
var WithAudioUrlsV1Schema = z.object({
  audioUrl: z.string().optional(),
  audioDurationSeconds: z.number().optional(),
  audioExt: z.enum(["mp3", "ogg"]).optional()
});

// src/mixins/with-images-urls.v1.schema.ts
import { z as z2 } from "zod";
var WithImagesUrlsV1Schema = z2.object({
  originalUrl: z2.string().optional(),
  thumbnailUrl: z2.string().optional(),
  squareUrl: z2.string().optional(),
  closeupUrl: z2.string().optional()
});

// src/mixins/with-name.v1.schema.ts
import { z as z3 } from "zod";
var WithNameV1Schema = z3.object({
  name: z3.string()
});

// src/mixins/with-video-urls.v1.schema.ts
import { z as z4 } from "zod";
var ImageDimensionsV1Schema = z4.object({
  width: z4.number(),
  height: z4.number()
});
var WithVideoUrlsV1Schema = z4.object({
  videoUrl: z4.string().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/uid.ts
import { z as z5 } from "zod";
var EntityUidSchema = z5.string();
var PageUidSchema = z5.string();
var ChunkUidSchema = z5.string();
var DatasetUidSchema = z5.string();
var VariableUidSchema = z5.string();
var WidgetUidSchema = z5.string();
var RandomTableUidSchema = z5.string();
var RandomTableRowUidSchema = z5.string();
var TagUidSchema = z5.string();
var TagCategoryUidSchema = z5.string();
var SceneUidSchema = z5.string();
var SceneMapUidSchema = z5.string();
var SceneBackgroundUidSchema = z5.string();
var AssetUidSchema = z5.string();
var DialectUidSchema = z5.string();
var SheetUidSchema = z5.string();
var EntityTokenUidSchema = z5.string();
var VariableChoiceUidSchema = z5.string();
var DataTableUidSchema = z5.string();
var DataTableRowUidSchema = z5.string();
var DataTableColumnUidSchema = z5.string();
var EntityActionUidSchema = z5.string();
var EntitySpawnUidSchema = z5.string();
var EntitySubtypeUidSchema = z5.string();
var EntityModeUidSchema = z5.string();
var ArtistUidSchema = z5.string();

// src/models/asset.v1.schema.ts
var AssetBaseV1Schema = z6.object({ uid: AssetUidSchema }).merge(WithNameV1Schema);
var ImageAssetV1Schema = AssetBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: z6.literal("image"),
  dimensions: ImageDimensionsV1Schema
});
var VideoAssetV1Schema = AssetBaseV1Schema.merge(
  WithVideoUrlsV1Schema
).extend({
  type: z6.literal("video"),
  dimensions: ImageDimensionsV1Schema
});
var AudioAssetV1Schema = AssetBaseV1Schema.merge(
  WithAudioUrlsV1Schema
).extend({
  type: z6.literal("audio")
});
var AudioExternalAssetV1Schema = AssetBaseV1Schema.extend({
  type: z6.literal("audio-external"),
  youtubeVideoId: z6.string(),
  thumbnailUrl: z6.string(),
  durationSeconds: z6.number()
});
var EntityAssetV1Schema = AssetBaseV1Schema.extend({
  type: z6.literal("entity"),
  entityUid: EntityUidSchema
});
var AssetV1Schema = z6.discriminatedUnion("type", [
  ImageAssetV1Schema,
  VideoAssetV1Schema,
  AudioAssetV1Schema,
  AudioExternalAssetV1Schema,
  EntityAssetV1Schema
]);

// src/models/chunk.v1.schema.ts
import { z as z7 } from "zod";
var ChunkBlockStyleV1Schema = z7.enum([
  "gm-tips",
  "more-info",
  "warning",
  "quote",
  "note",
  "tip",
  "info",
  "rule"
]);
var ChunkHeadingModeV1Schema = z7.enum(["inside", "outside"]);
var ChunkHeadingLevelV1Schema = z7.union([
  z7.literal(1),
  z7.literal(2),
  z7.literal(3),
  z7.literal(4)
]);
var ChunkBaseV1Schema = z7.object({
  uid: ChunkUidSchema,
  name: z7.string().nullable().optional(),
  blockStyle: ChunkBlockStyleV1Schema.nullable().optional(),
  headingLevel: ChunkHeadingLevelV1Schema.nullable().optional(),
  headingMode: ChunkHeadingModeV1Schema.nullable().optional()
});
var ChunkTextV1Schema = ChunkBaseV1Schema.extend({
  type: z7.literal("text"),
  content: z7.string(),
  mentionedEntitiesUids: z7.array(EntityUidSchema).optional()
});
var ChunkTextProxyV1Schema = ChunkBaseV1Schema.extend({
  type: z7.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV1Schema = ChunkBaseV1Schema.extend({
  type: z7.literal("gallery"),
  assetUids: z7.array(AssetUidSchema)
});
var ChunkRandomV1Schema = ChunkBaseV1Schema.extend({
  type: z7.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: z7.boolean().optional()
});
var ChunkV1Schema = z7.discriminatedUnion("type", [
  ChunkTextV1Schema,
  ChunkTextProxyV1Schema,
  ChunkGalleryV1Schema,
  ChunkRandomV1Schema
]);

// src/models/data-table.v2.schema.ts
import { z as z11 } from "zod";

// src/mixins/translatable-text.v2.schema.ts
import { z as z8 } from "zod";
var TranslatableTextV2Schema = z8.record(z8.string(), z8.string());

// src/mixins/with-localized-name.v2.schema.ts
import { z as z9 } from "zod";
var WithLocalizedNameV2Schema = z9.object({
  name: TranslatableTextV2Schema
});

// src/models/variable.v1.schema.ts
import { z as z10 } from "zod";
var ChoiceOptionV1Schema = z10.object({
  uid: VariableChoiceUidSchema,
  label: z10.string(),
  icon: z10.string().optional(),
  value: z10.number().optional()
});
var VariableBaseV1Schema = z10.object({ uid: VariableUidSchema }).merge(WithNameV1Schema).extend({
  datasetsUids: z10.array(DatasetUidSchema),
  isMandatory: z10.boolean().optional(),
  isHiddenFromSheet: z10.boolean().optional(),
  label: z10.string().optional()
});
var NumberVariableV1Schema = VariableBaseV1Schema.extend({
  type: z10.literal("number"),
  defaultValue: z10.number().optional()
});
var TextVariableV1Schema = VariableBaseV1Schema.extend({
  type: z10.literal("text"),
  maxChars: z10.number().optional(),
  defaultValue: z10.string().optional()
});
var BooleanVariableV1Schema = VariableBaseV1Schema.extend({
  type: z10.literal("boolean"),
  defaultValue: z10.boolean().optional()
});
var ChoiceVariableV1Schema = VariableBaseV1Schema.extend({
  type: z10.literal("choice"),
  options: z10.array(ChoiceOptionV1Schema).optional(),
  isMultiple: z10.boolean().optional(),
  hasNumericValue: z10.boolean().optional(),
  hasIcon: z10.boolean().optional(),
  defaultOptionUids: z10.array(VariableChoiceUidSchema).optional()
});
var FormulaVariableV1Schema = VariableBaseV1Schema.extend({
  type: z10.literal("formula"),
  formula: z10.string().optional(),
  depsVariablesUid: z10.array(VariableUidSchema).optional()
});
var IconCompoSlotConfigV1Schema = z10.object({
  icon: z10.string().nullable(),
  size: z10.number().optional(),
  rotate: z10.number().optional(),
  revert: z10.boolean().optional()
});
var IconCompoV1Schema = z10.record(
  z10.string(),
  IconCompoSlotConfigV1Schema
);
var ActionVisualV1Schema = z10.discriminatedUnion("type", [
  z10.object({ type: z10.literal("awesome"), icon: z10.string() }),
  z10.object({ type: z10.literal("compo"), icons: IconCompoV1Schema })
]);
var RollVariableV1Schema = VariableBaseV1Schema.extend({
  type: z10.literal("roll"),
  diceFormula: z10.string().optional(),
  depsVariablesUid: z10.array(VariableUidSchema).optional(),
  visual: ActionVisualV1Schema.optional(),
  hue: z10.number().nullable().optional()
});
var VariableV1Schema = z10.discriminatedUnion("type", [
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema
]);

// src/models/data-table.v2.schema.ts
var DataTableColumnBaseV2Schema = z11.object({
  uid: DataTableColumnUidSchema,
  label: TranslatableTextV2Schema.optional(),
  icon: z11.string().optional(),
  isMandatory: z11.boolean().optional()
});
var DataTableColumnNumberV2Schema = DataTableColumnBaseV2Schema.extend(
  {
    type: z11.literal("number"),
    defaultNumber: z11.number().optional()
  }
);
var DataTableColumnTextV2Schema = DataTableColumnBaseV2Schema.extend({
  type: z11.literal("text"),
  maxChars: z11.number().optional(),
  defaultValue: z11.string().optional()
});
var DataTableColumnBooleanV2Schema = DataTableColumnBaseV2Schema.extend({
  type: z11.literal("boolean"),
  defaultBoolean: z11.boolean().optional()
});
var DataTableColumnChoiceV2Schema = DataTableColumnBaseV2Schema.extend(
  {
    type: z11.literal("choice"),
    options: z11.array(ChoiceOptionV1Schema).optional(),
    isMultiple: z11.boolean().optional(),
    hasNumericValue: z11.boolean().optional(),
    hasIcon: z11.boolean().optional()
  }
);
var DataTableColumnIconV2Schema = DataTableColumnBaseV2Schema.extend({
  type: z11.literal("icon"),
  defaultIcon: z11.string().optional()
});
var DataTableColumnTranslatableTextV2Schema = DataTableColumnBaseV2Schema.extend({
  type: z11.literal("translatableText"),
  defaultValue: TranslatableTextV2Schema.optional()
});
var DataTableColumnDataTableRefV2Schema = DataTableColumnBaseV2Schema.extend({
  type: z11.literal("dataTableRef"),
  dataTableUid: DataTableUidSchema.optional(),
  labelColumnUid: DataTableColumnUidSchema.optional(),
  valueColumnUid: DataTableColumnUidSchema.optional(),
  iconColumnUid: DataTableColumnUidSchema.optional(),
  isMultiple: z11.boolean().optional(),
  defaultRowUids: z11.array(DataTableRowUidSchema).optional()
});
var DataTableColumnDataTableLookupV2Schema = DataTableColumnBaseV2Schema.extend({
  type: z11.literal("dataTableLookup"),
  sourceColumnUid: DataTableColumnUidSchema.optional(),
  dataTableUid: DataTableUidSchema.optional(),
  columnUid: DataTableColumnUidSchema.optional(),
  chainedLabelColumnUids: z11.array(DataTableColumnUidSchema).optional(),
  multiAggregator: z11.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: z11.string().optional()
});
var DataTableColumnV2Schema = z11.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV2Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableCellValueV2Schema = z11.union([
  z11.string(),
  z11.number(),
  z11.boolean(),
  z11.array(z11.string()),
  TranslatableTextV2Schema,
  z11.null()
]);
var DataTableRowV2Schema = z11.object({
  uid: DataTableRowUidSchema,
  data: z11.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV2Schema = z11.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: z11.string().nullable().optional(),
  weight: z11.number().optional(),
  adminOnly: z11.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: z11.array(DataTableColumnV2Schema),
  rows: z11.array(DataTableRowV2Schema)
});

// src/models/dataset.v1.schema.ts
import { z as z18 } from "zod";

// src/models/entity.v1.schema.ts
import { z as z17 } from "zod";

// src/mixins/with-archive.v1.schema.ts
import { z as z12 } from "zod";
var WithArchiveV1Schema = z12.object({
  isArchived: z12.boolean()
});

// src/mixins/with-assets.v1.schema.ts
import { z as z13 } from "zod";
var WithAssetsV1Schema = z13.object({
  assetUids: z13.array(AssetUidSchema).optional()
});

// src/mixins/with-data.v1.schema.ts
import { z as z14 } from "zod";
var VariableDataValueV1Schema = z14.union([
  z14.string(),
  z14.number(),
  z14.boolean(),
  z14.array(VariableChoiceUidSchema),
  z14.null()
]);
var VariablesDataRecordV1Schema = z14.record(
  VariableUidSchema,
  VariableDataValueV1Schema
);
var WithDataV1Schema = z14.object({
  data: VariablesDataRecordV1Schema.optional()
});

// src/mixins/with-pages.v1.schema.ts
import { z as z15 } from "zod";
var WithPagesV1Schema = z15.object({
  pagesOrder: z15.array(PageUidSchema)
});

// src/mixins/with-scenes.v1.schema.ts
import { z as z16 } from "zod";
var WithScenesV1Schema = z16.object({
  scenesUids: z16.array(SceneUidSchema)
});

// src/models/entity.v1.schema.ts
var EntityTypeV1Schema = z17.enum([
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
var GroupRankCharacterV1Schema = z17.object({
  entityUid: EntityUidSchema,
  label: z17.string()
});
var GroupRankV1Schema = z17.object({
  label: z17.string(),
  characters: z17.array(GroupRankCharacterV1Schema)
});
var EntityBaseV1Schema = z17.object({
  uid: EntityUidSchema,
  displayName: z17.string().nullable(),
  description: z17.string().nullable(),
  tagsUid: z17.array(TagUidSchema),
  sheetOverrides: z17.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV1Schema).merge(WithArchiveV1Schema).merge(WithPagesV1Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV1Schema = EntityBaseV1Schema.extend({
  type: z17.literal("character")
});
var CreatureEntityV1Schema = EntityBaseV1Schema.extend({
  type: z17.literal("creature")
});
var GroupEntityV1Schema = EntityBaseV1Schema.extend({
  type: z17.literal("group"),
  ranks: z17.array(GroupRankV1Schema),
  charactersUids: z17.array(EntityUidSchema)
});
var PlaceEntityV1Schema = EntityBaseV1Schema.merge(
  WithScenesV1Schema
).extend({ type: z17.literal("place") });
var ItemEntityV1Schema = EntityBaseV1Schema.extend({
  type: z17.literal("item")
});
var NoteEntityV1Schema = EntityBaseV1Schema.extend({
  type: z17.literal("note")
});
var AbilityEntityV1Schema = EntityBaseV1Schema.extend({
  type: z17.literal("ability")
});
var StoryEntityV1Schema = EntityBaseV1Schema.extend({
  type: z17.literal("story")
});
var EventEntityV1Schema = EntityBaseV1Schema.extend({
  type: z17.literal("event")
});
var EntityV1Schema = z17.discriminatedUnion("type", [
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
var DatasetTargetV1Schema = z18.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV1Schema = z18.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: z18.number().optional(),
  targets: z18.array(DatasetTargetV1Schema),
  targetTagsGroup: z18.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dialect.v1.schema.ts
import { z as z19 } from "zod";
var DialectFontV1Schema = z19.object({
  fontFamily: z19.string(),
  fontUrl: z19.string()
});
var DialectV1Schema = z19.object({
  uid: DialectUidSchema,
  name: z19.string(),
  font: DialectFontV1Schema,
  order: z19.number().optional(),
  spokenByEntitiesUids: z19.array(EntityUidSchema)
});

// src/models/page.v1.schema.ts
import { z as z20 } from "zod";
var PageStandardV1Schema = z20.object({ uid: PageUidSchema }).merge(WithNameV1Schema).extend({
  type: z20.literal("standard"),
  chunksOrder: z20.array(ChunkUidSchema)
});
var PageEntityV1Schema = z20.object({
  uid: PageUidSchema,
  type: z20.literal("entity"),
  entityUid: EntityUidSchema
});
var PageV1Schema = z20.discriminatedUnion("type", [
  PageStandardV1Schema,
  PageEntityV1Schema
]);

// src/models/random-table.v1.schema.ts
import { z as z21 } from "zod";
var RandomTableRowV1Schema = z21.object({
  uid: RandomTableRowUidSchema,
  range: z21.number(),
  content: z21.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV1Schema = z21.object({
  uid: RandomTableUidSchema,
  title: z21.string(),
  rows: z21.array(RandomTableRowV1Schema)
});

// src/models/scene.v1.schema.ts
import { z as z22 } from "zod";
var SceneGameModeV1Schema = z22.enum(["2d_vtt", "3d_vtt", "totm"]);
var SceneV1Schema = z22.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.nullable().optional(),
  backgroundUid: SceneBackgroundUidSchema.nullable().optional(),
  lightPositionX: z22.number().optional(),
  lightPositionY: z22.number().optional(),
  lightPositionZ: z22.number().optional(),
  lightIntensity: z22.number().optional(),
  lightColor: z22.string().optional(),
  useCustomLightPosition: z22.boolean().optional(),
  indoorLight: z22.boolean().optional(),
  weather: z22.enum(["none", "fog", "dark"]).nullable().optional(),
  gameMode: SceneGameModeV1Schema.optional()
});

// src/models/scene-background.v1.schema.ts
import { z as z23 } from "zod";
var SceneBackgroundBaseV1Schema = z23.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: z23.number().optional()
});
var CustomImageSceneBackgroundV1Schema = SceneBackgroundBaseV1Schema.merge(WithImagesUrlsV1Schema).extend({
  type: z23.literal("customImage")
});
var CustomVideoSceneBackgroundV1Schema = SceneBackgroundBaseV1Schema.merge(WithVideoUrlsV1Schema).extend({
  type: z23.literal("customVideo")
});
var SceneBackgroundV1Schema = z23.discriminatedUnion("type", [
  CustomImageSceneBackgroundV1Schema,
  CustomVideoSceneBackgroundV1Schema
]);

// src/models/scene-map.v1.schema.ts
import { z as z24 } from "zod";
var GridDataV1Schema = z24.object({
  type: z24.enum(["square", "hexv", "hexh"]),
  size: z24.number(),
  sizeInUnit: z24.number(),
  measureUnit: z24.string(),
  lineWidth: z24.number(),
  color: z24.string().nullable().optional(),
  offset: z24.object({ x: z24.number(), z: z24.number() })
});
var SceneMapBaseV1Schema = z24.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema
});
var CustomImageSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: z24.literal("customImage")
});
var CustomVideoSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithVideoUrlsV1Schema
).extend({
  type: z24.literal("customVideo")
});
var Dd2VttSceneMapV1Schema = SceneMapBaseV1Schema.merge(
  WithImagesUrlsV1Schema
).extend({
  type: z24.literal("dd2vtt")
});
var SceneMapV1Schema = z24.discriminatedUnion("type", [
  CustomImageSceneMapV1Schema,
  CustomVideoSceneMapV1Schema,
  Dd2VttSceneMapV1Schema
]);

// src/models/sheet.v2.schema.ts
import { z as z25 } from "zod";
var SheetV2Schema = z25.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV1Schema).extend({
  name: z25.string().nullable().optional(),
  widgetUids: z25.array(WidgetUidSchema),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/tag.v1.schema.ts
import { z as z26 } from "zod";
var TagV1Schema = z26.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.nullable(),
  useAsFolder: z26.boolean()
});

// src/models/tag-category.v1.schema.ts
import { z as z27 } from "zod";
var TagCategoryV1Schema = z27.object({ uid: TagCategoryUidSchema }).merge(WithNameV1Schema);

// src/models/variable.v2.schema.ts
import { z as z28 } from "zod";
var DataTableRefVariableV2Schema = VariableBaseV1Schema.extend({
  type: z28.literal("dataTableRef"),
  dataTableUid: DataTableUidSchema.optional(),
  labelColumnUid: DataTableColumnUidSchema.optional(),
  valueColumnUid: DataTableColumnUidSchema.optional(),
  iconColumnUid: DataTableColumnUidSchema.optional(),
  isMultiple: z28.boolean().optional(),
  defaultRowUids: z28.array(DataTableRowUidSchema).optional()
});
var DataTableLookupVariableV2Schema = VariableBaseV1Schema.extend({
  type: z28.literal("dataTableLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  dataTableUid: DataTableUidSchema.optional(),
  columnUid: DataTableColumnUidSchema.optional(),
  chainedLabelColumnUids: z28.array(DataTableColumnUidSchema).optional(),
  multiAggregator: z28.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: z28.string().optional()
});
var VariableV2Schema = z28.discriminatedUnion("type", [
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
import { z as z32 } from "zod";

// src/mixins/with-area.v1.schema.ts
import { z as z29 } from "zod";
var WithAreaV1Schema = z29.object({
  area: z29.object({
    width: z29.number(),
    height: z29.number()
  }).nullable().optional()
});

// src/mixins/with-position.v1.schema.ts
import { z as z30 } from "zod";
var WithPositionV1Schema = z30.object({
  position: z30.object({
    left: z30.number(),
    top: z30.number()
  }).nullable().optional()
});

// src/mixins/with-style.v1.schema.ts
import { z as z31 } from "zod";
var StyleV1Schema = z31.object({
  justifyContent: z31.string().optional(),
  alignItems: z31.string().optional(),
  flexDirection: z31.string().optional(),
  lineHeight: z31.number().optional(),
  fontFamilyId: z31.string().optional(),
  fontScale: z31.number().optional(),
  color: z31.string().optional(),
  paddingTop: z31.number().optional(),
  paddingRight: z31.number().optional(),
  paddingBottom: z31.number().optional(),
  paddingLeft: z31.number().optional()
}).nullable().optional();
var WithStyleV1Schema = z31.object({
  style: StyleV1Schema
});

// src/models/widget.v1.schema.ts
var WidgetBaseV1Schema = z32.object({ uid: WidgetUidSchema }).merge(WithNameV1Schema).merge(WithAreaV1Schema).merge(WithPositionV1Schema).merge(WithStyleV1Schema).extend({
  variableUid: VariableUidSchema.optional()
});
var WidgetEmptyV1Schema = WidgetBaseV1Schema.extend({
  type: z32.literal("empty")
});
var WidgetBigNumberV1Schema = WidgetBaseV1Schema.extend({
  type: z32.literal("bigNumber"),
  min: z32.number().optional(),
  max: z32.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional(),
  unit: z32.string().optional()
});
var WidgetPlainTextV1Schema = WidgetBaseV1Schema.extend({
  type: z32.literal("plainText")
});
var WidgetToggleV1Schema = WidgetBaseV1Schema.extend({
  type: z32.literal("toggle"),
  toggleIconType: z32.string().optional()
});
var WidgetBulletListV1Schema = WidgetBaseV1Schema.extend({
  type: z32.literal("bulletList"),
  listVisibility: z32.string().optional(),
  listStyleBulletBreakline: z32.boolean().optional(),
  listStyleBulletType: z32.string().optional(),
  listStyleBulletGap: z32.number().optional(),
  listStyleBulletIconGap: z32.number().optional(),
  listOptionStyle: z32.string().optional()
});
var WidgetInlineListV1Schema = WidgetBaseV1Schema.extend({
  type: z32.literal("inlineList"),
  listStyleTextSeparator: z32.string().optional(),
  listVisibility: z32.string().optional(),
  listOptionStyle: z32.string().optional()
});
var WidgetPipsV1Schema = WidgetBaseV1Schema.extend({
  type: z32.literal("pips"),
  icon: z32.string().optional(),
  gapX: z32.number().optional(),
  gapY: z32.number().optional(),
  max: z32.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var BarOrientationV1Schema = z32.enum(["ltr", "rtl", "ttb", "btt"]);
var WidgetBarV1Schema = WidgetBaseV1Schema.extend({
  type: z32.literal("bar"),
  min: z32.number().optional(),
  max: z32.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional(),
  unit: z32.string().optional(),
  orientation: BarOrientationV1Schema.optional(),
  barColor: z32.string().optional(),
  bgColor: z32.string().optional(),
  showValue: z32.boolean().optional()
});
var WidgetV1Schema = z32.discriminatedUnion("type", [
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
var CcLicenseV3Schema = z33.enum([
  "CC0",
  "CC-BY",
  "CC-BY-SA",
  "CC-BY-NC",
  "CC-BY-NC-SA",
  "CC-BY-ND",
  "CC-BY-NC-ND",
  "ARR"
]);
var AttributionV3Schema = z33.object({
  authorName: z33.string().min(1),
  authorUrl: z33.string().url().optional(),
  sourceUrl: z33.string().url().optional()
});
var ParentAttributionV3Schema = z33.object({
  artifactName: z33.string().min(1),
  authorName: z33.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: z33.string().url().optional()
});
var BeyondPaperV3Schema = z33.object({
  // Format metadata
  version: z33.literal(3),
  format: z33.literal("bypp"),
  // Bundle metadata
  name: z33.string(),
  exportedAt: z33.string(),
  bundleVersion: z33.string(),
  // Licensing & attribution (new in v3)
  license: CcLicenseV3Schema,
  licenseVersion: z33.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV3Schema.optional(),
  creatorLinks: z33.array(z33.string().url()).optional(),
  // Content
  dialects: z33.array(DialectV1Schema),
  entities: z33.array(EntityV1Schema),
  pages: z33.array(PageV1Schema),
  chunks: z33.array(ChunkV1Schema),
  datasets: z33.array(DatasetV1Schema),
  variables: z33.array(VariableV2Schema),
  widgets: z33.array(WidgetV1Schema),
  sheets: z33.array(SheetV2Schema),
  dataTables: z33.array(DataTableV2Schema),
  randomTables: z33.array(RandomTableV1Schema),
  tags: z33.array(TagV1Schema),
  tagCategories: z33.array(TagCategoryV1Schema),
  scenes: z33.array(SceneV1Schema),
  sceneMaps: z33.array(SceneMapV1Schema),
  sceneBackgrounds: z33.array(SceneBackgroundV1Schema),
  assets: z33.array(AssetV1Schema)
});

// src/models/artist.v33.schema.ts
var ArtistV33Schema = z34.object({
  uid: ArtistUidSchema,
  name: z34.string().min(1),
  url: z34.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});

// src/models/asset.v4.schema.ts
import { z as z42 } from "zod";

// src/mixins/with-artist-credit.v1.schema.ts
import { z as z35 } from "zod";
var ArtistCreditV1Schema = z35.object({
  artistUid: ArtistUidSchema,
  license: CcLicenseV3Schema.optional()
});
var WithArtistCreditV1Schema = z35.object({
  artistCredit: ArtistCreditV1Schema.optional()
});

// src/models/asset.v3.schema.ts
import { z as z41 } from "zod";

// src/mixins/with-credit.v1.schema.ts
import { z as z36 } from "zod";
var CreditV1Schema = z36.object({
  name: z36.string().min(1),
  url: z36.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});
var WithCreditV1Schema = z36.object({
  credit: CreditV1Schema.optional()
});

// src/models/asset.v2.schema.ts
import { z as z40 } from "zod";

// src/mixins/with-audio-urls.v2.schema.ts
import { z as z37 } from "zod";
var WithAudioUrlsV2Schema = z37.object({
  audioUrl: z37.string().url().optional(),
  audioDurationSeconds: z37.number().optional(),
  audioExt: z37.string().optional()
});

// src/mixins/with-images-urls.v2.schema.ts
import { z as z38 } from "zod";
var WithImagesUrlsV2Schema = z38.object({
  originalUrl: z38.string().url().optional(),
  thumbnailUrl: z38.string().url().optional(),
  squareUrl: z38.string().url().optional(),
  closeupUrl: z38.string().url().optional()
});

// src/mixins/with-video-urls.v2.schema.ts
import { z as z39 } from "zod";
var WithVideoUrlsV2Schema = z39.object({
  videoUrl: z39.string().url().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/models/asset.v2.schema.ts
var AssetBaseV2Schema = z40.object({ uid: AssetUidSchema }).merge(WithNameV1Schema);
var ImageAssetV2Schema = AssetBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: z40.literal("image"),
  dimensions: ImageDimensionsV1Schema
});
var VideoAssetV2Schema = AssetBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: z40.literal("video"),
  dimensions: ImageDimensionsV1Schema
});
var AudioAssetV2Schema = AssetBaseV2Schema.merge(
  WithAudioUrlsV2Schema
).extend({
  type: z40.literal("audio")
});
var AudioExternalAssetV2Schema = AssetBaseV2Schema.extend({
  type: z40.literal("audio-external"),
  provider: z40.string(),
  externalId: z40.string(),
  thumbnailUrl: z40.string().url().optional(),
  durationSeconds: z40.number().optional()
});
var EntityAssetV2Schema = AssetBaseV2Schema.extend({
  type: z40.literal("entity"),
  entityUid: EntityUidSchema
});
var AssetV2Schema = z40.discriminatedUnion("type", [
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
var AssetV3Schema = z41.discriminatedUnion("type", [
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
var AssetV4Schema = z42.discriminatedUnion("type", [
  ImageAssetV4Schema,
  VideoAssetV4Schema,
  AudioAssetV4Schema,
  AudioExternalAssetV4Schema,
  EntityAssetV4Schema
]);

// src/models/bundle-credit.v29.schema.ts
import { z as z43 } from "zod";
var BundleCreditV29Schema = CreditV1Schema.extend({
  role: z43.string().min(1).optional()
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
import { z as z46 } from "zod";

// src/models/chunk.v2.schema.ts
import { z as z44 } from "zod";
var ChunkBaseV2Schema = z44.object({
  uid: ChunkUidSchema,
  name: z44.string().optional(),
  blockStyle: ChunkBlockStyleV1Schema.optional(),
  headingLevel: ChunkHeadingLevelV1Schema.optional(),
  headingMode: ChunkHeadingModeV1Schema.optional()
});
var ChunkTextV2Schema = ChunkBaseV2Schema.extend({
  type: z44.literal("text"),
  content: z44.string(),
  mentionedEntitiesUids: z44.array(EntityUidSchema).optional()
});
var ChunkTextProxyV2Schema = ChunkBaseV2Schema.extend({
  type: z44.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV2Schema = ChunkBaseV2Schema.extend({
  type: z44.literal("gallery"),
  assetUids: z44.array(AssetUidSchema).default([])
});
var ChunkRandomV2Schema = ChunkBaseV2Schema.extend({
  type: z44.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: z44.boolean().optional()
});
var ChunkV2Schema = z44.discriminatedUnion("type", [
  ChunkTextV2Schema,
  ChunkTextProxyV2Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v11.schema.ts
import { z as z45 } from "zod";
var ChunkTextV11Schema = ChunkBaseV2Schema.extend({
  type: z45.literal("text"),
  content: z45.string(),
  mentionedEntitiesUids: z45.array(EntityUidSchema).optional(),
  wrappedInEntityUid: EntityUidSchema.optional()
});
var ChunkV11Schema = z45.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v12.schema.ts
var ChunkMarkdownV12Schema = ChunkBaseV2Schema.extend({
  type: z46.literal("markdown"),
  content: z46.string()
});
var ChunkV12Schema = z46.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema
]);

// src/models/data-table.v4.schema.ts
import { z as z56 } from "zod";

// src/models/data-table.v3.schema.ts
import { z as z47 } from "zod";
var DataTableRowV3Schema = z47.object({
  uid: DataTableRowUidSchema,
  data: z47.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV3Schema = z47.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: z47.string().optional(),
  weight: z47.number().optional(),
  adminOnly: z47.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: z47.array(DataTableColumnV2Schema).default([]),
  rows: z47.array(DataTableRowV3Schema).default([])
});

// src/models/variable.v11.schema.ts
import { z as z55 } from "zod";

// src/models/variable.v8.schema.ts
import { z as z52 } from "zod";

// src/mixins/with-icon.v1.schema.ts
import { z as z48 } from "zod";
var WithIconV1Schema = z48.object({
  icon: z48.string().optional()
});

// src/models/variable.v5.schema.ts
import { z as z49 } from "zod";
var ImageVariableV5Schema = VariableBaseV1Schema.extend({
  type: z49.literal("image")
});
var VariableV5Schema = z49.discriminatedUnion("type", [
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
import { z as z50 } from "zod";
var DataTableDirectLookupVariableV6Schema = VariableBaseV1Schema.extend(
  {
    type: z50.literal("dataTableDirectLookup"),
    dataTableUid: DataTableUidSchema.optional(),
    columnUid: DataTableColumnUidSchema.optional(),
    rowUids: z50.array(DataTableRowUidSchema).optional(),
    chainedLabelColumnUids: z50.array(DataTableColumnUidSchema).optional(),
    multiAggregator: z50.enum(["concat", "sum", "avg", "min", "max"]).optional(),
    multiSeparator: z50.string().optional()
  }
);
var VariableV6Schema = z50.discriminatedUnion("type", [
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
import { z as z51 } from "zod";
var NumberVariableV2Schema = NumberVariableV1Schema.extend({
  min: z51.number().optional(),
  max: z51.number().optional(),
  step: z51.number().optional()
});
var VariableV7Schema = z51.discriminatedUnion("type", [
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
var VariableV8Schema = z52.discriminatedUnion("type", [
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
import { z as z53 } from "zod";
var EntityRefVariableV9Schema = VariableBaseV8Schema.extend({
  type: z53.literal("entityRef"),
  sourceVariableUid: VariableUidSchema.optional(),
  targetsTypes: z53.array(z53.string()).optional(),
  targetsTags: z53.array(TagUidSchema).optional(),
  targetTagsGroup: z53.enum(["every", "some"]).optional(),
  max: z53.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var EntityLookupVariableV9Schema = VariableBaseV8Schema.extend({
  type: z53.literal("entityLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  keyVariableUid: VariableUidSchema.optional(),
  labelVariableUid: VariableUidSchema.optional(),
  multiAggregator: z53.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: z53.string().optional()
});
var VariableV9Schema = z53.discriminatedUnion("type", [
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
import { z as z54 } from "zod";
var VariableUpdateV26Schema = z54.object({
  variableUid: VariableUidSchema,
  formula: z54.string()
});
var ActionRollV26Schema = z54.object({
  key: z54.string(),
  label: z54.string(),
  diceFormula: z54.string()
});
var ActionSectionsV26Schema = z54.object({
  rolls: z54.array(ActionRollV26Schema).optional(),
  updates: z54.array(VariableUpdateV26Schema).optional(),
  log: z54.string().optional()
});
var RollVariableV10Schema = RollVariableV8Schema.merge(
  ActionSectionsV26Schema
);
var VariableV10Schema = z54.discriminatedUnion("type", [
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
var VariableLabelV27Schema = z55.object({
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
  options: z55.array(ChoiceOptionV27Schema).optional()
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
var VariableV11Schema = z55.discriminatedUnion("type", [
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
  options: z56.array(ChoiceOptionV27Schema).optional()
});
var DataTableColumnV4Schema = z56.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV4Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableV4Schema = z56.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: z56.string().optional(),
  weight: z56.number().optional(),
  adminOnly: z56.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: z56.array(DataTableColumnV4Schema).default([]),
  rows: z56.array(DataTableRowV3Schema).default([])
});

// src/models/dataset.v4.schema.ts
import { z as z59 } from "zod";

// src/models/dataset.v3.schema.ts
import { z as z58 } from "zod";

// src/models/dataset.v2.schema.ts
import { z as z57 } from "zod";
var DatasetTargetV2Schema = z57.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV2Schema = z57.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: z57.number().optional(),
  targets: z57.array(DatasetTargetV2Schema).default([]),
  targetTagsGroup: z57.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dataset.v3.schema.ts
var DatasetV3Schema = DatasetV2Schema.extend({
  targetsSubtypes: z58.array(EntitySubtypeUidSchema).default([])
});

// src/models/dataset.v4.schema.ts
var DatasetV4Schema = DatasetV3Schema.merge(WithIconV1Schema).extend({
  adminOnly: z59.boolean().optional()
});

// src/models/dialect.v3.schema.ts
import { z as z60 } from "zod";
var DialectV3Schema = z60.object({
  uid: DialectUidSchema,
  name: z60.string(),
  fontFamily: z60.string().optional(),
  order: z60.number().optional(),
  spokenByEntitiesUids: z60.array(EntityUidSchema).default([])
});

// src/models/entity.v9.schema.ts
import { z as z73 } from "zod";

// src/mixins/with-scenes.v2.schema.ts
import { z as z61 } from "zod";
var WithScenesV2Schema = z61.object({
  scenesUids: z61.array(SceneUidSchema).default([])
});

// src/models/entity.v8.schema.ts
import { z as z72 } from "zod";

// src/models/entity-action.v3.schema.ts
import { z as z63 } from "zod";

// src/models/entity-action.v2.schema.ts
import { z as z62 } from "zod";
var EntityActionV2Schema = z62.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: z62.number().nullable().optional(),
  type: z62.literal("roll"),
  diceFormula: z62.string().optional()
}).merge(ActionSectionsV26Schema);

// src/models/entity-action.v3.schema.ts
var EntityActionV3Schema = EntityActionV2Schema.extend({
  type: z63.literal("roll").optional()
});

// src/models/entity-mode.v31.schema.ts
import { z as z64 } from "zod";
var EntityModeV31Schema = z64.object({
  uid: EntityModeUidSchema,
  label: TranslatableTextV2Schema,
  icon: z64.string().optional(),
  arrival: z64.enum(["off", "on"]),
  locked: z64.literal(true).optional(),
  gameDisplay: z64.object({ color: z64.string() }).optional(),
  updates: z64.array(VariableUpdateV26Schema).default([])
});
var StackOrderEntryV31Schema = z64.object({
  spawnUid: EntitySpawnUidSchema,
  modeUid: EntityModeUidSchema
});

// src/models/entity-shortcut.v31.schema.ts
import { z as z65 } from "zod";
var ShortcutActionFromV31Schema = z65.discriminatedUnion("kind", [
  z65.object({ kind: z65.literal("subject") }),
  z65.object({ kind: z65.literal("linked"), entityUid: EntityUidSchema }),
  z65.object({ kind: z65.literal("held"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutV31Schema = z65.discriminatedUnion("kind", [
  z65.object({
    kind: z65.literal("action"),
    actionKey: z65.string(),
    from: ShortcutActionFromV31Schema
  }),
  z65.object({ kind: z65.literal("item"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutRowV31Schema = z65.object({
  slots: z65.array(EntityShortcutV31Schema.nullable())
});

// src/models/entity.v7.schema.ts
import { z as z71 } from "zod";

// src/models/entity.v6.schema.ts
import { z as z70 } from "zod";

// src/models/entity.v4.schema.ts
import { z as z69 } from "zod";

// src/models/entity.v3.schema.ts
import { z as z68 } from "zod";

// src/mixins/with-archive.v2.schema.ts
import { z as z66 } from "zod";
var WithArchiveV2Schema = z66.object({
  isArchived: z66.boolean().default(false)
});

// src/mixins/with-pages.v2.schema.ts
import { z as z67 } from "zod";
var WithPagesV2Schema = z67.object({
  pagesOrder: z67.array(PageUidSchema).default([])
});

// src/models/entity.v3.schema.ts
var EntityBaseV3Schema = z68.object({
  uid: EntityUidSchema,
  displayName: z68.string().optional(),
  description: z68.string().optional(),
  tagsUid: z68.array(TagUidSchema).default([]),
  sheetOverrides: z68.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV3Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV3Schema = EntityBaseV3Schema.extend({
  type: z68.literal("character")
});
var CreatureEntityV3Schema = EntityBaseV3Schema.extend({
  type: z68.literal("creature")
});
var GroupEntityV3Schema = EntityBaseV3Schema.extend({
  type: z68.literal("group"),
  ranks: z68.array(GroupRankV1Schema).default([]),
  charactersUids: z68.array(EntityUidSchema).default([])
});
var PlaceEntityV3Schema = EntityBaseV3Schema.merge(
  WithScenesV2Schema
).extend({ type: z68.literal("place") });
var ItemEntityV3Schema = EntityBaseV3Schema.extend({
  type: z68.literal("item")
});
var NoteEntityV3Schema = EntityBaseV3Schema.extend({
  type: z68.literal("note")
});
var AbilityEntityV3Schema = EntityBaseV3Schema.extend({
  type: z68.literal("ability")
});
var StoryEntityV3Schema = EntityBaseV3Schema.extend({
  type: z68.literal("story")
});
var EventEntityV3Schema = EntityBaseV3Schema.extend({
  type: z68.literal("event")
});
var EntityV3Schema = z68.discriminatedUnion("type", [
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
  type: z69.literal("character")
});
var CreatureEntityV4Schema = EntityBaseV4Schema.extend({
  type: z69.literal("creature")
});
var GroupEntityV4Schema = EntityBaseV4Schema.extend({
  type: z69.literal("group"),
  ranks: z69.array(GroupRankV1Schema).default([]),
  charactersUids: z69.array(EntityUidSchema).default([])
});
var PlaceEntityV4Schema = EntityBaseV4Schema.merge(
  WithScenesV2Schema
).extend({ type: z69.literal("place") });
var ItemEntityV4Schema = EntityBaseV4Schema.extend({
  type: z69.literal("item")
});
var NoteEntityV4Schema = EntityBaseV4Schema.extend({
  type: z69.literal("note")
});
var AbilityEntityV4Schema = EntityBaseV4Schema.extend({
  type: z69.literal("ability")
});
var StoryEntityV4Schema = EntityBaseV4Schema.extend({
  type: z69.literal("story")
});
var EventEntityV4Schema = EntityBaseV4Schema.extend({
  type: z69.literal("event")
});
var EntityV4Schema = z69.discriminatedUnion("type", [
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
  actions: z70.array(EntityActionV2Schema).default([])
});
var CharacterEntityV6Schema = EntityBaseV6Schema.extend({
  type: z70.literal("character")
});
var CreatureEntityV6Schema = EntityBaseV6Schema.extend({
  type: z70.literal("creature")
});
var GroupEntityV6Schema = EntityBaseV6Schema.extend({
  type: z70.literal("group"),
  ranks: z70.array(GroupRankV1Schema).default([]),
  charactersUids: z70.array(EntityUidSchema).default([])
});
var PlaceEntityV6Schema = EntityBaseV6Schema.merge(
  WithScenesV2Schema
).extend({ type: z70.literal("place") });
var ItemEntityV6Schema = EntityBaseV6Schema.extend({
  type: z70.literal("item")
});
var NoteEntityV6Schema = EntityBaseV6Schema.extend({
  type: z70.literal("note")
});
var AbilityEntityV6Schema = EntityBaseV6Schema.extend({
  type: z70.literal("ability")
});
var StoryEntityV6Schema = EntityBaseV6Schema.extend({
  type: z70.literal("story")
});
var EventEntityV6Schema = EntityBaseV6Schema.extend({
  type: z70.literal("event")
});
var EntityV6Schema = z70.discriminatedUnion("type", [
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
  type: z71.literal("character")
});
var CreatureEntityV7Schema = EntityBaseV7Schema.extend({
  type: z71.literal("creature")
});
var GroupEntityV7Schema = EntityBaseV7Schema.extend({
  type: z71.literal("group"),
  ranks: z71.array(GroupRankV1Schema).default([]),
  charactersUids: z71.array(EntityUidSchema).default([])
});
var PlaceEntityV7Schema = EntityBaseV7Schema.merge(
  WithScenesV2Schema
).extend({ type: z71.literal("place") });
var ItemEntityV7Schema = EntityBaseV7Schema.extend({
  type: z71.literal("item")
});
var NoteEntityV7Schema = EntityBaseV7Schema.extend({
  type: z71.literal("note")
});
var AbilityEntityV7Schema = EntityBaseV7Schema.extend({
  type: z71.literal("ability")
});
var StoryEntityV7Schema = EntityBaseV7Schema.extend({
  type: z71.literal("story")
});
var EventEntityV7Schema = EntityBaseV7Schema.extend({
  type: z71.literal("event")
});
var EntityV7Schema = z71.discriminatedUnion("type", [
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
var ItemKindV31Schema = z72.discriminatedUnion("kind", [
  z72.object({
    kind: z72.literal("container"),
    slots: z72.number().int().positive()
  }),
  z72.object({ kind: z72.literal("countable") })
]);
var EntityBaseV8Schema = EntityBaseV7Schema.extend({
  actions: z72.array(EntityActionV3Schema).default([]),
  modes: z72.array(EntityModeV31Schema).default([]),
  stackOrder: z72.array(StackOrderEntryV31Schema).optional(),
  item: ItemKindV31Schema.optional(),
  synonyms: z72.array(z72.string()).optional(),
  shortcutRows: z72.array(EntityShortcutRowV31Schema).optional()
});
var CharacterEntityV8Schema = EntityBaseV8Schema.extend({
  type: z72.literal("character")
});
var CreatureEntityV8Schema = EntityBaseV8Schema.extend({
  type: z72.literal("creature")
});
var GroupEntityV8Schema = EntityBaseV8Schema.extend({
  type: z72.literal("group"),
  ranks: z72.array(GroupRankV1Schema).default([]),
  charactersUids: z72.array(EntityUidSchema).default([])
});
var PlaceEntityV8Schema = EntityBaseV8Schema.merge(
  WithScenesV2Schema
).extend({ type: z72.literal("place") });
var ItemEntityV8Schema = EntityBaseV8Schema.extend({
  type: z72.literal("item")
});
var NoteEntityV8Schema = EntityBaseV8Schema.extend({
  type: z72.literal("note")
});
var AbilityEntityV8Schema = EntityBaseV8Schema.extend({
  type: z72.literal("ability")
});
var StoryEntityV8Schema = EntityBaseV8Schema.extend({
  type: z72.literal("story")
});
var EventEntityV8Schema = EntityBaseV8Schema.extend({
  type: z72.literal("event")
});
var EntityV8Schema = z72.discriminatedUnion("type", [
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
  type: z73.literal("character")
});
var CreatureEntityV9Schema = EntityBaseV9Schema.extend({
  type: z73.literal("creature")
});
var GroupEntityV9Schema = EntityBaseV9Schema.extend({
  type: z73.literal("group"),
  ranks: z73.array(GroupRankV1Schema).default([]),
  charactersUids: z73.array(EntityUidSchema).default([])
});
var PlaceEntityV9Schema = EntityBaseV9Schema.merge(
  WithScenesV2Schema
).extend({ type: z73.literal("place") });
var ItemEntityV9Schema = EntityBaseV9Schema.extend({
  type: z73.literal("item")
});
var NoteEntityV9Schema = EntityBaseV9Schema.extend({
  type: z73.literal("note")
});
var AbilityEntityV9Schema = EntityBaseV9Schema.extend({
  type: z73.literal("ability")
});
var StoryEntityV9Schema = EntityBaseV9Schema.extend({
  type: z73.literal("story")
});
var EventEntityV9Schema = EntityBaseV9Schema.extend({
  type: z73.literal("event")
});
var EntityV9Schema = z73.discriminatedUnion("type", [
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

// src/models/entity-subtype.v30.schema.ts
import { z as z74 } from "zod";
var EntitySubtypeV30Schema = z74.object({
  uid: EntitySubtypeUidSchema,
  name: TranslatableTextV2Schema,
  baseType: EntityTypeV1Schema,
  // A bare icon name, as `with-icon.v1` describes.
  icon: z74.string().optional(),
  help: TranslatableTextV2Schema.optional()
});

// src/models/entity-spawn.v2.schema.ts
import { z as z75 } from "zod";
var SpawnOwnerV2Schema = z75.discriminatedUnion("kind", [
  z75.object({ kind: z75.literal("entity"), uid: EntityUidSchema }),
  z75.object({ kind: z75.literal("spawn"), uid: EntitySpawnUidSchema })
]);
var EntitySpawnV2Schema = z75.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  owner: SpawnOwnerV2Schema.optional(),
  label: z75.string().optional(),
  activeModes: z75.array(EntityModeUidSchema).optional(),
  stackOrder: z75.array(StackOrderEntryV31Schema).optional()
}).merge(WithDataV1Schema);

// src/models/random-table.v7.schema.ts
import { z as z76 } from "zod";
var RandomTableRowV7Schema = z76.object({
  uid: RandomTableRowUidSchema,
  range: z76.number().default(1),
  content: z76.string(),
  randomTableRefs: z76.record(RandomTableUidSchema).optional()
});
var RandomTableV7Schema = z76.object({
  uid: RandomTableUidSchema,
  title: z76.string(),
  rows: z76.array(RandomTableRowV7Schema).default([]),
  diceFormula: z76.string().optional()
});

// src/models/requirement.v1.schema.ts
import { z as z77 } from "zod";
var ByppFileUrlV1Schema = z77.string().url().refine(
  (url) => {
    try {
      return /\.bypp$/i.test(new URL(url).pathname);
    } catch {
      return false;
    }
  },
  { message: "must be the address of a .bypp file" }
);
var RequirementSourceV1Schema = z77.object({
  byppUrl: ByppFileUrlV1Schema,
  bundleName: z77.string().optional(),
  bundleVersion: z77.string().optional()
});
var RequirementV1Schema = z77.object({
  category: z77.string(),
  uid: z77.string(),
  name: z77.string().optional(),
  from: RequirementSourceV1Schema.optional()
});

// src/models/scene.v2.schema.ts
import { z as z78 } from "zod";
var SceneV2Schema = z78.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.optional(),
  backgroundUid: SceneBackgroundUidSchema.optional(),
  lightPositionX: z78.number().optional(),
  lightPositionY: z78.number().optional(),
  lightPositionZ: z78.number().optional(),
  lightIntensity: z78.number().optional(),
  lightColor: z78.string().optional(),
  useCustomLightPosition: z78.boolean().optional(),
  indoorLight: z78.boolean().optional()
});

// src/models/scene-background.v5.schema.ts
import { z as z82 } from "zod";

// src/models/scene-background.v4.schema.ts
import { z as z81 } from "zod";

// src/models/scene-background.v3.schema.ts
import { z as z80 } from "zod";

// src/models/scene-background.v2.schema.ts
import { z as z79 } from "zod";
var SceneBackgroundBaseV2Schema = z79.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: z79.number().optional()
});
var CustomImageSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV2Schema).extend({
  type: z79.literal("customImage")
});
var CustomVideoSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: z79.literal("customVideo")
});
var SceneBackgroundV2Schema = z79.discriminatedUnion("type", [
  CustomImageSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV2Schema
]);

// src/models/scene-background.v3.schema.ts
var CustomImageSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV3Schema).extend({
  type: z80.literal("customImage")
});
var CustomVideoSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: z80.literal("customVideo")
});
var SceneBackgroundV3Schema = z80.discriminatedUnion("type", [
  CustomImageSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV3Schema
]);

// src/models/scene-background.v4.schema.ts
var CustomImageSceneBackgroundV4Schema = CustomImageSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var CustomVideoSceneBackgroundV4Schema = CustomVideoSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var SceneBackgroundV4Schema = z81.discriminatedUnion("type", [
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
var SceneBackgroundV5Schema = z82.discriminatedUnion("type", [
  CustomImageSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV5Schema
]);

// src/models/scene-map.v5.schema.ts
import { z as z86 } from "zod";

// src/models/scene-map.v4.schema.ts
import { z as z85 } from "zod";

// src/models/scene-map.v3.schema.ts
import { z as z84 } from "zod";

// src/models/scene-map.v2.schema.ts
import { z as z83 } from "zod";
var SceneMapBaseV2Schema = z83.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema,
  sourceFormat: z83.string().optional()
});
var CustomImageSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: z83.literal("customImage")
});
var CustomVideoSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: z83.literal("customVideo")
});
var SceneMapV2Schema = z83.discriminatedUnion("type", [
  CustomImageSceneMapV2Schema,
  CustomVideoSceneMapV2Schema
]);

// src/models/scene-map.v3.schema.ts
var CustomImageSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV3Schema
).extend({
  type: z84.literal("customImage")
});
var CustomVideoSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: z84.literal("customVideo")
});
var SceneMapV3Schema = z84.discriminatedUnion("type", [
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
var SceneMapV4Schema = z85.discriminatedUnion("type", [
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
var SceneMapV5Schema = z86.discriminatedUnion("type", [
  CustomImageSceneMapV5Schema,
  CustomVideoSceneMapV5Schema
]);

// src/models/sheet.v8.schema.ts
import { z as z92 } from "zod";

// src/models/sheet.v5.schema.ts
import { z as z91 } from "zod";

// src/mixins/with-style.v3.schema.ts
import { z as z88 } from "zod";

// src/mixins/with-style.v2.schema.ts
import { z as z87 } from "zod";
var ObjectFitV6Schema = z87.enum([
  "cover",
  "contain",
  "fill",
  "none",
  "scale-down"
]);
var WidgetBackgroundV6Schema = z87.object({
  assetUid: AssetUidSchema,
  objectFit: ObjectFitV6Schema.optional()
});
var StyleV2Schema = z87.object({
  justifyContent: z87.string().optional(),
  alignItems: z87.string().optional(),
  flexDirection: z87.string().optional(),
  lineHeight: z87.number().optional(),
  fontFamilyId: z87.string().optional(),
  fontScale: z87.number().optional(),
  color: z87.string().optional(),
  paddingTop: z87.number().optional(),
  paddingRight: z87.number().optional(),
  paddingBottom: z87.number().optional(),
  paddingLeft: z87.number().optional(),
  // New in v2:
  borderWidth: z87.number().optional(),
  borderStyle: z87.string().optional(),
  borderColor: z87.string().optional(),
  borderRadius: z87.string().optional(),
  background: WidgetBackgroundV6Schema.optional()
}).nullable().optional();
var WithStyleV2Schema = z87.object({
  style: StyleV2Schema
});

// src/mixins/with-style.v3.schema.ts
var StyleV3Schema = StyleV2Schema.unwrap().unwrap().extend({
  rotation: z88.number().optional()
}).nullable().optional();
var WithStyleV3Schema = z88.object({
  style: StyleV3Schema
});

// src/models/sheet.v4.schema.ts
import { z as z90 } from "zod";

// src/models/sheet.v3.schema.ts
import { z as z89 } from "zod";
var SheetV3Schema = z89.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV2Schema).extend({
  name: z89.string().optional(),
  widgetUids: z89.array(WidgetUidSchema).default([]),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/sheet.v4.schema.ts
var SheetV4Schema = SheetV3Schema.extend({
  styles: z90.record(z90.string(), StyleV2Schema).optional()
});

// src/models/sheet.v5.schema.ts
var SheetV5Schema = SheetV4Schema.extend({
  styles: z91.record(z91.string(), StyleV3Schema).optional()
});

// src/models/sheet.v6.schema.ts
var SheetV6Schema = SheetV5Schema.merge(WithImagesUrlsV3Schema);

// src/models/sheet.v7.schema.ts
var SheetV7Schema = SheetV6Schema.merge(WithCreditV1Schema);

// src/models/sheet.v8.schema.ts
var SheetV8Schema = SheetV7Schema.extend({
  height: z92.number().positive().optional()
});

// src/models/sheet.v9.schema.ts
var SheetV9Schema = SheetV8Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);

// src/models/tag.v2.schema.ts
import { z as z93 } from "zod";
var TagV2Schema = z93.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.optional(),
  useAsFolder: z93.boolean().default(false)
});

// src/models/tag.v3.schema.ts
var TagV3Schema = TagV2Schema.merge(WithIconV1Schema);

// src/models/tag-category.v2.schema.ts
var TagCategoryV2Schema = TagCategoryV1Schema.merge(WithIconV1Schema);

// src/models/theme.v25.schema.ts
import { z as z97 } from "zod";

// src/mixins/with-style.v6.schema.ts
import { z as z96 } from "zod";

// src/mixins/with-style.v5.schema.ts
import { z as z95 } from "zod";

// src/mixins/with-style.v4.schema.ts
import { z as z94 } from "zod";
var StyleV4Schema = StyleV3Schema.unwrap().unwrap().extend({
  fontWeight: z94.string().optional(),
  fontStyle: z94.string().optional()
}).nullable().optional();
var WithStyleV4Schema = z94.object({
  style: StyleV4Schema
});

// src/mixins/with-style.v5.schema.ts
var StyleV5Schema = StyleV4Schema.unwrap().unwrap().extend({
  marginTop: z95.number().optional(),
  marginRight: z95.number().optional(),
  marginBottom: z95.number().optional(),
  marginLeft: z95.number().optional(),
  backgroundColor: z95.string().optional(),
  textDecoration: z95.string().optional(),
  backgroundRepeat: z95.boolean().optional()
}).nullable().optional();
var WithStyleV5Schema = z95.object({
  style: StyleV5Schema
});

// src/mixins/with-style.v6.schema.ts
var SideV6Schema = z96.number();
var SidesV6Schema = z96.union([
  SideV6Schema,
  z96.array(SideV6Schema).refine((sides) => sides.length === 2 || sides.length === 4, {
    message: "two values for vertical and horizontal, or four clockwise"
  })
]);
var StyleV6Schema = StyleV5Schema.unwrap().unwrap().extend({
  margin: SidesV6Schema.optional(),
  padding: SidesV6Schema.optional(),
  borderWidth: SidesV6Schema.optional()
}).nullable().optional();
var WithStyleV6Schema = z96.object({
  style: StyleV6Schema
});

// src/models/theme.v25.schema.ts
var ThemeStyleV25Schema = StyleV6Schema.unwrap().unwrap();
var ThemeTagStyleV25Schema = z97.object({
  tagUid: TagUidSchema,
  style: ThemeStyleV25Schema
});
var ThemeV25Schema = z97.object({
  slug: z97.string().optional(),
  elements: z97.record(z97.string(), ThemeStyleV25Schema).default({}),
  tagStyles: z97.array(ThemeTagStyleV25Schema).default([])
});

// src/models/variable.v13.schema.ts
import { z as z99 } from "zod";

// src/models/variable.v12.schema.ts
import { z as z98 } from "zod";
var EntitySpawnRefVariableV12Schema = EntityRefVariableV9Schema.merge(
  VariableLabelV27Schema
).extend({
  type: z98.literal("entitySpawnRef")
});
var VariableV12Schema = z98.discriminatedUnion("type", [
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
var NumberVariableV13Schema = NumberVariableV11Schema.extend({
  maxVariable: VariableUidSchema.nullable().optional()
});
var VariableV13Schema = z99.discriminatedUnion("type", [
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

// src/models/widget.v16.schema.ts
import { z as z108 } from "zod";

// src/models/widget.v15.schema.ts
import { z as z107 } from "zod";

// src/models/widget.v6.schema.ts
import { z as z102 } from "zod";

// src/models/widget.v5.schema.ts
import { z as z101 } from "zod";

// src/models/entity-image-format.v5.schema.ts
import { z as z100 } from "zod";
var ENTITY_IMAGE_RENDITIONS = [
  "original",
  "thumbnail",
  "square",
  "closeup"
];
var EntityImageFormatV5Schema = z100.enum(ENTITY_IMAGE_RENDITIONS);

// src/models/widget.v5.schema.ts
var EntityImageObjectFitV5Schema = z101.enum([
  "contain",
  "cover",
  "fill",
  "none",
  "scale-down"
]);
var WidgetEntityImageV5Schema = WidgetBaseV1Schema.extend({
  type: z101.literal("entityImage"),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional()
});
var WidgetV5Schema = z101.discriminatedUnion("type", [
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
var WidgetV6Schema = z102.discriminatedUnion("type", [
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
import { z as z103 } from "zod";
var WidgetWheelV7Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).extend({
  type: z103.literal("wheel"),
  readingPosition: z103.string().optional(),
  labelOrientation: z103.string().optional(),
  radius: z103.number().optional()
});
var WidgetV7Schema = z103.discriminatedUnion("type", [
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
import { z as z104 } from "zod";
var WithWidgetActionsV8Schema = z104.object({
  actionsVariablesUids: z104.array(VariableUidSchema).optional()
});
var WidgetActionRollV8Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).merge(WithWidgetActionsV8Schema).extend({
  type: z104.literal("actionRoll")
});
var WidgetV8Schema = z104.discriminatedUnion("type", [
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
import { z as z105 } from "zod";
var WidgetActionRollV9Schema = WidgetActionRollV8Schema.merge(WithCreditV1Schema);
var WidgetV9Schema = z105.discriminatedUnion("type", [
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
import { z as z106 } from "zod";
var WidgetEntityGridV14Schema = WidgetBaseV1Schema.extend({
  type: z106.literal("entityGrid"),
  gapX: z106.number().optional(),
  gapY: z106.number().optional(),
  imageWidth: z106.number().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV14Schema = z106.discriminatedUnion("type", [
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
var PipsLayoutV15Schema = z107.enum(["wrap", "path"]);
var WidgetPipsV15Schema = WidgetPipsV6Schema.extend({
  layout: PipsLayoutV15Schema.optional(),
  curve: z107.number().optional(),
  startAngle: z107.number().optional(),
  closed: z107.boolean().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV15Schema = z107.discriminatedUnion("type", [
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
var WidgetV16Schema = z108.discriminatedUnion("type", [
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

// src/schemas/bypp.v4.schema.ts
import { z as z112 } from "zod";

// src/models/dialect.v2.schema.ts
import { z as z109 } from "zod";
var DialectFontV2Schema = z109.object({
  fontFamily: z109.string(),
  fontUrl: z109.string().url()
});
var DialectV2Schema = z109.object({
  uid: DialectUidSchema,
  name: z109.string(),
  font: DialectFontV2Schema,
  order: z109.number().optional(),
  spokenByEntitiesUids: z109.array(EntityUidSchema).default([])
});

// src/models/entity.v2.schema.ts
import { z as z110 } from "zod";
var EntityBaseV2Schema = z110.object({
  uid: EntityUidSchema,
  displayName: z110.string().optional(),
  description: z110.string().optional(),
  tagsUid: z110.array(TagUidSchema).default([]),
  sheetOverrides: z110.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV2Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV2Schema = EntityBaseV2Schema.extend({
  type: z110.literal("character")
});
var CreatureEntityV2Schema = EntityBaseV2Schema.extend({
  type: z110.literal("creature")
});
var GroupEntityV2Schema = EntityBaseV2Schema.extend({
  type: z110.literal("group"),
  ranks: z110.array(GroupRankV1Schema).default([]),
  charactersUids: z110.array(EntityUidSchema).default([])
});
var PlaceEntityV2Schema = EntityBaseV2Schema.merge(
  WithScenesV2Schema
).extend({ type: z110.literal("place") });
var ItemEntityV2Schema = EntityBaseV2Schema.extend({
  type: z110.literal("item")
});
var NoteEntityV2Schema = EntityBaseV2Schema.extend({
  type: z110.literal("note")
});
var AbilityEntityV2Schema = EntityBaseV2Schema.extend({
  type: z110.literal("ability")
});
var StoryEntityV2Schema = EntityBaseV2Schema.extend({
  type: z110.literal("story")
});
var EventEntityV2Schema = EntityBaseV2Schema.extend({
  type: z110.literal("event")
});
var EntityV2Schema = z110.discriminatedUnion("type", [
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
import { z as z111 } from "zod";
var RandomTableRowV2Schema = z111.object({
  uid: RandomTableRowUidSchema,
  range: z111.number().default(1),
  content: z111.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV2Schema = z111.object({
  uid: RandomTableUidSchema,
  title: z111.string(),
  rows: z111.array(RandomTableRowV2Schema).default([])
});

// src/schemas/bypp.v4.schema.ts
var ParentAttributionV4Schema = z112.object({
  bundleName: z112.string().min(1),
  authorName: z112.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: z112.string().url().optional()
});
var BeyondPaperV4Schema = z112.object({
  // Format metadata
  version: z112.literal(4),
  format: z112.literal("bypp"),
  // Bundle metadata
  name: z112.string(),
  exportedAt: z112.string(),
  bundleVersion: z112.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z112.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z112.array(z112.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z112.array(DialectV2Schema).default([]),
  entities: z112.array(EntityV2Schema).default([]),
  pages: z112.array(PageV1Schema).default([]),
  chunks: z112.array(ChunkV2Schema).default([]),
  datasets: z112.array(DatasetV2Schema).default([]),
  variables: z112.array(VariableV2Schema).default([]),
  widgets: z112.array(WidgetV1Schema).default([]),
  sheets: z112.array(SheetV3Schema).default([]),
  dataTables: z112.array(DataTableV3Schema).default([]),
  randomTables: z112.array(RandomTableV2Schema).default([]),
  tags: z112.array(TagV2Schema).default([]),
  tagCategories: z112.array(TagCategoryV1Schema).default([]),
  scenes: z112.array(SceneV2Schema).default([]),
  sceneMaps: z112.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z112.array(SceneBackgroundV2Schema).default([]),
  assets: z112.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v33.schema.ts
var BeyondPaperV33Schema = z113.object({
  // Format metadata
  version: z113.literal(33),
  format: z113.literal("bypp"),
  // Bundle metadata
  name: z113.string(),
  exportedAt: z113.string(),
  bundleVersion: z113.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z113.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z113.array(z113.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z113.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z113.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z113.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z113.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z113.array(EntitySubtypeV30Schema).default([]),
  entities: z113.array(EntityV9Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z113.array(EntitySpawnV2Schema).default([]),
  pages: z113.array(PageV1Schema).default([]),
  chunks: z113.array(ChunkV12Schema).default([]),
  datasets: z113.array(DatasetV4Schema).default([]),
  variables: z113.array(VariableV13Schema).default([]),
  widgets: z113.array(WidgetV16Schema).default([]),
  sheets: z113.array(SheetV9Schema).default([]),
  dataTables: z113.array(DataTableV4Schema).default([]),
  randomTables: z113.array(RandomTableV7Schema).default([]),
  tags: z113.array(TagV3Schema).default([]),
  tagCategories: z113.array(TagCategoryV2Schema).default([]),
  scenes: z113.array(SceneV2Schema).default([]),
  sceneMaps: z113.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z113.array(SceneBackgroundV5Schema).default([]),
  assets: z113.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v1.schema.ts
import { z as z114 } from "zod";
var BeyondPaperV1Schema = z114.object({
  // Format metadata
  version: z114.literal(1),
  format: z114.literal("bypp"),
  // Bundle metadata
  name: z114.string(),
  exportedAt: z114.string(),
  bundleVersion: z114.string(),
  // Content
  dialects: z114.array(DialectV1Schema),
  entities: z114.array(EntityV1Schema),
  pages: z114.array(PageV1Schema),
  chunks: z114.array(ChunkV1Schema),
  datasets: z114.array(DatasetV1Schema),
  variables: z114.array(VariableV1Schema),
  widgets: z114.array(WidgetV1Schema),
  randomTables: z114.array(RandomTableV1Schema),
  tags: z114.array(TagV1Schema),
  tagCategories: z114.array(TagCategoryV1Schema),
  scenes: z114.array(SceneV1Schema),
  sceneMaps: z114.array(SceneMapV1Schema),
  sceneBackgrounds: z114.array(SceneBackgroundV1Schema),
  assets: z114.array(AssetV1Schema)
});

// src/schemas/bypp.v2.schema.ts
import { z as z115 } from "zod";
var BeyondPaperV2Schema = z115.object({
  // Format metadata
  version: z115.literal(2),
  format: z115.literal("bypp"),
  // Bundle metadata
  name: z115.string(),
  exportedAt: z115.string(),
  bundleVersion: z115.string(),
  // Content
  dialects: z115.array(DialectV1Schema),
  entities: z115.array(EntityV1Schema),
  pages: z115.array(PageV1Schema),
  chunks: z115.array(ChunkV1Schema),
  datasets: z115.array(DatasetV1Schema),
  variables: z115.array(VariableV2Schema),
  widgets: z115.array(WidgetV1Schema),
  sheets: z115.array(SheetV2Schema),
  dataTables: z115.array(DataTableV2Schema),
  randomTables: z115.array(RandomTableV1Schema),
  tags: z115.array(TagV1Schema),
  tagCategories: z115.array(TagCategoryV1Schema),
  scenes: z115.array(SceneV1Schema),
  sceneMaps: z115.array(SceneMapV1Schema),
  sceneBackgrounds: z115.array(SceneBackgroundV1Schema),
  assets: z115.array(AssetV1Schema)
});

// src/schemas/bypp.v5.schema.ts
import { z as z116 } from "zod";
var BeyondPaperV5Schema = z116.object({
  // Format metadata
  version: z116.literal(5),
  format: z116.literal("bypp"),
  // Bundle metadata
  name: z116.string(),
  exportedAt: z116.string(),
  bundleVersion: z116.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z116.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z116.array(z116.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z116.array(DialectV2Schema).default([]),
  entities: z116.array(EntityV2Schema).default([]),
  pages: z116.array(PageV1Schema).default([]),
  chunks: z116.array(ChunkV2Schema).default([]),
  datasets: z116.array(DatasetV2Schema).default([]),
  variables: z116.array(VariableV5Schema).default([]),
  widgets: z116.array(WidgetV5Schema).default([]),
  sheets: z116.array(SheetV3Schema).default([]),
  dataTables: z116.array(DataTableV3Schema).default([]),
  randomTables: z116.array(RandomTableV2Schema).default([]),
  tags: z116.array(TagV2Schema).default([]),
  tagCategories: z116.array(TagCategoryV1Schema).default([]),
  scenes: z116.array(SceneV2Schema).default([]),
  sceneMaps: z116.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z116.array(SceneBackgroundV2Schema).default([]),
  assets: z116.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v6.schema.ts
import { z as z117 } from "zod";
var BeyondPaperV6Schema = z117.object({
  // Format metadata
  version: z117.literal(6),
  format: z117.literal("bypp"),
  // Bundle metadata
  name: z117.string(),
  exportedAt: z117.string(),
  bundleVersion: z117.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z117.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z117.array(z117.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z117.array(DialectV2Schema).default([]),
  entities: z117.array(EntityV2Schema).default([]),
  pages: z117.array(PageV1Schema).default([]),
  chunks: z117.array(ChunkV2Schema).default([]),
  datasets: z117.array(DatasetV2Schema).default([]),
  variables: z117.array(VariableV6Schema).default([]),
  widgets: z117.array(WidgetV5Schema).default([]),
  sheets: z117.array(SheetV3Schema).default([]),
  dataTables: z117.array(DataTableV3Schema).default([]),
  randomTables: z117.array(RandomTableV2Schema).default([]),
  tags: z117.array(TagV2Schema).default([]),
  tagCategories: z117.array(TagCategoryV1Schema).default([]),
  scenes: z117.array(SceneV2Schema).default([]),
  sceneMaps: z117.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z117.array(SceneBackgroundV2Schema).default([]),
  assets: z117.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v7.schema.ts
import { z as z118 } from "zod";
var BeyondPaperV7Schema = z118.object({
  // Format metadata
  version: z118.literal(7),
  format: z118.literal("bypp"),
  // Bundle metadata
  name: z118.string(),
  exportedAt: z118.string(),
  bundleVersion: z118.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z118.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z118.array(z118.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z118.array(DialectV2Schema).default([]),
  entities: z118.array(EntityV2Schema).default([]),
  pages: z118.array(PageV1Schema).default([]),
  chunks: z118.array(ChunkV2Schema).default([]),
  datasets: z118.array(DatasetV2Schema).default([]),
  variables: z118.array(VariableV6Schema).default([]),
  widgets: z118.array(WidgetV5Schema).default([]),
  sheets: z118.array(SheetV3Schema).default([]),
  dataTables: z118.array(DataTableV3Schema).default([]),
  randomTables: z118.array(RandomTableV7Schema).default([]),
  tags: z118.array(TagV2Schema).default([]),
  tagCategories: z118.array(TagCategoryV1Schema).default([]),
  scenes: z118.array(SceneV2Schema).default([]),
  sceneMaps: z118.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z118.array(SceneBackgroundV2Schema).default([]),
  assets: z118.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v8.schema.ts
import { z as z119 } from "zod";
var BeyondPaperV8Schema = z119.object({
  // Format metadata
  version: z119.literal(8),
  format: z119.literal("bypp"),
  // Bundle metadata
  name: z119.string(),
  exportedAt: z119.string(),
  bundleVersion: z119.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z119.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z119.array(z119.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z119.array(DialectV2Schema).default([]),
  entities: z119.array(EntityV2Schema).default([]),
  pages: z119.array(PageV1Schema).default([]),
  chunks: z119.array(ChunkV2Schema).default([]),
  datasets: z119.array(DatasetV2Schema).default([]),
  variables: z119.array(VariableV6Schema).default([]),
  widgets: z119.array(WidgetV6Schema).default([]),
  sheets: z119.array(SheetV4Schema).default([]),
  dataTables: z119.array(DataTableV3Schema).default([]),
  randomTables: z119.array(RandomTableV7Schema).default([]),
  tags: z119.array(TagV2Schema).default([]),
  tagCategories: z119.array(TagCategoryV1Schema).default([]),
  scenes: z119.array(SceneV2Schema).default([]),
  sceneMaps: z119.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z119.array(SceneBackgroundV2Schema).default([]),
  assets: z119.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v9.schema.ts
import { z as z120 } from "zod";
var BeyondPaperV9Schema = z120.object({
  // Format metadata
  version: z120.literal(9),
  format: z120.literal("bypp"),
  // Bundle metadata
  name: z120.string(),
  exportedAt: z120.string(),
  bundleVersion: z120.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z120.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z120.array(z120.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z120.array(DialectV2Schema).default([]),
  entities: z120.array(EntityV2Schema).default([]),
  pages: z120.array(PageV1Schema).default([]),
  chunks: z120.array(ChunkV2Schema).default([]),
  datasets: z120.array(DatasetV2Schema).default([]),
  variables: z120.array(VariableV7Schema).default([]),
  widgets: z120.array(WidgetV7Schema).default([]),
  sheets: z120.array(SheetV5Schema).default([]),
  dataTables: z120.array(DataTableV3Schema).default([]),
  randomTables: z120.array(RandomTableV7Schema).default([]),
  tags: z120.array(TagV2Schema).default([]),
  tagCategories: z120.array(TagCategoryV1Schema).default([]),
  scenes: z120.array(SceneV2Schema).default([]),
  sceneMaps: z120.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z120.array(SceneBackgroundV2Schema).default([]),
  assets: z120.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v10.schema.ts
import { z as z121 } from "zod";
var BeyondPaperV10Schema = z121.object({
  // Format metadata
  version: z121.literal(10),
  format: z121.literal("bypp"),
  // Bundle metadata
  name: z121.string(),
  exportedAt: z121.string(),
  bundleVersion: z121.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z121.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z121.array(z121.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z121.array(DialectV2Schema).default([]),
  entities: z121.array(EntityV3Schema).default([]),
  pages: z121.array(PageV1Schema).default([]),
  chunks: z121.array(ChunkV2Schema).default([]),
  datasets: z121.array(DatasetV2Schema).default([]),
  variables: z121.array(VariableV7Schema).default([]),
  widgets: z121.array(WidgetV7Schema).default([]),
  sheets: z121.array(SheetV6Schema).default([]),
  dataTables: z121.array(DataTableV3Schema).default([]),
  randomTables: z121.array(RandomTableV7Schema).default([]),
  tags: z121.array(TagV2Schema).default([]),
  tagCategories: z121.array(TagCategoryV1Schema).default([]),
  scenes: z121.array(SceneV2Schema).default([]),
  sceneMaps: z121.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z121.array(SceneBackgroundV3Schema).default([]),
  assets: z121.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v11.schema.ts
import { z as z122 } from "zod";
var BeyondPaperV11Schema = z122.object({
  // Format metadata
  version: z122.literal(11),
  format: z122.literal("bypp"),
  // Bundle metadata
  name: z122.string(),
  exportedAt: z122.string(),
  bundleVersion: z122.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z122.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z122.array(z122.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z122.array(DialectV2Schema).default([]),
  entities: z122.array(EntityV3Schema).default([]),
  pages: z122.array(PageV1Schema).default([]),
  chunks: z122.array(ChunkV11Schema).default([]),
  datasets: z122.array(DatasetV2Schema).default([]),
  variables: z122.array(VariableV7Schema).default([]),
  widgets: z122.array(WidgetV7Schema).default([]),
  sheets: z122.array(SheetV6Schema).default([]),
  dataTables: z122.array(DataTableV3Schema).default([]),
  randomTables: z122.array(RandomTableV7Schema).default([]),
  tags: z122.array(TagV2Schema).default([]),
  tagCategories: z122.array(TagCategoryV1Schema).default([]),
  scenes: z122.array(SceneV2Schema).default([]),
  sceneMaps: z122.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z122.array(SceneBackgroundV3Schema).default([]),
  assets: z122.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v12.schema.ts
import { z as z123 } from "zod";
var BeyondPaperV12Schema = z123.object({
  // Format metadata
  version: z123.literal(12),
  format: z123.literal("bypp"),
  // Bundle metadata
  name: z123.string(),
  exportedAt: z123.string(),
  bundleVersion: z123.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z123.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z123.array(z123.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z123.array(DialectV2Schema).default([]),
  entities: z123.array(EntityV3Schema).default([]),
  pages: z123.array(PageV1Schema).default([]),
  chunks: z123.array(ChunkV11Schema).default([]),
  datasets: z123.array(DatasetV2Schema).default([]),
  variables: z123.array(VariableV7Schema).default([]),
  widgets: z123.array(WidgetV8Schema).default([]),
  sheets: z123.array(SheetV6Schema).default([]),
  dataTables: z123.array(DataTableV3Schema).default([]),
  randomTables: z123.array(RandomTableV7Schema).default([]),
  tags: z123.array(TagV2Schema).default([]),
  tagCategories: z123.array(TagCategoryV1Schema).default([]),
  scenes: z123.array(SceneV2Schema).default([]),
  sceneMaps: z123.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z123.array(SceneBackgroundV3Schema).default([]),
  assets: z123.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v13.schema.ts
import { z as z124 } from "zod";
var BeyondPaperV13Schema = z124.object({
  // Format metadata
  version: z124.literal(13),
  format: z124.literal("bypp"),
  // Bundle metadata
  name: z124.string(),
  exportedAt: z124.string(),
  bundleVersion: z124.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z124.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z124.array(z124.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z124.array(DialectV2Schema).default([]),
  entities: z124.array(EntityV4Schema).default([]),
  pages: z124.array(PageV1Schema).default([]),
  chunks: z124.array(ChunkV11Schema).default([]),
  datasets: z124.array(DatasetV2Schema).default([]),
  variables: z124.array(VariableV7Schema).default([]),
  widgets: z124.array(WidgetV9Schema).default([]),
  sheets: z124.array(SheetV7Schema).default([]),
  dataTables: z124.array(DataTableV3Schema).default([]),
  randomTables: z124.array(RandomTableV7Schema).default([]),
  tags: z124.array(TagV2Schema).default([]),
  tagCategories: z124.array(TagCategoryV1Schema).default([]),
  scenes: z124.array(SceneV2Schema).default([]),
  sceneMaps: z124.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z124.array(SceneBackgroundV4Schema).default([]),
  assets: z124.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v14.schema.ts
import { z as z125 } from "zod";

// src/models/bundle-image.v14.schema.ts
var BundleImageV14Schema = WithImagesUrlsV3Schema.merge(WithCreditV1Schema);

// src/schemas/bypp.v14.schema.ts
var BeyondPaperV14Schema = z125.object({
  // Format metadata
  version: z125.literal(14),
  format: z125.literal("bypp"),
  // Bundle metadata
  name: z125.string(),
  exportedAt: z125.string(),
  bundleVersion: z125.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z125.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z125.array(z125.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z125.array(DialectV2Schema).default([]),
  entities: z125.array(EntityV4Schema).default([]),
  pages: z125.array(PageV1Schema).default([]),
  chunks: z125.array(ChunkV11Schema).default([]),
  datasets: z125.array(DatasetV2Schema).default([]),
  variables: z125.array(VariableV7Schema).default([]),
  widgets: z125.array(WidgetV9Schema).default([]),
  sheets: z125.array(SheetV7Schema).default([]),
  dataTables: z125.array(DataTableV3Schema).default([]),
  randomTables: z125.array(RandomTableV7Schema).default([]),
  tags: z125.array(TagV2Schema).default([]),
  tagCategories: z125.array(TagCategoryV1Schema).default([]),
  scenes: z125.array(SceneV2Schema).default([]),
  sceneMaps: z125.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z125.array(SceneBackgroundV4Schema).default([]),
  assets: z125.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v15.schema.ts
import { z as z126 } from "zod";
var BeyondPaperV15Schema = z126.object({
  // Format metadata
  version: z126.literal(15),
  format: z126.literal("bypp"),
  // Bundle metadata
  name: z126.string(),
  exportedAt: z126.string(),
  bundleVersion: z126.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z126.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z126.array(z126.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z126.array(DialectV3Schema).default([]),
  entities: z126.array(EntityV4Schema).default([]),
  pages: z126.array(PageV1Schema).default([]),
  chunks: z126.array(ChunkV11Schema).default([]),
  datasets: z126.array(DatasetV2Schema).default([]),
  variables: z126.array(VariableV7Schema).default([]),
  widgets: z126.array(WidgetV9Schema).default([]),
  sheets: z126.array(SheetV7Schema).default([]),
  dataTables: z126.array(DataTableV3Schema).default([]),
  randomTables: z126.array(RandomTableV7Schema).default([]),
  tags: z126.array(TagV2Schema).default([]),
  tagCategories: z126.array(TagCategoryV1Schema).default([]),
  scenes: z126.array(SceneV2Schema).default([]),
  sceneMaps: z126.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z126.array(SceneBackgroundV4Schema).default([]),
  assets: z126.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v16.schema.ts
import { z as z127 } from "zod";
var BeyondPaperV16Schema = z127.object({
  // Format metadata
  version: z127.literal(16),
  format: z127.literal("bypp"),
  // Bundle metadata
  name: z127.string(),
  exportedAt: z127.string(),
  bundleVersion: z127.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z127.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z127.array(z127.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z127.array(DialectV3Schema).default([]),
  entities: z127.array(EntityV4Schema).default([]),
  pages: z127.array(PageV1Schema).default([]),
  chunks: z127.array(ChunkV11Schema).default([]),
  datasets: z127.array(DatasetV2Schema).default([]),
  variables: z127.array(VariableV8Schema).default([]),
  widgets: z127.array(WidgetV9Schema).default([]),
  sheets: z127.array(SheetV7Schema).default([]),
  dataTables: z127.array(DataTableV3Schema).default([]),
  randomTables: z127.array(RandomTableV7Schema).default([]),
  tags: z127.array(TagV2Schema).default([]),
  tagCategories: z127.array(TagCategoryV1Schema).default([]),
  scenes: z127.array(SceneV2Schema).default([]),
  sceneMaps: z127.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z127.array(SceneBackgroundV4Schema).default([]),
  assets: z127.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v17.schema.ts
import { z as z128 } from "zod";
var BeyondPaperV17Schema = z128.object({
  // Format metadata
  version: z128.literal(17),
  format: z128.literal("bypp"),
  // Bundle metadata
  name: z128.string(),
  exportedAt: z128.string(),
  bundleVersion: z128.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z128.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z128.array(z128.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z128.array(DialectV3Schema).default([]),
  entities: z128.array(EntityV4Schema).default([]),
  pages: z128.array(PageV1Schema).default([]),
  chunks: z128.array(ChunkV11Schema).default([]),
  datasets: z128.array(DatasetV2Schema).default([]),
  variables: z128.array(VariableV8Schema).default([]),
  widgets: z128.array(WidgetV9Schema).default([]),
  sheets: z128.array(SheetV7Schema).default([]),
  dataTables: z128.array(DataTableV3Schema).default([]),
  randomTables: z128.array(RandomTableV7Schema).default([]),
  tags: z128.array(TagV3Schema).default([]),
  tagCategories: z128.array(TagCategoryV2Schema).default([]),
  scenes: z128.array(SceneV2Schema).default([]),
  sceneMaps: z128.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z128.array(SceneBackgroundV4Schema).default([]),
  assets: z128.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v18.schema.ts
import { z as z129 } from "zod";
var BeyondPaperV18Schema = z129.object({
  // Format metadata
  version: z129.literal(18),
  format: z129.literal("bypp"),
  // Bundle metadata
  name: z129.string(),
  exportedAt: z129.string(),
  bundleVersion: z129.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z129.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z129.array(z129.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z129.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z129.array(DialectV3Schema).default([]),
  entities: z129.array(EntityV4Schema).default([]),
  pages: z129.array(PageV1Schema).default([]),
  chunks: z129.array(ChunkV11Schema).default([]),
  datasets: z129.array(DatasetV2Schema).default([]),
  variables: z129.array(VariableV8Schema).default([]),
  widgets: z129.array(WidgetV9Schema).default([]),
  sheets: z129.array(SheetV7Schema).default([]),
  dataTables: z129.array(DataTableV3Schema).default([]),
  randomTables: z129.array(RandomTableV7Schema).default([]),
  tags: z129.array(TagV3Schema).default([]),
  tagCategories: z129.array(TagCategoryV2Schema).default([]),
  scenes: z129.array(SceneV2Schema).default([]),
  sceneMaps: z129.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z129.array(SceneBackgroundV4Schema).default([]),
  assets: z129.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v19.schema.ts
import { z as z131 } from "zod";

// src/models/widget.v10.schema.ts
import { z as z130 } from "zod";
var WidgetEntityGridV10Schema = WidgetBaseV1Schema.extend({
  type: z130.literal("entityGrid"),
  gapX: z130.number().optional(),
  gapY: z130.number().optional(),
  listOptionStyle: z130.string().optional(),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional(),
  imageWidth: z130.number().optional(),
  imageHeight: z130.number().optional()
}).merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV10Schema = z130.discriminatedUnion("type", [
  ...WidgetV9Schema.options,
  WidgetEntityGridV10Schema
]);

// src/schemas/bypp.v19.schema.ts
var BeyondPaperV19Schema = z131.object({
  // Format metadata
  version: z131.literal(19),
  format: z131.literal("bypp"),
  // Bundle metadata
  name: z131.string(),
  exportedAt: z131.string(),
  bundleVersion: z131.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z131.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z131.array(z131.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z131.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z131.array(DialectV3Schema).default([]),
  entities: z131.array(EntityV4Schema).default([]),
  pages: z131.array(PageV1Schema).default([]),
  chunks: z131.array(ChunkV11Schema).default([]),
  datasets: z131.array(DatasetV2Schema).default([]),
  variables: z131.array(VariableV9Schema).default([]),
  widgets: z131.array(WidgetV10Schema).default([]),
  sheets: z131.array(SheetV7Schema).default([]),
  dataTables: z131.array(DataTableV3Schema).default([]),
  randomTables: z131.array(RandomTableV7Schema).default([]),
  tags: z131.array(TagV3Schema).default([]),
  tagCategories: z131.array(TagCategoryV2Schema).default([]),
  scenes: z131.array(SceneV2Schema).default([]),
  sceneMaps: z131.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z131.array(SceneBackgroundV4Schema).default([]),
  assets: z131.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v20.schema.ts
import { z as z134 } from "zod";

// src/models/entity.v5.schema.ts
import { z as z133 } from "zod";

// src/models/entity-action.v1.schema.ts
import { z as z132 } from "zod";
var EntityActionV1Schema = z132.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: z132.number().nullable().optional(),
  type: z132.literal("roll"),
  diceFormula: z132.string().optional()
});

// src/models/entity.v5.schema.ts
var EntityBaseV5Schema = EntityBaseV4Schema.extend({
  actions: z133.array(EntityActionV1Schema).default([])
});
var CharacterEntityV5Schema = EntityBaseV5Schema.extend({
  type: z133.literal("character")
});
var CreatureEntityV5Schema = EntityBaseV5Schema.extend({
  type: z133.literal("creature")
});
var GroupEntityV5Schema = EntityBaseV5Schema.extend({
  type: z133.literal("group"),
  ranks: z133.array(GroupRankV1Schema).default([]),
  charactersUids: z133.array(EntityUidSchema).default([])
});
var PlaceEntityV5Schema = EntityBaseV5Schema.merge(
  WithScenesV2Schema
).extend({ type: z133.literal("place") });
var ItemEntityV5Schema = EntityBaseV5Schema.extend({
  type: z133.literal("item")
});
var NoteEntityV5Schema = EntityBaseV5Schema.extend({
  type: z133.literal("note")
});
var AbilityEntityV5Schema = EntityBaseV5Schema.extend({
  type: z133.literal("ability")
});
var StoryEntityV5Schema = EntityBaseV5Schema.extend({
  type: z133.literal("story")
});
var EventEntityV5Schema = EntityBaseV5Schema.extend({
  type: z133.literal("event")
});
var EntityV5Schema = z133.discriminatedUnion("type", [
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
var BeyondPaperV20Schema = z134.object({
  // Format metadata
  version: z134.literal(20),
  format: z134.literal("bypp"),
  // Bundle metadata
  name: z134.string(),
  exportedAt: z134.string(),
  bundleVersion: z134.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z134.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z134.array(z134.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z134.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z134.array(DialectV3Schema).default([]),
  entities: z134.array(EntityV5Schema).default([]),
  pages: z134.array(PageV1Schema).default([]),
  chunks: z134.array(ChunkV11Schema).default([]),
  datasets: z134.array(DatasetV2Schema).default([]),
  variables: z134.array(VariableV9Schema).default([]),
  widgets: z134.array(WidgetV10Schema).default([]),
  sheets: z134.array(SheetV7Schema).default([]),
  dataTables: z134.array(DataTableV3Schema).default([]),
  randomTables: z134.array(RandomTableV7Schema).default([]),
  tags: z134.array(TagV3Schema).default([]),
  tagCategories: z134.array(TagCategoryV2Schema).default([]),
  scenes: z134.array(SceneV2Schema).default([]),
  sceneMaps: z134.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z134.array(SceneBackgroundV4Schema).default([]),
  assets: z134.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v21.schema.ts
import { z as z135 } from "zod";
var BeyondPaperV21Schema = z135.object({
  // Format metadata
  version: z135.literal(21),
  format: z135.literal("bypp"),
  // Bundle metadata
  name: z135.string(),
  exportedAt: z135.string(),
  bundleVersion: z135.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z135.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z135.array(z135.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z135.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z135.array(DialectV3Schema).default([]),
  entities: z135.array(EntityV5Schema).default([]),
  pages: z135.array(PageV1Schema).default([]),
  chunks: z135.array(ChunkV12Schema).default([]),
  datasets: z135.array(DatasetV2Schema).default([]),
  variables: z135.array(VariableV9Schema).default([]),
  widgets: z135.array(WidgetV10Schema).default([]),
  sheets: z135.array(SheetV7Schema).default([]),
  dataTables: z135.array(DataTableV3Schema).default([]),
  randomTables: z135.array(RandomTableV7Schema).default([]),
  tags: z135.array(TagV3Schema).default([]),
  tagCategories: z135.array(TagCategoryV2Schema).default([]),
  scenes: z135.array(SceneV2Schema).default([]),
  sceneMaps: z135.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z135.array(SceneBackgroundV4Schema).default([]),
  assets: z135.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v22.schema.ts
import { z as z137 } from "zod";

// src/models/widget.v11.schema.ts
import { z as z136 } from "zod";
var WidgetV11Schema = z136.discriminatedUnion("type", [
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
var BeyondPaperV22Schema = z137.object({
  // Format metadata
  version: z137.literal(22),
  format: z137.literal("bypp"),
  // Bundle metadata
  name: z137.string(),
  exportedAt: z137.string(),
  bundleVersion: z137.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z137.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z137.array(z137.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z137.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z137.array(DialectV3Schema).default([]),
  entities: z137.array(EntityV5Schema).default([]),
  pages: z137.array(PageV1Schema).default([]),
  chunks: z137.array(ChunkV12Schema).default([]),
  datasets: z137.array(DatasetV2Schema).default([]),
  variables: z137.array(VariableV9Schema).default([]),
  widgets: z137.array(WidgetV11Schema).default([]),
  sheets: z137.array(SheetV7Schema).default([]),
  dataTables: z137.array(DataTableV3Schema).default([]),
  randomTables: z137.array(RandomTableV7Schema).default([]),
  tags: z137.array(TagV3Schema).default([]),
  tagCategories: z137.array(TagCategoryV2Schema).default([]),
  scenes: z137.array(SceneV2Schema).default([]),
  sceneMaps: z137.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z137.array(SceneBackgroundV4Schema).default([]),
  assets: z137.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v23.schema.ts
import { z as z139 } from "zod";

// src/models/widget.v12.schema.ts
import { z as z138 } from "zod";
var WidgetV12Schema = z138.discriminatedUnion("type", [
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
var BeyondPaperV23Schema = z139.object({
  // Format metadata
  version: z139.literal(23),
  format: z139.literal("bypp"),
  // Bundle metadata
  name: z139.string(),
  exportedAt: z139.string(),
  bundleVersion: z139.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z139.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z139.array(z139.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z139.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z139.array(DialectV3Schema).default([]),
  entities: z139.array(EntityV5Schema).default([]),
  pages: z139.array(PageV1Schema).default([]),
  chunks: z139.array(ChunkV12Schema).default([]),
  datasets: z139.array(DatasetV2Schema).default([]),
  variables: z139.array(VariableV9Schema).default([]),
  widgets: z139.array(WidgetV12Schema).default([]),
  sheets: z139.array(SheetV7Schema).default([]),
  dataTables: z139.array(DataTableV3Schema).default([]),
  randomTables: z139.array(RandomTableV7Schema).default([]),
  tags: z139.array(TagV3Schema).default([]),
  tagCategories: z139.array(TagCategoryV2Schema).default([]),
  scenes: z139.array(SceneV2Schema).default([]),
  sceneMaps: z139.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z139.array(SceneBackgroundV4Schema).default([]),
  assets: z139.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v24.schema.ts
import { z as z141 } from "zod";

// src/models/widget.v13.schema.ts
import { z as z140 } from "zod";
var WidgetV13Schema = z140.discriminatedUnion("type", [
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
var BeyondPaperV24Schema = z141.object({
  // Format metadata
  version: z141.literal(24),
  format: z141.literal("bypp"),
  // Bundle metadata
  name: z141.string(),
  exportedAt: z141.string(),
  bundleVersion: z141.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z141.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z141.array(z141.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z141.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z141.array(DialectV3Schema).default([]),
  entities: z141.array(EntityV5Schema).default([]),
  pages: z141.array(PageV1Schema).default([]),
  chunks: z141.array(ChunkV12Schema).default([]),
  datasets: z141.array(DatasetV2Schema).default([]),
  variables: z141.array(VariableV9Schema).default([]),
  widgets: z141.array(WidgetV13Schema).default([]),
  sheets: z141.array(SheetV7Schema).default([]),
  dataTables: z141.array(DataTableV3Schema).default([]),
  randomTables: z141.array(RandomTableV7Schema).default([]),
  tags: z141.array(TagV3Schema).default([]),
  tagCategories: z141.array(TagCategoryV2Schema).default([]),
  scenes: z141.array(SceneV2Schema).default([]),
  sceneMaps: z141.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z141.array(SceneBackgroundV4Schema).default([]),
  assets: z141.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v25.schema.ts
import { z as z142 } from "zod";
var BeyondPaperV25Schema = z142.object({
  // Format metadata
  version: z142.literal(25),
  format: z142.literal("bypp"),
  // Bundle metadata
  name: z142.string(),
  exportedAt: z142.string(),
  bundleVersion: z142.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z142.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z142.array(z142.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z142.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25: a document that says nothing here is
  // painted by whatever surrounds it, which is what they all were.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z142.array(DialectV3Schema).default([]),
  entities: z142.array(EntityV5Schema).default([]),
  pages: z142.array(PageV1Schema).default([]),
  chunks: z142.array(ChunkV12Schema).default([]),
  datasets: z142.array(DatasetV2Schema).default([]),
  variables: z142.array(VariableV9Schema).default([]),
  widgets: z142.array(WidgetV13Schema).default([]),
  sheets: z142.array(SheetV7Schema).default([]),
  dataTables: z142.array(DataTableV3Schema).default([]),
  randomTables: z142.array(RandomTableV7Schema).default([]),
  tags: z142.array(TagV3Schema).default([]),
  tagCategories: z142.array(TagCategoryV2Schema).default([]),
  scenes: z142.array(SceneV2Schema).default([]),
  sceneMaps: z142.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z142.array(SceneBackgroundV4Schema).default([]),
  assets: z142.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v26.schema.ts
import { z as z143 } from "zod";
var BeyondPaperV26Schema = z143.object({
  // Format metadata
  version: z143.literal(26),
  format: z143.literal("bypp"),
  // Bundle metadata
  name: z143.string(),
  exportedAt: z143.string(),
  bundleVersion: z143.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z143.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z143.array(z143.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z143.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z143.array(DialectV3Schema).default([]),
  entities: z143.array(EntityV6Schema).default([]),
  pages: z143.array(PageV1Schema).default([]),
  chunks: z143.array(ChunkV12Schema).default([]),
  datasets: z143.array(DatasetV2Schema).default([]),
  variables: z143.array(VariableV10Schema).default([]),
  widgets: z143.array(WidgetV13Schema).default([]),
  sheets: z143.array(SheetV7Schema).default([]),
  dataTables: z143.array(DataTableV3Schema).default([]),
  randomTables: z143.array(RandomTableV7Schema).default([]),
  tags: z143.array(TagV3Schema).default([]),
  tagCategories: z143.array(TagCategoryV2Schema).default([]),
  scenes: z143.array(SceneV2Schema).default([]),
  sceneMaps: z143.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z143.array(SceneBackgroundV4Schema).default([]),
  assets: z143.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v27.schema.ts
import { z as z144 } from "zod";
var BeyondPaperV27Schema = z144.object({
  // Format metadata
  version: z144.literal(27),
  format: z144.literal("bypp"),
  // Bundle metadata
  name: z144.string(),
  exportedAt: z144.string(),
  bundleVersion: z144.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z144.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z144.array(z144.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z144.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z144.array(DialectV3Schema).default([]),
  entities: z144.array(EntityV6Schema).default([]),
  pages: z144.array(PageV1Schema).default([]),
  chunks: z144.array(ChunkV12Schema).default([]),
  datasets: z144.array(DatasetV2Schema).default([]),
  variables: z144.array(VariableV11Schema).default([]),
  widgets: z144.array(WidgetV13Schema).default([]),
  sheets: z144.array(SheetV7Schema).default([]),
  dataTables: z144.array(DataTableV4Schema).default([]),
  randomTables: z144.array(RandomTableV7Schema).default([]),
  tags: z144.array(TagV3Schema).default([]),
  tagCategories: z144.array(TagCategoryV2Schema).default([]),
  scenes: z144.array(SceneV2Schema).default([]),
  sceneMaps: z144.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z144.array(SceneBackgroundV4Schema).default([]),
  assets: z144.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v28.schema.ts
import { z as z146 } from "zod";

// src/models/entity-spawn.v1.schema.ts
import { z as z145 } from "zod";
var EntitySpawnV1Schema = z145.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  ownerUid: EntityUidSchema.optional(),
  label: z145.string().optional()
}).merge(WithDataV1Schema);

// src/schemas/bypp.v28.schema.ts
var BeyondPaperV28Schema = z146.object({
  // Format metadata
  version: z146.literal(28),
  format: z146.literal("bypp"),
  // Bundle metadata
  name: z146.string(),
  exportedAt: z146.string(),
  bundleVersion: z146.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z146.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z146.array(z146.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z146.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z146.array(DialectV3Schema).default([]),
  entities: z146.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z146.array(EntitySpawnV1Schema).default([]),
  pages: z146.array(PageV1Schema).default([]),
  chunks: z146.array(ChunkV12Schema).default([]),
  datasets: z146.array(DatasetV2Schema).default([]),
  variables: z146.array(VariableV12Schema).default([]),
  widgets: z146.array(WidgetV13Schema).default([]),
  sheets: z146.array(SheetV7Schema).default([]),
  dataTables: z146.array(DataTableV4Schema).default([]),
  randomTables: z146.array(RandomTableV7Schema).default([]),
  tags: z146.array(TagV3Schema).default([]),
  tagCategories: z146.array(TagCategoryV2Schema).default([]),
  scenes: z146.array(SceneV2Schema).default([]),
  sceneMaps: z146.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z146.array(SceneBackgroundV4Schema).default([]),
  assets: z146.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v29.schema.ts
import { z as z147 } from "zod";
var BeyondPaperV29Schema = z147.object({
  // Format metadata
  version: z147.literal(29),
  format: z147.literal("bypp"),
  // Bundle metadata
  name: z147.string(),
  exportedAt: z147.string(),
  bundleVersion: z147.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z147.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z147.array(z147.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z147.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z147.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z147.array(DialectV3Schema).default([]),
  entities: z147.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z147.array(EntitySpawnV1Schema).default([]),
  pages: z147.array(PageV1Schema).default([]),
  chunks: z147.array(ChunkV12Schema).default([]),
  datasets: z147.array(DatasetV2Schema).default([]),
  variables: z147.array(VariableV12Schema).default([]),
  widgets: z147.array(WidgetV13Schema).default([]),
  sheets: z147.array(SheetV7Schema).default([]),
  dataTables: z147.array(DataTableV4Schema).default([]),
  randomTables: z147.array(RandomTableV7Schema).default([]),
  tags: z147.array(TagV3Schema).default([]),
  tagCategories: z147.array(TagCategoryV2Schema).default([]),
  scenes: z147.array(SceneV2Schema).default([]),
  sceneMaps: z147.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z147.array(SceneBackgroundV4Schema).default([]),
  assets: z147.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v30.schema.ts
import { z as z148 } from "zod";
var BeyondPaperV30Schema = z148.object({
  // Format metadata
  version: z148.literal(30),
  format: z148.literal("bypp"),
  // Bundle metadata
  name: z148.string(),
  exportedAt: z148.string(),
  bundleVersion: z148.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z148.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z148.array(z148.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z148.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z148.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z148.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z148.array(EntitySubtypeV30Schema).default([]),
  entities: z148.array(EntityV7Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z148.array(EntitySpawnV1Schema).default([]),
  pages: z148.array(PageV1Schema).default([]),
  chunks: z148.array(ChunkV12Schema).default([]),
  datasets: z148.array(DatasetV3Schema).default([]),
  variables: z148.array(VariableV12Schema).default([]),
  widgets: z148.array(WidgetV13Schema).default([]),
  sheets: z148.array(SheetV7Schema).default([]),
  dataTables: z148.array(DataTableV4Schema).default([]),
  randomTables: z148.array(RandomTableV7Schema).default([]),
  tags: z148.array(TagV3Schema).default([]),
  tagCategories: z148.array(TagCategoryV2Schema).default([]),
  scenes: z148.array(SceneV2Schema).default([]),
  sceneMaps: z148.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z148.array(SceneBackgroundV4Schema).default([]),
  assets: z148.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v31.schema.ts
import { z as z149 } from "zod";
var BeyondPaperV31Schema = z149.object({
  // Format metadata
  version: z149.literal(31),
  format: z149.literal("bypp"),
  // Bundle metadata
  name: z149.string(),
  exportedAt: z149.string(),
  bundleVersion: z149.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z149.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z149.array(z149.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z149.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z149.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z149.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z149.array(EntitySubtypeV30Schema).default([]),
  entities: z149.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z149.array(EntitySpawnV2Schema).default([]),
  pages: z149.array(PageV1Schema).default([]),
  chunks: z149.array(ChunkV12Schema).default([]),
  datasets: z149.array(DatasetV4Schema).default([]),
  variables: z149.array(VariableV13Schema).default([]),
  widgets: z149.array(WidgetV14Schema).default([]),
  sheets: z149.array(SheetV8Schema).default([]),
  dataTables: z149.array(DataTableV4Schema).default([]),
  randomTables: z149.array(RandomTableV7Schema).default([]),
  tags: z149.array(TagV3Schema).default([]),
  tagCategories: z149.array(TagCategoryV2Schema).default([]),
  scenes: z149.array(SceneV2Schema).default([]),
  sceneMaps: z149.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z149.array(SceneBackgroundV4Schema).default([]),
  assets: z149.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v32.schema.ts
import { z as z150 } from "zod";
var BeyondPaperV32Schema = z150.object({
  // Format metadata
  version: z150.literal(32),
  format: z150.literal("bypp"),
  // Bundle metadata
  name: z150.string(),
  exportedAt: z150.string(),
  bundleVersion: z150.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z150.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z150.array(z150.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z150.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z150.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z150.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z150.array(EntitySubtypeV30Schema).default([]),
  entities: z150.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z150.array(EntitySpawnV2Schema).default([]),
  pages: z150.array(PageV1Schema).default([]),
  chunks: z150.array(ChunkV12Schema).default([]),
  datasets: z150.array(DatasetV4Schema).default([]),
  variables: z150.array(VariableV13Schema).default([]),
  widgets: z150.array(WidgetV15Schema).default([]),
  sheets: z150.array(SheetV8Schema).default([]),
  dataTables: z150.array(DataTableV4Schema).default([]),
  randomTables: z150.array(RandomTableV7Schema).default([]),
  tags: z150.array(TagV3Schema).default([]),
  tagCategories: z150.array(TagCategoryV2Schema).default([]),
  scenes: z150.array(SceneV2Schema).default([]),
  sceneMaps: z150.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z150.array(SceneBackgroundV4Schema).default([]),
  assets: z150.array(AssetV3Schema).default([])
});

// src/models/system-variable.v31.schema.ts
import { z as z151 } from "zod";
var SystemVariableUidV31Schema = z151.enum([
  "system-name",
  "system-description",
  "system-image",
  "system-inventory",
  "system-quantity",
  "system-weight"
]);

// src/v33.ts
var BYPP_FORMAT_VERSION2 = 33;
export {
  ActionRollV26Schema as ActionRollSchema,
  ActionSectionsV26Schema as ActionSectionsSchema,
  ArtistCreditV1Schema as ArtistCreditSchema,
  ArtistV33Schema as ArtistSchema,
  AssetV4Schema as AssetSchema,
  BYPP_FORMAT_VERSION2 as BYPP_FORMAT_VERSION,
  BeyondPaperV33Schema as BeyondPaperSchema,
  BundleCreditV29Schema as BundleCreditSchema,
  BundleImageV15Schema as BundleImageSchema,
  ByppFileUrlV1Schema as ByppFileUrlSchema,
  ChoiceOptionV27Schema as ChoiceOptionSchema,
  ChoiceVariableV11Schema as ChoiceVariableSchema,
  ChunkMarkdownV12Schema as ChunkMarkdownSchema,
  ChunkV12Schema as ChunkSchema,
  CreditV1Schema as CreditSchema,
  DataTableV4Schema as DataTableSchema,
  DatasetV4Schema as DatasetSchema,
  DialectV3Schema as DialectSchema,
  EntityActionV3Schema as EntityActionSchema,
  EntityModeV31Schema as EntityModeSchema,
  EntityV9Schema as EntitySchema,
  EntityShortcutRowV31Schema as EntityShortcutRowSchema,
  EntityShortcutV31Schema as EntityShortcutSchema,
  EntitySpawnRefVariableV12Schema as EntitySpawnRefVariableSchema,
  EntitySpawnV2Schema as EntitySpawnSchema,
  EntitySubtypeV30Schema as EntitySubtypeSchema,
  ItemKindV31Schema as ItemKindSchema,
  PageV1Schema as PageSchema,
  PipsLayoutV15Schema as PipsLayoutSchema,
  RandomTableV7Schema as RandomTableSchema,
  RequirementV1Schema as RequirementSchema,
  RequirementSourceV1Schema as RequirementSourceSchema,
  RollVariableV11Schema as RollVariableSchema,
  SceneBackgroundV5Schema as SceneBackgroundSchema,
  SceneMapV5Schema as SceneMapSchema,
  SceneV2Schema as SceneSchema,
  SheetV9Schema as SheetSchema,
  ShortcutActionFromV31Schema as ShortcutActionFromSchema,
  SidesV6Schema as SidesSchema,
  SpawnOwnerV2Schema as SpawnOwnerSchema,
  StackOrderEntryV31Schema as StackOrderEntrySchema,
  StyleV6Schema as StyleSchema,
  SystemVariableUidV31Schema as SystemVariableUidSchema,
  TagCategoryV2Schema as TagCategorySchema,
  TagV3Schema as TagSchema,
  ThemeV25Schema as ThemeSchema,
  ThemeStyleV25Schema as ThemeStyleSchema,
  ThemeTagStyleV25Schema as ThemeTagStyleSchema,
  VariableV13Schema as VariableSchema,
  VariableUpdateV26Schema as VariableUpdateSchema,
  WidgetPipsV16Schema as WidgetPipsSchema,
  WidgetV16Schema as WidgetSchema,
  WithArtistCreditV1Schema as WithArtistCreditSchema,
  WithIconV1Schema as WithIconSchema
};
//# sourceMappingURL=v33.js.map