// src/version.ts
var BYPP_FORMAT_VERSION = 51;
var BYPP_FORMAT_EXT = "bypp";

// src/schemas/bypp.v51.schema.ts
import { z as z153 } from "zod/v3";

// src/models/artist.v33.schema.ts
import { z as z34 } from "zod/v3";

// src/schemas/bypp.v3.schema.ts
import { z as z33 } from "zod/v3";

// src/models/asset.v1.schema.ts
import { z as z6 } from "zod/v3";

// src/mixins/with-audio-urls.v1.schema.ts
import { z } from "zod/v3";
var WithAudioUrlsV1Schema = z.object({
  audioUrl: z.string().optional(),
  audioDurationSeconds: z.number().optional(),
  audioExt: z.enum(["mp3", "ogg"]).optional()
});

// src/mixins/with-images-urls.v1.schema.ts
import { z as z2 } from "zod/v3";
var WithImagesUrlsV1Schema = z2.object({
  originalUrl: z2.string().optional(),
  thumbnailUrl: z2.string().optional(),
  squareUrl: z2.string().optional(),
  closeupUrl: z2.string().optional()
});

// src/mixins/with-name.v1.schema.ts
import { z as z3 } from "zod/v3";
var WithNameV1Schema = z3.object({
  name: z3.string()
});

// src/mixins/with-video-urls.v1.schema.ts
import { z as z4 } from "zod/v3";
var ImageDimensionsV1Schema = z4.object({
  width: z4.number(),
  height: z4.number()
});
var WithVideoUrlsV1Schema = z4.object({
  videoUrl: z4.string().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/uid.ts
import { z as z5 } from "zod/v3";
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
var DatasetCategoryUidSchema = z5.string();
var ArtistUidSchema = z5.string();
var AttributesSetUidSchema = z5.string();
var AttributesSetLaneUidSchema = z5.string();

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
import { z as z7 } from "zod/v3";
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
import { z as z11 } from "zod/v3";

// src/mixins/translatable-text.v2.schema.ts
import { z as z8 } from "zod/v3";
var TranslatableTextV2Schema = z8.record(z8.string(), z8.string());

// src/mixins/with-localized-name.v2.schema.ts
import { z as z9 } from "zod/v3";
var WithLocalizedNameV2Schema = z9.object({
  name: TranslatableTextV2Schema
});

// src/models/variable.v1.schema.ts
import { z as z10 } from "zod/v3";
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
import { z as z18 } from "zod/v3";

// src/models/entity.v1.schema.ts
import { z as z17 } from "zod/v3";

// src/mixins/with-archive.v1.schema.ts
import { z as z12 } from "zod/v3";
var WithArchiveV1Schema = z12.object({
  isArchived: z12.boolean()
});

// src/mixins/with-assets.v1.schema.ts
import { z as z13 } from "zod/v3";
var WithAssetsV1Schema = z13.object({
  assetUids: z13.array(AssetUidSchema).optional()
});

// src/mixins/with-data.v1.schema.ts
import { z as z14 } from "zod/v3";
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
import { z as z15 } from "zod/v3";
var WithPagesV1Schema = z15.object({
  pagesOrder: z15.array(PageUidSchema)
});

// src/mixins/with-scenes.v1.schema.ts
import { z as z16 } from "zod/v3";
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
import { z as z19 } from "zod/v3";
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
import { z as z20 } from "zod/v3";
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
import { z as z21 } from "zod/v3";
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
import { z as z22 } from "zod/v3";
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
import { z as z23 } from "zod/v3";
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
import { z as z24 } from "zod/v3";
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
import { z as z25 } from "zod/v3";
var SheetV2Schema = z25.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV1Schema).extend({
  name: z25.string().nullable().optional(),
  widgetUids: z25.array(WidgetUidSchema),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/tag.v1.schema.ts
import { z as z26 } from "zod/v3";
var TagV1Schema = z26.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.nullable(),
  useAsFolder: z26.boolean()
});

// src/models/tag-category.v1.schema.ts
import { z as z27 } from "zod/v3";
var TagCategoryV1Schema = z27.object({ uid: TagCategoryUidSchema }).merge(WithNameV1Schema);

// src/models/variable.v2.schema.ts
import { z as z28 } from "zod/v3";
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
import { z as z32 } from "zod/v3";

// src/mixins/with-area.v1.schema.ts
import { z as z29 } from "zod/v3";
var WithAreaV1Schema = z29.object({
  area: z29.object({
    width: z29.number(),
    height: z29.number()
  }).nullable().optional()
});

// src/mixins/with-position.v1.schema.ts
import { z as z30 } from "zod/v3";
var WithPositionV1Schema = z30.object({
  position: z30.object({
    left: z30.number(),
    top: z30.number()
  }).nullable().optional()
});

// src/mixins/with-style.v1.schema.ts
import { z as z31 } from "zod/v3";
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
import { z as z42 } from "zod/v3";

// src/mixins/with-artist-credit.v1.schema.ts
import { z as z35 } from "zod/v3";
var ArtistCreditV1Schema = z35.object({
  artistUid: ArtistUidSchema,
  license: CcLicenseV3Schema.optional()
});
var WithArtistCreditV1Schema = z35.object({
  artistCredit: ArtistCreditV1Schema.optional()
});

// src/models/asset.v3.schema.ts
import { z as z41 } from "zod/v3";

// src/mixins/with-credit.v1.schema.ts
import { z as z36 } from "zod/v3";
var CreditV1Schema = z36.object({
  name: z36.string().min(1),
  url: z36.string().url().optional(),
  license: CcLicenseV3Schema.optional()
});
var WithCreditV1Schema = z36.object({
  credit: CreditV1Schema.optional()
});

// src/models/asset.v2.schema.ts
import { z as z40 } from "zod/v3";

// src/mixins/with-audio-urls.v2.schema.ts
import { z as z37 } from "zod/v3";
var KNOWN_AUDIO_EXTS = [
  "mp3",
  "ogg",
  "wav",
  "flac",
  "aac",
  "opus",
  "webm",
  "m4a"
];
var WithAudioUrlsV2Schema = z37.object({
  audioUrl: z37.string().url().optional(),
  audioDurationSeconds: z37.number().optional(),
  audioExt: z37.string().optional()
});

// src/mixins/with-images-urls.v2.schema.ts
import { z as z38 } from "zod/v3";
var WithImagesUrlsV2Schema = z38.object({
  originalUrl: z38.string().url().optional(),
  thumbnailUrl: z38.string().url().optional(),
  squareUrl: z38.string().url().optional(),
  closeupUrl: z38.string().url().optional()
});

// src/mixins/with-video-urls.v2.schema.ts
import { z as z39 } from "zod/v3";
var WithVideoUrlsV2Schema = z39.object({
  videoUrl: z39.string().url().optional(),
  videoDimensions: ImageDimensionsV1Schema.optional()
});

// src/models/asset.v2.schema.ts
var KNOWN_EXTERNAL_AUDIO_PROVIDERS = [
  "youtube",
  "soundcloud",
  "vimeo",
  "bandcamp",
  "spotify"
];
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
import { z as z43 } from "zod/v3";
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

// src/models/chunk.v49.schema.ts
import { z as z66 } from "zod/v3";

// src/models/action-outcome.v45.schema.ts
import { z as z61 } from "zod/v3";

// src/models/variable.v10.schema.ts
import { z as z50 } from "zod/v3";

// src/models/variable.v8.schema.ts
import { z as z48 } from "zod/v3";

// src/mixins/with-icon.v1.schema.ts
import { z as z44 } from "zod/v3";
var WithIconV1Schema = z44.object({
  icon: z44.string().optional()
});

// src/models/variable.v5.schema.ts
import { z as z45 } from "zod/v3";
var ImageVariableV5Schema = VariableBaseV1Schema.extend({
  type: z45.literal("image")
});
var VariableV5Schema = z45.discriminatedUnion("type", [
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
import { z as z46 } from "zod/v3";
var DataTableDirectLookupVariableV6Schema = VariableBaseV1Schema.extend(
  {
    type: z46.literal("dataTableDirectLookup"),
    dataTableUid: DataTableUidSchema.optional(),
    columnUid: DataTableColumnUidSchema.optional(),
    rowUids: z46.array(DataTableRowUidSchema).optional(),
    chainedLabelColumnUids: z46.array(DataTableColumnUidSchema).optional(),
    multiAggregator: z46.enum(["concat", "sum", "avg", "min", "max"]).optional(),
    multiSeparator: z46.string().optional()
  }
);
var VariableV6Schema = z46.discriminatedUnion("type", [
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
import { z as z47 } from "zod/v3";
var NumberVariableV2Schema = NumberVariableV1Schema.extend({
  min: z47.number().optional(),
  max: z47.number().optional(),
  step: z47.number().optional()
});
var VariableV7Schema = z47.discriminatedUnion("type", [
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
var VariableV8Schema = z48.discriminatedUnion("type", [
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
import { z as z49 } from "zod/v3";
var EntityRefVariableV9Schema = VariableBaseV8Schema.extend({
  type: z49.literal("entityRef"),
  sourceVariableUid: VariableUidSchema.optional(),
  targetsTypes: z49.array(z49.string()).optional(),
  targetsTags: z49.array(TagUidSchema).optional(),
  targetTagsGroup: z49.enum(["every", "some"]).optional(),
  max: z49.number().optional(),
  maxVariable: VariableUidSchema.nullable().optional()
});
var EntityLookupVariableV9Schema = VariableBaseV8Schema.extend({
  type: z49.literal("entityLookup"),
  sourceVariableUid: VariableUidSchema.optional(),
  keyVariableUid: VariableUidSchema.optional(),
  labelVariableUid: VariableUidSchema.optional(),
  multiAggregator: z49.enum(["concat", "sum", "avg", "min", "max"]).optional(),
  multiSeparator: z49.string().optional()
});
var VariableV9Schema = z49.discriminatedUnion("type", [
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
var VariableUpdateV26Schema = z50.object({
  variableUid: VariableUidSchema,
  formula: z50.string()
});
var ActionRollV26Schema = z50.object({
  key: z50.string(),
  label: z50.string(),
  diceFormula: z50.string()
});
var ActionSectionsV26Schema = z50.object({
  rolls: z50.array(ActionRollV26Schema).optional(),
  updates: z50.array(VariableUpdateV26Schema).optional(),
  log: z50.string().optional()
});
var RollVariableV10Schema = RollVariableV8Schema.merge(
  ActionSectionsV26Schema
);
var VariableV10Schema = z50.discriminatedUnion("type", [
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
import { z as z60 } from "zod/v3";

// src/models/entity-mode.v35.schema.ts
import { z as z52 } from "zod/v3";

// src/models/entity-mode.v31.schema.ts
import { z as z51 } from "zod/v3";
var EntityModeV31Schema = z51.object({
  uid: EntityModeUidSchema,
  label: TranslatableTextV2Schema,
  icon: z51.string().optional(),
  arrival: z51.enum(["off", "on"]),
  locked: z51.literal(true).optional(),
  gameDisplay: z51.object({ color: z51.string() }).optional(),
  updates: z51.array(VariableUpdateV26Schema).default([])
});
var StackOrderEntryV31Schema = z51.object({
  spawnUid: EntitySpawnUidSchema,
  modeUid: EntityModeUidSchema
});

// src/models/entity-mode.v35.schema.ts
var ListOptionV35Schema = z52.union([
  VariableChoiceUidSchema,
  DataTableRowUidSchema
]);
var ModeListUpdateV35Schema = z52.discriminatedUnion("kind", [
  z52.object({
    kind: z52.literal("add"),
    variableUid: VariableUidSchema,
    options: z52.array(ListOptionV35Schema)
  }),
  z52.object({
    kind: z52.literal("remove"),
    variableUid: VariableUidSchema,
    options: z52.array(ListOptionV35Schema)
  }),
  z52.object({
    kind: z52.literal("choose"),
    key: z52.string(),
    variableUid: VariableUidSchema,
    count: z52.number().int().positive(),
    options: z52.array(ListOptionV35Schema)
  })
]);
var EntityModeV35Schema = EntityModeV31Schema.extend({
  lists: z52.array(ModeListUpdateV35Schema).optional()
});

// src/models/variable.v16.schema.ts
import { z as z58 } from "zod/v3";

// src/models/variable.v11.schema.ts
import { z as z53 } from "zod/v3";
var VariableLabelV27Schema = z53.object({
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
  options: z53.array(ChoiceOptionV27Schema).optional()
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
var VariableV11Schema = z53.discriminatedUnion("type", [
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
import { z as z56 } from "zod/v3";

// src/models/variable.v12.schema.ts
import { z as z54 } from "zod/v3";
var EntitySpawnRefVariableV12Schema = EntityRefVariableV9Schema.merge(
  VariableLabelV27Schema
).extend({
  type: z54.literal("entitySpawnRef")
});
var VariableV12Schema = z54.discriminatedUnion("type", [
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
import { z as z55 } from "zod/v3";
var NumberVariableV13Schema = NumberVariableV11Schema.extend({
  maxVariable: VariableUidSchema.nullable().optional()
});
var VariableV13Schema = z55.discriminatedUnion("type", [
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
var GameDisplayShapeV14Schema = z56.object({
  kind: z56.string(),
  visibility: z56.string()
});
var GameDisplayPortraitV14Schema = z56.object({
  kind: z56.string(),
  place: z56.string()
});
var NumberGameDisplayV14Schema = z56.object({
  color: z56.string(),
  icon: z56.string().optional(),
  audience: z56.string().optional(),
  pipsIcon: z56.string().optional(),
  strip: GameDisplayShapeV14Schema.optional(),
  token: GameDisplayShapeV14Schema.optional(),
  portrait: GameDisplayPortraitV14Schema.optional()
});
var FormulaGameDisplayV14Schema = NumberGameDisplayV14Schema.extend({
  max: z56.number().optional(),
  maxVariable: VariableUidSchema.optional()
});
var SpawnRefGameDisplayV14Schema = z56.object({
  places: z56.object({
    strip: z56.string().optional(),
    token: z56.string().optional(),
    portrait: z56.boolean().optional()
  }).optional(),
  audience: z56.string().optional()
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
var VariableV14Schema = z56.discriminatedUnion("type", [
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
import { z as z57 } from "zod/v3";
var NumberVariableV15Schema = NumberVariableV14Schema.extend({
  refresh: z57.string().optional()
});
var VariableV15Schema = z57.discriminatedUnion("type", [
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
var CategoryByDatasetV16Schema = z58.record(
  z58.string(),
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
var VariableV16Schema = z58.discriminatedUnion("type", [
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
import { z as z59 } from "zod/v3";
var NumberVariableV17Schema = NumberVariableV16Schema.omit({
  gameDisplay: true
});
var FormulaVariableV17Schema = FormulaVariableV16Schema.omit({
  gameDisplay: true
});
var VariableV17Schema = z59.discriminatedUnion("type", [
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
var ActionListLineV42Schema = z60.object({
  kind: z60.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  options: z60.array(ListOptionV35Schema)
});
var ActionEntityListLineV42Schema = z60.object({
  kind: z60.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  entityUids: z60.array(EntityUidSchema)
});
var ActionSectionsV42Schema = ActionSectionsV26Schema.extend({
  lists: z60.array(ActionListLineV42Schema).optional(),
  entityLists: z60.array(ActionEntityListLineV42Schema).optional()
});
var RollVariableV18Schema = RollVariableV16Schema.extend({
  lists: z60.array(ActionListLineV42Schema).optional(),
  entityLists: z60.array(ActionEntityListLineV42Schema).optional()
});
var VariableV18Schema = z60.discriminatedUnion("type", [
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
var ActionRequirementComparatorV45Schema = z61.enum([
  "eq",
  "ne",
  "lt",
  "le",
  "gt",
  "ge",
  "contains"
]);
var ActionRequirementV45Schema = z61.object({
  left: z61.string(),
  comparator: ActionRequirementComparatorV45Schema,
  right: z61.string(),
  hidden: z61.boolean().optional()
});
var ActionOutcomeKindV45Schema = z61.enum([
  "requirements",
  "otherwise",
  "always"
]);
var ActionZoneV45Schema = z61.lazy(
  () => z61.object({
    roll: ActionRollV26Schema.optional(),
    updates: z61.array(VariableUpdateV26Schema).optional(),
    lists: z61.array(ActionListLineV42Schema).optional(),
    entityLists: z61.array(ActionEntityListLineV42Schema).optional(),
    log: z61.string().optional(),
    outcomes: z61.array(ActionOutcomeV45Schema).optional()
  })
);
var ActionOutcomeV45Schema = z61.lazy(
  () => z61.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: z61.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV45Schema
  })
);
var withActionZoneV45 = { zone: ActionZoneV45Schema.optional() };

// src/models/chunk.v2.schema.ts
import { z as z62 } from "zod/v3";
var ChunkBaseV2Schema = z62.object({
  uid: ChunkUidSchema,
  name: z62.string().optional(),
  blockStyle: ChunkBlockStyleV1Schema.optional(),
  headingLevel: ChunkHeadingLevelV1Schema.optional(),
  headingMode: ChunkHeadingModeV1Schema.optional()
});
var ChunkTextV2Schema = ChunkBaseV2Schema.extend({
  type: z62.literal("text"),
  content: z62.string(),
  mentionedEntitiesUids: z62.array(EntityUidSchema).optional()
});
var ChunkTextProxyV2Schema = ChunkBaseV2Schema.extend({
  type: z62.literal("textProxy"),
  chunkUid: ChunkUidSchema,
  entityUid: EntityUidSchema
});
var ChunkGalleryV2Schema = ChunkBaseV2Schema.extend({
  type: z62.literal("gallery"),
  assetUids: z62.array(AssetUidSchema).default([])
});
var ChunkRandomV2Schema = ChunkBaseV2Schema.extend({
  type: z62.literal("random"),
  randomTableUid: RandomTableUidSchema,
  folded: z62.boolean().optional()
});
var ChunkV2Schema = z62.discriminatedUnion("type", [
  ChunkTextV2Schema,
  ChunkTextProxyV2Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v11.schema.ts
import { z as z63 } from "zod/v3";
var ChunkTextV11Schema = ChunkBaseV2Schema.extend({
  type: z63.literal("text"),
  content: z63.string(),
  mentionedEntitiesUids: z63.array(EntityUidSchema).optional(),
  wrappedInEntityUid: EntityUidSchema.optional()
});
var ChunkV11Schema = z63.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema
]);

// src/models/chunk.v12.schema.ts
import { z as z64 } from "zod/v3";
var ChunkMarkdownV12Schema = ChunkBaseV2Schema.extend({
  type: z64.literal("markdown"),
  content: z64.string()
});
var ChunkV12Schema = z64.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema
]);

// src/models/chunk.v46.schema.ts
import { z as z65 } from "zod/v3";
var DataTableConditionV46Schema = z65.object({
  columnUid: DataTableColumnUidSchema,
  values: z65.array(
    z65.union([z65.boolean(), VariableChoiceUidSchema, DataTableRowUidSchema])
  )
});
var ChunkDataTableV46Schema = ChunkBaseV2Schema.extend({
  type: z65.literal("dataTable"),
  /** In this document, or in a bundle its `requires` names. */
  dataTableUid: DataTableUidSchema,
  /**
   * The columns to show; absent: every one. They show in the TABLE's order,
   * not this list's. A column the table no longer has is skipped; when none
   * is left, a reader shows an empty block, never the whole table.
   */
  columnUids: z65.array(DataTableColumnUidSchema).optional(),
  /** Every line must hold, for a row to show. Absent or empty: every row. */
  onlyRows: z65.array(DataTableConditionV46Schema).optional()
});
var ChunkV46Schema = z65.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema,
  ChunkDataTableV46Schema
]);

// src/models/chunk.v49.schema.ts
var DataTableComparatorV49Schema = ActionRequirementComparatorV45Schema.exclude(["contains"]);
var DataTableNumberConditionV49Schema = z66.object({
  columnUid: DataTableColumnUidSchema,
  comparator: DataTableComparatorV49Schema,
  value: z66.number()
});
var DataTableConditionV49Schema = z66.union([
  DataTableNumberConditionV49Schema.strict(),
  DataTableConditionV46Schema.strict()
]);
var ChunkDataTableV49Schema = ChunkDataTableV46Schema.extend({
  /**
   * Every line must hold, for a row to show; two on the same column make a
   * range, from 10 to 50. Absent or empty: every row.
   */
  onlyRows: z66.array(DataTableConditionV49Schema).optional()
});
var ChunkV49Schema = z66.discriminatedUnion("type", [
  ChunkTextV11Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  ChunkMarkdownV12Schema,
  ChunkDataTableV49Schema
]);

// src/models/data-table.v4.schema.ts
import { z as z68 } from "zod/v3";

// src/models/data-table.v3.schema.ts
import { z as z67 } from "zod/v3";
var DataTableRowV3Schema = z67.object({
  uid: DataTableRowUidSchema,
  data: z67.record(DataTableColumnUidSchema, DataTableCellValueV2Schema).optional()
});
var DataTableV3Schema = z67.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: z67.string().optional(),
  weight: z67.number().optional(),
  adminOnly: z67.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: z67.array(DataTableColumnV2Schema).default([]),
  rows: z67.array(DataTableRowV3Schema).default([])
});

// src/models/data-table.v4.schema.ts
var DataTableColumnChoiceV4Schema = DataTableColumnChoiceV2Schema.extend({
  options: z68.array(ChoiceOptionV27Schema).optional()
});
var DataTableColumnV4Schema = z68.discriminatedUnion("type", [
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV4Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema
]);
var DataTableV4Schema = z68.object({ uid: DataTableUidSchema }).merge(WithLocalizedNameV2Schema).extend({
  icon: z68.string().optional(),
  weight: z68.number().optional(),
  adminOnly: z68.boolean().optional(),
  sourceUid: DataTableUidSchema.optional(),
  columns: z68.array(DataTableColumnV4Schema).default([]),
  rows: z68.array(DataTableRowV3Schema).default([])
});

// src/models/attributes-set.v40.schema.ts
import { z as z74 } from "zod/v3";

// src/models/dataset.v2.schema.ts
import { z as z69 } from "zod/v3";
var DatasetTargetV2Schema = z69.union([
  EntityTypeV1Schema,
  TagUidSchema
]);
var DatasetV2Schema = z69.object({ uid: DatasetUidSchema }).merge(WithNameV1Schema).extend({
  weight: z69.number().optional(),
  targets: z69.array(DatasetTargetV2Schema).default([]),
  targetTagsGroup: z69.enum(["every", "some"]).optional(),
  sheetUid: SheetUidSchema.optional()
});

// src/models/dataset.v6.schema.ts
import { z as z73 } from "zod/v3";

// src/models/dataset.v5.schema.ts
import { z as z72 } from "zod/v3";

// src/models/dataset.v4.schema.ts
import { z as z71 } from "zod/v3";

// src/models/dataset.v3.schema.ts
import { z as z70 } from "zod/v3";
var DatasetV3Schema = DatasetV2Schema.extend({
  targetsSubtypes: z70.array(EntitySubtypeUidSchema).default([])
});

// src/models/dataset.v4.schema.ts
var DatasetV4Schema = DatasetV3Schema.merge(WithIconV1Schema).extend({
  adminOnly: z71.boolean().optional()
});

// src/models/dataset.v5.schema.ts
var DatasetV5Schema = DatasetV4Schema.extend({
  laneWidgetUids: z72.array(WidgetUidSchema).optional()
});

// src/models/dataset.v6.schema.ts
var DatasetConditionV6Schema = z73.object({
  variableUid: VariableUidSchema,
  values: z73.array(
    z73.union([VariableChoiceUidSchema, DataTableRowUidSchema, EntityUidSchema])
  )
});
var DatasetV6Schema = DatasetV5Schema.extend({
  onlyIf: z73.array(DatasetConditionV6Schema).optional()
});

// src/models/attributes-set.v40.schema.ts
var AttributesSetLaneV40Schema = z74.object({
  uid: AttributesSetLaneUidSchema,
  weight: z74.number()
});
var AttributesSetV40Schema = z74.object({
  uid: AttributesSetUidSchema,
  name: z74.string(),
  targets: z74.array(DatasetTargetV2Schema).default([]),
  targetsSubtypes: z74.array(EntitySubtypeUidSchema).default([]),
  targetTagsGroup: z74.enum(["every", "some"]).optional(),
  onlyIf: z74.array(DatasetConditionV6Schema).optional(),
  lanes: z74.array(AttributesSetLaneV40Schema).default([]),
  widgetUids: z74.array(WidgetUidSchema).default([])
});

// src/models/dataset.v9.schema.ts
import { z as z76 } from "zod/v3";

// src/models/dataset.v7.schema.ts
import { z as z75 } from "zod/v3";
var DatasetCategoryV7Schema = z75.object({
  uid: DatasetCategoryUidSchema,
  name: z75.string(),
  icon: z75.string()
});
var DatasetV7Schema = DatasetV6Schema.extend({
  categories: z75.array(DatasetCategoryV7Schema).optional()
});

// src/models/dataset.v8.schema.ts
var DatasetV8Schema = DatasetV7Schema.omit({ laneWidgetUids: true });

// src/models/dataset.v9.schema.ts
var DatasetV9Schema = DatasetV8Schema.extend({
  variablesOrder: z76.array(VariableUidSchema).default([])
});

// src/models/dialect.v3.schema.ts
import { z as z77 } from "zod/v3";
var DialectV3Schema = z77.object({
  uid: DialectUidSchema,
  name: z77.string(),
  fontFamily: z77.string().optional(),
  order: z77.number().optional(),
  spokenByEntitiesUids: z77.array(EntityUidSchema).default([])
});

// src/models/entity.v19.schema.ts
import { z as z104 } from "zod/v3";

// src/models/action-outcome.v51.schema.ts
import { z as z79 } from "zod/v3";

// src/models/action-outcome.v48.schema.ts
import { z as z78 } from "zod/v3";
var ActionTableV48Schema = z78.object({
  key: z78.string(),
  label: z78.string(),
  randomTableUid: RandomTableUidSchema
});
var ActionZoneV48Schema = z78.lazy(
  () => z78.object({
    roll: ActionRollV26Schema.optional(),
    table: ActionTableV48Schema.optional(),
    updates: z78.array(VariableUpdateV26Schema).optional(),
    lists: z78.array(ActionListLineV42Schema).optional(),
    entityLists: z78.array(ActionEntityListLineV42Schema).optional(),
    log: z78.string().optional(),
    outcomes: z78.array(ActionOutcomeV48Schema).optional()
  })
);
var ActionOutcomeV48Schema = z78.lazy(
  () => z78.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: z78.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV48Schema
  })
);
var withActionZoneV48 = { zone: ActionZoneV48Schema.optional() };

// src/models/action-outcome.v51.schema.ts
var ActionEntityListLineV51Schema = ActionEntityListLineV42Schema.extend({ quantity: z79.string().optional() });
var ActionZoneV51Schema = z79.lazy(
  () => z79.object({
    roll: ActionRollV26Schema.optional(),
    table: ActionTableV48Schema.optional(),
    updates: z79.array(VariableUpdateV26Schema).optional(),
    lists: z79.array(ActionListLineV42Schema).optional(),
    entityLists: z79.array(ActionEntityListLineV51Schema).optional(),
    log: z79.string().optional(),
    outcomes: z79.array(ActionOutcomeV51Schema).optional()
  })
);
var ActionOutcomeV51Schema = z79.lazy(
  () => z79.object({
    label: TranslatableTextV2Schema.optional(),
    kind: ActionOutcomeKindV45Schema,
    requirements: z79.array(ActionRequirementV45Schema).optional(),
    zone: ActionZoneV51Schema
  })
);
var withEntityQuantityV51 = {
  entityLists: z79.array(ActionEntityListLineV51Schema).optional(),
  zone: ActionZoneV51Schema.optional()
};

// src/models/entity-action.v5.schema.ts
import { z as z84 } from "zod/v3";

// src/models/action-prompt.v44.schema.ts
import { z as z80 } from "zod/v3";
var ActionPromptOptionKeyV44Schema = z80.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
var ActionPromptOptionV44Schema = z80.object({
  key: ActionPromptOptionKeyV44Schema,
  label: z80.string()
});
var base = { key: z80.string().min(1), label: z80.string() };
var ActionPromptV44Schema = z80.discriminatedUnion("kind", [
  z80.object({
    ...base,
    kind: z80.literal("number"),
    defaultNumber: z80.number().optional()
  }),
  z80.object({
    ...base,
    kind: z80.literal("boolean"),
    defaultBoolean: z80.boolean().optional()
  }),
  z80.object({
    ...base,
    kind: z80.literal("text"),
    defaultValue: z80.string().optional()
  }),
  z80.object({
    ...base,
    kind: z80.literal("choice"),
    options: z80.array(ActionPromptOptionV44Schema)
  })
]);

// src/models/entity-action.v4.schema.ts
import { z as z83 } from "zod/v3";

// src/models/entity-action.v3.schema.ts
import { z as z82 } from "zod/v3";

// src/models/entity-action.v2.schema.ts
import { z as z81 } from "zod/v3";
var EntityActionV2Schema = z81.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: z81.number().nullable().optional(),
  type: z81.literal("roll"),
  diceFormula: z81.string().optional()
}).merge(ActionSectionsV26Schema);

// src/models/entity-action.v3.schema.ts
var EntityActionV3Schema = EntityActionV2Schema.extend({
  type: z82.literal("roll").optional()
});

// src/models/entity-action.v4.schema.ts
var EntityActionV4Schema = EntityActionV3Schema.extend({
  lists: z83.array(ActionListLineV42Schema).optional(),
  entityLists: z83.array(ActionEntityListLineV42Schema).optional()
});

// src/models/entity-action.v5.schema.ts
var EntityActionV5Schema = EntityActionV4Schema.extend({
  prompts: z84.array(ActionPromptV44Schema).optional()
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
import { z as z103 } from "zod/v3";

// src/models/entity.v17.schema.ts
import { z as z102 } from "zod/v3";

// src/models/entity.v16.schema.ts
import { z as z100 } from "zod/v3";

// src/models/entity.v13.schema.ts
import { z as z98 } from "zod/v3";

// src/models/entity.v11.schema.ts
import { z as z96 } from "zod/v3";

// src/mixins/with-scenes.v2.schema.ts
import { z as z85 } from "zod/v3";
var WithScenesV2Schema = z85.object({
  scenesUids: z85.array(SceneUidSchema).default([])
});

// src/models/entity.v10.schema.ts
import { z as z95 } from "zod/v3";

// src/models/entity.v9.schema.ts
import { z as z94 } from "zod/v3";

// src/models/entity.v8.schema.ts
import { z as z93 } from "zod/v3";

// src/models/entity-shortcut.v31.schema.ts
import { z as z86 } from "zod/v3";
var ShortcutActionFromV31Schema = z86.discriminatedUnion("kind", [
  z86.object({ kind: z86.literal("subject") }),
  z86.object({ kind: z86.literal("linked"), entityUid: EntityUidSchema }),
  z86.object({ kind: z86.literal("held"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutV31Schema = z86.discriminatedUnion("kind", [
  z86.object({
    kind: z86.literal("action"),
    actionKey: z86.string(),
    from: ShortcutActionFromV31Schema
  }),
  z86.object({ kind: z86.literal("item"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutRowV31Schema = z86.object({
  slots: z86.array(EntityShortcutV31Schema.nullable())
});

// src/models/entity.v7.schema.ts
import { z as z92 } from "zod/v3";

// src/models/entity.v6.schema.ts
import { z as z91 } from "zod/v3";

// src/models/entity.v4.schema.ts
import { z as z90 } from "zod/v3";

// src/models/entity.v3.schema.ts
import { z as z89 } from "zod/v3";

// src/mixins/with-archive.v2.schema.ts
import { z as z87 } from "zod/v3";
var WithArchiveV2Schema = z87.object({
  isArchived: z87.boolean().default(false)
});

// src/mixins/with-pages.v2.schema.ts
import { z as z88 } from "zod/v3";
var WithPagesV2Schema = z88.object({
  pagesOrder: z88.array(PageUidSchema).default([])
});

// src/models/entity.v3.schema.ts
var EntityBaseV3Schema = z89.object({
  uid: EntityUidSchema,
  displayName: z89.string().optional(),
  description: z89.string().optional(),
  tagsUid: z89.array(TagUidSchema).default([]),
  sheetOverrides: z89.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV3Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV3Schema = EntityBaseV3Schema.extend({
  type: z89.literal("character")
});
var CreatureEntityV3Schema = EntityBaseV3Schema.extend({
  type: z89.literal("creature")
});
var GroupEntityV3Schema = EntityBaseV3Schema.extend({
  type: z89.literal("group"),
  ranks: z89.array(GroupRankV1Schema).default([]),
  charactersUids: z89.array(EntityUidSchema).default([])
});
var PlaceEntityV3Schema = EntityBaseV3Schema.merge(
  WithScenesV2Schema
).extend({ type: z89.literal("place") });
var ItemEntityV3Schema = EntityBaseV3Schema.extend({
  type: z89.literal("item")
});
var NoteEntityV3Schema = EntityBaseV3Schema.extend({
  type: z89.literal("note")
});
var AbilityEntityV3Schema = EntityBaseV3Schema.extend({
  type: z89.literal("ability")
});
var StoryEntityV3Schema = EntityBaseV3Schema.extend({
  type: z89.literal("story")
});
var EventEntityV3Schema = EntityBaseV3Schema.extend({
  type: z89.literal("event")
});
var EntityV3Schema = z89.discriminatedUnion("type", [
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
  type: z90.literal("character")
});
var CreatureEntityV4Schema = EntityBaseV4Schema.extend({
  type: z90.literal("creature")
});
var GroupEntityV4Schema = EntityBaseV4Schema.extend({
  type: z90.literal("group"),
  ranks: z90.array(GroupRankV1Schema).default([]),
  charactersUids: z90.array(EntityUidSchema).default([])
});
var PlaceEntityV4Schema = EntityBaseV4Schema.merge(
  WithScenesV2Schema
).extend({ type: z90.literal("place") });
var ItemEntityV4Schema = EntityBaseV4Schema.extend({
  type: z90.literal("item")
});
var NoteEntityV4Schema = EntityBaseV4Schema.extend({
  type: z90.literal("note")
});
var AbilityEntityV4Schema = EntityBaseV4Schema.extend({
  type: z90.literal("ability")
});
var StoryEntityV4Schema = EntityBaseV4Schema.extend({
  type: z90.literal("story")
});
var EventEntityV4Schema = EntityBaseV4Schema.extend({
  type: z90.literal("event")
});
var EntityV4Schema = z90.discriminatedUnion("type", [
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
  actions: z91.array(EntityActionV2Schema).default([])
});
var CharacterEntityV6Schema = EntityBaseV6Schema.extend({
  type: z91.literal("character")
});
var CreatureEntityV6Schema = EntityBaseV6Schema.extend({
  type: z91.literal("creature")
});
var GroupEntityV6Schema = EntityBaseV6Schema.extend({
  type: z91.literal("group"),
  ranks: z91.array(GroupRankV1Schema).default([]),
  charactersUids: z91.array(EntityUidSchema).default([])
});
var PlaceEntityV6Schema = EntityBaseV6Schema.merge(
  WithScenesV2Schema
).extend({ type: z91.literal("place") });
var ItemEntityV6Schema = EntityBaseV6Schema.extend({
  type: z91.literal("item")
});
var NoteEntityV6Schema = EntityBaseV6Schema.extend({
  type: z91.literal("note")
});
var AbilityEntityV6Schema = EntityBaseV6Schema.extend({
  type: z91.literal("ability")
});
var StoryEntityV6Schema = EntityBaseV6Schema.extend({
  type: z91.literal("story")
});
var EventEntityV6Schema = EntityBaseV6Schema.extend({
  type: z91.literal("event")
});
var EntityV6Schema = z91.discriminatedUnion("type", [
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
  type: z92.literal("character")
});
var CreatureEntityV7Schema = EntityBaseV7Schema.extend({
  type: z92.literal("creature")
});
var GroupEntityV7Schema = EntityBaseV7Schema.extend({
  type: z92.literal("group"),
  ranks: z92.array(GroupRankV1Schema).default([]),
  charactersUids: z92.array(EntityUidSchema).default([])
});
var PlaceEntityV7Schema = EntityBaseV7Schema.merge(
  WithScenesV2Schema
).extend({ type: z92.literal("place") });
var ItemEntityV7Schema = EntityBaseV7Schema.extend({
  type: z92.literal("item")
});
var NoteEntityV7Schema = EntityBaseV7Schema.extend({
  type: z92.literal("note")
});
var AbilityEntityV7Schema = EntityBaseV7Schema.extend({
  type: z92.literal("ability")
});
var StoryEntityV7Schema = EntityBaseV7Schema.extend({
  type: z92.literal("story")
});
var EventEntityV7Schema = EntityBaseV7Schema.extend({
  type: z92.literal("event")
});
var EntityV7Schema = z92.discriminatedUnion("type", [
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
var ItemKindV31Schema = z93.discriminatedUnion("kind", [
  z93.object({
    kind: z93.literal("container"),
    slots: z93.number().int().positive()
  }),
  z93.object({ kind: z93.literal("countable") })
]);
var EntityBaseV8Schema = EntityBaseV7Schema.extend({
  actions: z93.array(EntityActionV3Schema).default([]),
  modes: z93.array(EntityModeV31Schema).default([]),
  stackOrder: z93.array(StackOrderEntryV31Schema).optional(),
  item: ItemKindV31Schema.optional(),
  synonyms: z93.array(z93.string()).optional(),
  shortcutRows: z93.array(EntityShortcutRowV31Schema).optional()
});
var CharacterEntityV8Schema = EntityBaseV8Schema.extend({
  type: z93.literal("character")
});
var CreatureEntityV8Schema = EntityBaseV8Schema.extend({
  type: z93.literal("creature")
});
var GroupEntityV8Schema = EntityBaseV8Schema.extend({
  type: z93.literal("group"),
  ranks: z93.array(GroupRankV1Schema).default([]),
  charactersUids: z93.array(EntityUidSchema).default([])
});
var PlaceEntityV8Schema = EntityBaseV8Schema.merge(
  WithScenesV2Schema
).extend({ type: z93.literal("place") });
var ItemEntityV8Schema = EntityBaseV8Schema.extend({
  type: z93.literal("item")
});
var NoteEntityV8Schema = EntityBaseV8Schema.extend({
  type: z93.literal("note")
});
var AbilityEntityV8Schema = EntityBaseV8Schema.extend({
  type: z93.literal("ability")
});
var StoryEntityV8Schema = EntityBaseV8Schema.extend({
  type: z93.literal("story")
});
var EventEntityV8Schema = EntityBaseV8Schema.extend({
  type: z93.literal("event")
});
var EntityV8Schema = z93.discriminatedUnion("type", [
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
  type: z94.literal("character")
});
var CreatureEntityV9Schema = EntityBaseV9Schema.extend({
  type: z94.literal("creature")
});
var GroupEntityV9Schema = EntityBaseV9Schema.extend({
  type: z94.literal("group"),
  ranks: z94.array(GroupRankV1Schema).default([]),
  charactersUids: z94.array(EntityUidSchema).default([])
});
var PlaceEntityV9Schema = EntityBaseV9Schema.merge(
  WithScenesV2Schema
).extend({ type: z94.literal("place") });
var ItemEntityV9Schema = EntityBaseV9Schema.extend({
  type: z94.literal("item")
});
var NoteEntityV9Schema = EntityBaseV9Schema.extend({
  type: z94.literal("note")
});
var AbilityEntityV9Schema = EntityBaseV9Schema.extend({
  type: z94.literal("ability")
});
var StoryEntityV9Schema = EntityBaseV9Schema.extend({
  type: z94.literal("story")
});
var EventEntityV9Schema = EntityBaseV9Schema.extend({
  type: z94.literal("event")
});
var EntityV9Schema = z94.discriminatedUnion("type", [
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
  hue: z95.number().nullable().optional()
});
var CharacterEntityV10Schema = EntityBaseV10Schema.extend({
  type: z95.literal("character")
});
var CreatureEntityV10Schema = EntityBaseV10Schema.extend({
  type: z95.literal("creature")
});
var GroupEntityV10Schema = EntityBaseV10Schema.extend({
  type: z95.literal("group"),
  ranks: z95.array(GroupRankV1Schema).default([]),
  charactersUids: z95.array(EntityUidSchema).default([])
});
var PlaceEntityV10Schema = EntityBaseV10Schema.merge(
  WithScenesV2Schema
).extend({ type: z95.literal("place") });
var ItemEntityV10Schema = EntityBaseV10Schema.extend({
  type: z95.literal("item")
});
var NoteEntityV10Schema = EntityBaseV10Schema.extend({
  type: z95.literal("note")
});
var AbilityEntityV10Schema = EntityBaseV10Schema.extend({
  type: z95.literal("ability")
});
var StoryEntityV10Schema = EntityBaseV10Schema.extend({
  type: z95.literal("story")
});
var EventEntityV10Schema = EntityBaseV10Schema.extend({
  type: z95.literal("event")
});
var EntityV10Schema = z95.discriminatedUnion("type", [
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
  modes: z96.array(EntityModeV35Schema).default([])
});
var CharacterEntityV11Schema = EntityBaseV11Schema.extend({
  type: z96.literal("character")
});
var CreatureEntityV11Schema = EntityBaseV11Schema.extend({
  type: z96.literal("creature")
});
var GroupEntityV11Schema = EntityBaseV11Schema.extend({
  type: z96.literal("group"),
  ranks: z96.array(GroupRankV1Schema).default([]),
  charactersUids: z96.array(EntityUidSchema).default([])
});
var PlaceEntityV11Schema = EntityBaseV11Schema.merge(
  WithScenesV2Schema
).extend({ type: z96.literal("place") });
var ItemEntityV11Schema = EntityBaseV11Schema.extend({
  type: z96.literal("item")
});
var NoteEntityV11Schema = EntityBaseV11Schema.extend({
  type: z96.literal("note")
});
var AbilityEntityV11Schema = EntityBaseV11Schema.extend({
  type: z96.literal("ability")
});
var StoryEntityV11Schema = EntityBaseV11Schema.extend({
  type: z96.literal("story")
});
var EventEntityV11Schema = EntityBaseV11Schema.extend({
  type: z96.literal("event")
});
var EntityV11Schema = z96.discriminatedUnion("type", [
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
import { z as z97 } from "zod/v3";
var CharacterEntityV12Schema = CharacterEntityV11Schema.extend({
  activeModes: z97.array(EntityModeUidSchema).optional()
});
var EntityV12Schema = z97.discriminatedUnion("type", [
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
var actions = { actions: z98.array(EntityActionV4Schema).default([]) };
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
var EntityV13Schema = z98.discriminatedUnion("type", [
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
import { z as z99 } from "zod/v3";
var EntityTypeV14Schema = z99.enum([
  ...EntityTypeV1Schema.options,
  "aspect",
  "vehicle"
]);
var unique = { unique: z99.literal(true).optional() };
var CreatureEntityV14Schema = CreatureEntityV13Schema.extend(unique);
var ItemEntityV14Schema = ItemEntityV13Schema.extend(unique);
var AspectEntityV14Schema = EntityBaseV13Schema.extend({
  type: z99.literal("aspect")
});
var VehicleEntityV14Schema = EntityBaseV13Schema.merge(
  WithScenesV2Schema
).extend({ type: z99.literal("vehicle"), ...unique });
var EntityV14Schema = z99.discriminatedUnion("type", [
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
var actions2 = { actions: z100.array(EntityActionV6Schema).default([]) };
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
var EntityV16Schema = z100.discriminatedUnion("type", [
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
import { z as z101 } from "zod/v3";
var CurrencyV47Schema = z101.object({
  abbreviation: z101.string().regex(/\S/),
  position: z101.enum(["before", "after"]),
  writesPrices: z101.boolean()
});
var ItemKindV47Schema = z101.discriminatedUnion("kind", [
  z101.object({
    kind: z101.literal("container"),
    slots: z101.number().int().positive()
  }),
  z101.object({
    kind: z101.literal("countable"),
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
var EntityV17Schema = z102.discriminatedUnion("type", [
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
var actions3 = { actions: z103.array(EntityActionV7Schema).default([]) };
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
var EntityV18Schema = z103.discriminatedUnion("type", [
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
var actions4 = { actions: z104.array(EntityActionV8Schema).default([]) };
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
var EntityV19Schema = z104.discriminatedUnion("type", [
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
import { z as z105 } from "zod/v3";
var EntitySubtypeV30Schema = z105.object({
  uid: EntitySubtypeUidSchema,
  name: TranslatableTextV2Schema,
  baseType: EntityTypeV1Schema,
  // A bare icon name, as `with-icon.v1` describes.
  icon: z105.string().optional(),
  help: TranslatableTextV2Schema.optional()
});

// src/models/entity-subtype.v43.schema.ts
var EntitySubtypeV43Schema = EntitySubtypeV30Schema.extend({
  baseType: EntityTypeV14Schema
});

// src/models/entity-spawn.v3.schema.ts
import { z as z107 } from "zod/v3";

// src/models/entity-spawn.v2.schema.ts
import { z as z106 } from "zod/v3";
var SpawnOwnerV2Schema = z106.discriminatedUnion("kind", [
  z106.object({ kind: z106.literal("entity"), uid: EntityUidSchema }),
  z106.object({ kind: z106.literal("spawn"), uid: EntitySpawnUidSchema })
]);
var EntitySpawnV2Schema = z106.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  owner: SpawnOwnerV2Schema.optional(),
  label: z106.string().optional(),
  activeModes: z106.array(EntityModeUidSchema).optional(),
  stackOrder: z106.array(StackOrderEntryV31Schema).optional()
}).merge(WithDataV1Schema);

// src/models/entity-spawn.v3.schema.ts
var EntitySpawnV3Schema = EntitySpawnV2Schema.extend({
  choices: z107.record(z107.string(), z107.array(ListOptionV35Schema)).optional()
});

// src/models/random-table.v48.schema.ts
import { z as z109 } from "zod/v3";

// src/models/random-table.v7.schema.ts
import { z as z108 } from "zod/v3";
var RandomTableRowV7Schema = z108.object({
  uid: RandomTableRowUidSchema,
  range: z108.number().default(1),
  content: z108.string(),
  randomTableRefs: z108.record(RandomTableUidSchema).optional()
});
var RandomTableV7Schema = z108.object({
  uid: RandomTableUidSchema,
  title: z108.string(),
  rows: z108.array(RandomTableRowV7Schema).default([]),
  diceFormula: z108.string().optional()
});

// src/models/random-table.v48.schema.ts
var RandomTableRowV48Schema = RandomTableRowV7Schema.extend({
  key: z109.string().optional()
});
var RandomTableV48Schema = RandomTableV7Schema.extend({
  rows: z109.array(RandomTableRowV48Schema).default([])
});

// src/models/requirement.v1.schema.ts
import { z as z110 } from "zod/v3";
var ByppFileUrlV1Schema = z110.string().url().refine(
  (url) => {
    try {
      return /\.bypp$/i.test(new URL(url).pathname);
    } catch {
      return false;
    }
  },
  { message: "must be the address of a .bypp file" }
);
var RequirementSourceV1Schema = z110.object({
  byppUrl: ByppFileUrlV1Schema,
  bundleName: z110.string().optional(),
  bundleVersion: z110.string().optional()
});
var RequirementV1Schema = z110.object({
  category: z110.string(),
  uid: z110.string(),
  name: z110.string().optional(),
  from: RequirementSourceV1Schema.optional()
});

// src/models/scene.v2.schema.ts
import { z as z111 } from "zod/v3";
var SceneV2Schema = z111.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.optional(),
  backgroundUid: SceneBackgroundUidSchema.optional(),
  lightPositionX: z111.number().optional(),
  lightPositionY: z111.number().optional(),
  lightPositionZ: z111.number().optional(),
  lightIntensity: z111.number().optional(),
  lightColor: z111.string().optional(),
  useCustomLightPosition: z111.boolean().optional(),
  indoorLight: z111.boolean().optional()
});

// src/models/scene-background.v5.schema.ts
import { z as z115 } from "zod/v3";

// src/models/scene-background.v4.schema.ts
import { z as z114 } from "zod/v3";

// src/models/scene-background.v3.schema.ts
import { z as z113 } from "zod/v3";

// src/models/scene-background.v2.schema.ts
import { z as z112 } from "zod/v3";
var SceneBackgroundBaseV2Schema = z112.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: z112.number().optional()
});
var CustomImageSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV2Schema).extend({
  type: z112.literal("customImage")
});
var CustomVideoSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: z112.literal("customVideo")
});
var SceneBackgroundV2Schema = z112.discriminatedUnion("type", [
  CustomImageSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV2Schema
]);

// src/models/scene-background.v3.schema.ts
var CustomImageSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV3Schema).extend({
  type: z113.literal("customImage")
});
var CustomVideoSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: z113.literal("customVideo")
});
var SceneBackgroundV3Schema = z113.discriminatedUnion("type", [
  CustomImageSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV3Schema
]);

// src/models/scene-background.v4.schema.ts
var CustomImageSceneBackgroundV4Schema = CustomImageSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var CustomVideoSceneBackgroundV4Schema = CustomVideoSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var SceneBackgroundV4Schema = z114.discriminatedUnion("type", [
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
var SceneBackgroundV5Schema = z115.discriminatedUnion("type", [
  CustomImageSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV5Schema
]);

// src/models/scene-map.v5.schema.ts
import { z as z119 } from "zod/v3";

// src/models/scene-map.v4.schema.ts
import { z as z118 } from "zod/v3";

// src/models/scene-map.v3.schema.ts
import { z as z117 } from "zod/v3";

// src/models/scene-map.v2.schema.ts
import { z as z116 } from "zod/v3";
var KNOWN_VTT_SOURCE_FORMATS = ["dd2vtt", "uvtt", "fvtt"];
var SceneMapBaseV2Schema = z116.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema,
  sourceFormat: z116.string().optional()
});
var CustomImageSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: z116.literal("customImage")
});
var CustomVideoSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: z116.literal("customVideo")
});
var SceneMapV2Schema = z116.discriminatedUnion("type", [
  CustomImageSceneMapV2Schema,
  CustomVideoSceneMapV2Schema
]);

// src/models/scene-map.v3.schema.ts
var CustomImageSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV3Schema
).extend({
  type: z117.literal("customImage")
});
var CustomVideoSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: z117.literal("customVideo")
});
var SceneMapV3Schema = z117.discriminatedUnion("type", [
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
var SceneMapV4Schema = z118.discriminatedUnion("type", [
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
var SceneMapV5Schema = z119.discriminatedUnion("type", [
  CustomImageSceneMapV5Schema,
  CustomVideoSceneMapV5Schema
]);

// src/models/sheet.v8.schema.ts
import { z as z125 } from "zod/v3";

// src/models/sheet.v5.schema.ts
import { z as z124 } from "zod/v3";

// src/mixins/with-style.v3.schema.ts
import { z as z121 } from "zod/v3";

// src/mixins/with-style.v2.schema.ts
import { z as z120 } from "zod/v3";
var ObjectFitV6Schema = z120.enum([
  "cover",
  "contain",
  "fill",
  "none",
  "scale-down"
]);
var WidgetBackgroundV6Schema = z120.object({
  assetUid: AssetUidSchema,
  objectFit: ObjectFitV6Schema.optional()
});
var StyleV2Schema = z120.object({
  justifyContent: z120.string().optional(),
  alignItems: z120.string().optional(),
  flexDirection: z120.string().optional(),
  lineHeight: z120.number().optional(),
  fontFamilyId: z120.string().optional(),
  fontScale: z120.number().optional(),
  color: z120.string().optional(),
  paddingTop: z120.number().optional(),
  paddingRight: z120.number().optional(),
  paddingBottom: z120.number().optional(),
  paddingLeft: z120.number().optional(),
  // New in v2:
  borderWidth: z120.number().optional(),
  borderStyle: z120.string().optional(),
  borderColor: z120.string().optional(),
  borderRadius: z120.string().optional(),
  background: WidgetBackgroundV6Schema.optional()
}).nullable().optional();
var WithStyleV2Schema = z120.object({
  style: StyleV2Schema
});

// src/mixins/with-style.v3.schema.ts
var StyleV3Schema = StyleV2Schema.unwrap().unwrap().extend({
  rotation: z121.number().optional()
}).nullable().optional();
var WithStyleV3Schema = z121.object({
  style: StyleV3Schema
});

// src/models/sheet.v4.schema.ts
import { z as z123 } from "zod/v3";

// src/models/sheet.v3.schema.ts
import { z as z122 } from "zod/v3";
var SheetV3Schema = z122.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV2Schema).extend({
  name: z122.string().optional(),
  widgetUids: z122.array(WidgetUidSchema).default([]),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/sheet.v4.schema.ts
var SheetV4Schema = SheetV3Schema.extend({
  styles: z123.record(z123.string(), StyleV2Schema).optional()
});

// src/models/sheet.v5.schema.ts
var SheetV5Schema = SheetV4Schema.extend({
  styles: z124.record(z124.string(), StyleV3Schema).optional()
});

// src/models/sheet.v6.schema.ts
var SheetV6Schema = SheetV5Schema.merge(WithImagesUrlsV3Schema);

// src/models/sheet.v7.schema.ts
var SheetV7Schema = SheetV6Schema.merge(WithCreditV1Schema);

// src/models/sheet.v8.schema.ts
var SheetV8Schema = SheetV7Schema.extend({
  height: z125.number().positive().optional()
});

// src/models/sheet.v9.schema.ts
var SheetV9Schema = SheetV8Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);

// src/models/tag.v2.schema.ts
import { z as z126 } from "zod/v3";
var TagV2Schema = z126.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.optional(),
  useAsFolder: z126.boolean().default(false)
});

// src/models/tag.v3.schema.ts
var TagV3Schema = TagV2Schema.merge(WithIconV1Schema);

// src/models/tag-category.v2.schema.ts
var TagCategoryV2Schema = TagCategoryV1Schema.merge(WithIconV1Schema);

// src/models/theme.v25.schema.ts
import { z as z130 } from "zod/v3";

// src/mixins/with-style.v6.schema.ts
import { z as z129 } from "zod/v3";

// src/mixins/with-style.v5.schema.ts
import { z as z128 } from "zod/v3";

// src/mixins/with-style.v4.schema.ts
import { z as z127 } from "zod/v3";
var StyleV4Schema = StyleV3Schema.unwrap().unwrap().extend({
  fontWeight: z127.string().optional(),
  fontStyle: z127.string().optional()
}).nullable().optional();
var WithStyleV4Schema = z127.object({
  style: StyleV4Schema
});

// src/mixins/with-style.v5.schema.ts
var StyleV5Schema = StyleV4Schema.unwrap().unwrap().extend({
  marginTop: z128.number().optional(),
  marginRight: z128.number().optional(),
  marginBottom: z128.number().optional(),
  marginLeft: z128.number().optional(),
  backgroundColor: z128.string().optional(),
  textDecoration: z128.string().optional(),
  backgroundRepeat: z128.boolean().optional()
}).nullable().optional();
var WithStyleV5Schema = z128.object({
  style: StyleV5Schema
});

// src/mixins/with-style.v6.schema.ts
var SideV6Schema = z129.number();
var SidesV6Schema = z129.union([
  SideV6Schema,
  z129.array(SideV6Schema).refine((sides) => sides.length === 2 || sides.length === 4, {
    message: "two values for vertical and horizontal, or four clockwise"
  })
]);
var StyleV6Schema = StyleV5Schema.unwrap().unwrap().extend({
  margin: SidesV6Schema.optional(),
  padding: SidesV6Schema.optional(),
  borderWidth: SidesV6Schema.optional()
}).nullable().optional();
var WithStyleV6Schema = z129.object({
  style: StyleV6Schema
});

// src/models/theme.v25.schema.ts
var ThemeStyleV25Schema = StyleV6Schema.unwrap().unwrap();
var ThemeTagStyleV25Schema = z130.object({
  tagUid: TagUidSchema,
  style: ThemeStyleV25Schema
});
var ThemeV25Schema = z130.object({
  slug: z130.string().optional(),
  elements: z130.record(z130.string(), ThemeStyleV25Schema).default({}),
  tagStyles: z130.array(ThemeTagStyleV25Schema).default([])
});

// src/models/variable.v23.schema.ts
import { z as z135 } from "zod/v3";

// src/models/variable.v21.schema.ts
import { z as z133 } from "zod/v3";

// src/models/variable.v20.schema.ts
import { z as z132 } from "zod/v3";

// src/models/variable.v19.schema.ts
import { z as z131 } from "zod/v3";
var prompts = { prompts: z131.array(ActionPromptV44Schema).optional() };
var ActionSectionsV44Schema = ActionSectionsV42Schema.extend(prompts);
var RollVariableV19Schema = RollVariableV18Schema.extend(prompts);
var VariableV19Schema = z131.discriminatedUnion("type", [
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
var VariableV20Schema = z132.discriminatedUnion("type", [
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
var VariableV21Schema = z133.discriminatedUnion("type", [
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
import { z as z134 } from "zod/v3";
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
  isHiddenFromAbilities: z134.boolean().optional()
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
var VariableV22Schema = z134.discriminatedUnion("type", [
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
var VariableV23Schema = z135.discriminatedUnion("type", [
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
import { z as z148 } from "zod/v3";

// src/models/widget.v19.schema.ts
import { z as z147 } from "zod/v3";

// src/models/widget.v18.schema.ts
import { z as z146 } from "zod/v3";

// src/models/widget.v17.schema.ts
import { z as z145 } from "zod/v3";

// src/models/widget.v16.schema.ts
import { z as z144 } from "zod/v3";

// src/models/widget.v15.schema.ts
import { z as z143 } from "zod/v3";

// src/models/widget.v6.schema.ts
import { z as z138 } from "zod/v3";

// src/models/widget.v5.schema.ts
import { z as z137 } from "zod/v3";

// src/models/entity-image-format.v5.schema.ts
import { z as z136 } from "zod/v3";
var ENTITY_IMAGE_RENDITIONS = [
  "original",
  "thumbnail",
  "square",
  "closeup"
];
var EntityImageFormatV5Schema = z136.enum(ENTITY_IMAGE_RENDITIONS);

// src/models/widget.v5.schema.ts
var EntityImageObjectFitV5Schema = z137.enum([
  "contain",
  "cover",
  "fill",
  "none",
  "scale-down"
]);
var WidgetEntityImageV5Schema = WidgetBaseV1Schema.extend({
  type: z137.literal("entityImage"),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional()
});
var WidgetV5Schema = z137.discriminatedUnion("type", [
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
var WidgetV6Schema = z138.discriminatedUnion("type", [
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
import { z as z139 } from "zod/v3";
var WidgetWheelV7Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).extend({
  type: z139.literal("wheel"),
  readingPosition: z139.string().optional(),
  labelOrientation: z139.string().optional(),
  radius: z139.number().optional()
});
var WidgetV7Schema = z139.discriminatedUnion("type", [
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
import { z as z140 } from "zod/v3";
var WithWidgetActionsV8Schema = z140.object({
  actionsVariablesUids: z140.array(VariableUidSchema).optional()
});
var WidgetActionRollV8Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).merge(WithWidgetActionsV8Schema).extend({
  type: z140.literal("actionRoll")
});
var WidgetV8Schema = z140.discriminatedUnion("type", [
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
import { z as z141 } from "zod/v3";
var WidgetActionRollV9Schema = WidgetActionRollV8Schema.merge(WithCreditV1Schema);
var WidgetV9Schema = z141.discriminatedUnion("type", [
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
import { z as z142 } from "zod/v3";
var WidgetEntityGridV14Schema = WidgetBaseV1Schema.extend({
  type: z142.literal("entityGrid"),
  gapX: z142.number().optional(),
  gapY: z142.number().optional(),
  imageWidth: z142.number().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV14Schema = z142.discriminatedUnion("type", [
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
var PipsLayoutV15Schema = z143.enum(["wrap", "path"]);
var WidgetPipsV15Schema = WidgetPipsV6Schema.extend({
  layout: PipsLayoutV15Schema.optional(),
  curve: z143.number().optional(),
  startAngle: z143.number().optional(),
  closed: z143.boolean().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV15Schema = z143.discriminatedUnion("type", [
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
var WidgetV16Schema = z144.discriminatedUnion("type", [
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
var WidgetLaneV17Schema = z145.object({
  index: z145.number().int().nonnegative(),
  weight: z145.number(),
  audience: z145.string().optional(),
  grow: z145.number().positive().optional()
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
var WidgetV17Schema = z145.discriminatedUnion("type", [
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
var WidgetSlotV18Schema = z146.object({
  kind: z146.string(),
  weight: z146.number(),
  laneUid: AttributesSetLaneUidSchema.optional(),
  place: z146.string().optional(),
  visibility: z146.string().optional(),
  audience: z146.string().optional()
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
var WidgetV18Schema = z146.discriminatedUnion("type", [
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
  icon: z147.string().optional()
});
var WidgetV19Schema = z147.discriminatedUnion("type", [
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
  showMax: z148.boolean().optional()
});
var WidgetV46Schema = z148.discriminatedUnion("type", [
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
import { z as z152 } from "zod/v3";

// src/models/dialect.v2.schema.ts
import { z as z149 } from "zod/v3";
var DialectFontV2Schema = z149.object({
  fontFamily: z149.string(),
  fontUrl: z149.string().url()
});
var DialectV2Schema = z149.object({
  uid: DialectUidSchema,
  name: z149.string(),
  font: DialectFontV2Schema,
  order: z149.number().optional(),
  spokenByEntitiesUids: z149.array(EntityUidSchema).default([])
});

// src/models/entity.v2.schema.ts
import { z as z150 } from "zod/v3";
var EntityBaseV2Schema = z150.object({
  uid: EntityUidSchema,
  displayName: z150.string().optional(),
  description: z150.string().optional(),
  tagsUid: z150.array(TagUidSchema).default([]),
  sheetOverrides: z150.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV2Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV2Schema = EntityBaseV2Schema.extend({
  type: z150.literal("character")
});
var CreatureEntityV2Schema = EntityBaseV2Schema.extend({
  type: z150.literal("creature")
});
var GroupEntityV2Schema = EntityBaseV2Schema.extend({
  type: z150.literal("group"),
  ranks: z150.array(GroupRankV1Schema).default([]),
  charactersUids: z150.array(EntityUidSchema).default([])
});
var PlaceEntityV2Schema = EntityBaseV2Schema.merge(
  WithScenesV2Schema
).extend({ type: z150.literal("place") });
var ItemEntityV2Schema = EntityBaseV2Schema.extend({
  type: z150.literal("item")
});
var NoteEntityV2Schema = EntityBaseV2Schema.extend({
  type: z150.literal("note")
});
var AbilityEntityV2Schema = EntityBaseV2Schema.extend({
  type: z150.literal("ability")
});
var StoryEntityV2Schema = EntityBaseV2Schema.extend({
  type: z150.literal("story")
});
var EventEntityV2Schema = EntityBaseV2Schema.extend({
  type: z150.literal("event")
});
var EntityV2Schema = z150.discriminatedUnion("type", [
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
import { z as z151 } from "zod/v3";
var RandomTableRowV2Schema = z151.object({
  uid: RandomTableRowUidSchema,
  range: z151.number().default(1),
  content: z151.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV2Schema = z151.object({
  uid: RandomTableUidSchema,
  title: z151.string(),
  rows: z151.array(RandomTableRowV2Schema).default([])
});

// src/schemas/bypp.v4.schema.ts
var ParentAttributionV4Schema = z152.object({
  bundleName: z152.string().min(1),
  authorName: z152.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: z152.string().url().optional()
});
var BeyondPaperV4Schema = z152.object({
  // Format metadata
  version: z152.literal(4),
  format: z152.literal("bypp"),
  // Bundle metadata
  name: z152.string(),
  exportedAt: z152.string(),
  bundleVersion: z152.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z152.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z152.array(z152.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z152.array(DialectV2Schema).default([]),
  entities: z152.array(EntityV2Schema).default([]),
  pages: z152.array(PageV1Schema).default([]),
  chunks: z152.array(ChunkV2Schema).default([]),
  datasets: z152.array(DatasetV2Schema).default([]),
  variables: z152.array(VariableV2Schema).default([]),
  widgets: z152.array(WidgetV1Schema).default([]),
  sheets: z152.array(SheetV3Schema).default([]),
  dataTables: z152.array(DataTableV3Schema).default([]),
  randomTables: z152.array(RandomTableV2Schema).default([]),
  tags: z152.array(TagV2Schema).default([]),
  tagCategories: z152.array(TagCategoryV1Schema).default([]),
  scenes: z152.array(SceneV2Schema).default([]),
  sceneMaps: z152.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z152.array(SceneBackgroundV2Schema).default([]),
  assets: z152.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v51.schema.ts
var BeyondPaperV51Schema = z153.object({
  // Format metadata
  version: z153.literal(51),
  format: z153.literal("bypp"),
  // Bundle metadata
  name: z153.string(),
  exportedAt: z153.string(),
  bundleVersion: z153.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z153.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z153.array(z153.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z153.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z153.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z153.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z153.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z153.array(EntitySubtypeV43Schema).default([]),
  entities: z153.array(EntityV19Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z153.array(EntitySpawnV3Schema).default([]),
  pages: z153.array(PageV1Schema).default([]),
  chunks: z153.array(ChunkV49Schema).default([]),
  datasets: z153.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z153.array(AttributesSetV40Schema).default([]),
  variables: z153.array(VariableV23Schema).default([]),
  widgets: z153.array(WidgetV46Schema).default([]),
  sheets: z153.array(SheetV9Schema).default([]),
  dataTables: z153.array(DataTableV4Schema).default([]),
  randomTables: z153.array(RandomTableV48Schema).default([]),
  tags: z153.array(TagV3Schema).default([]),
  tagCategories: z153.array(TagCategoryV2Schema).default([]),
  scenes: z153.array(SceneV2Schema).default([]),
  sceneMaps: z153.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z153.array(SceneBackgroundV5Schema).default([]),
  assets: z153.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v1.schema.ts
import { z as z154 } from "zod/v3";
var BeyondPaperV1Schema = z154.object({
  // Format metadata
  version: z154.literal(1),
  format: z154.literal("bypp"),
  // Bundle metadata
  name: z154.string(),
  exportedAt: z154.string(),
  bundleVersion: z154.string(),
  // Content
  dialects: z154.array(DialectV1Schema),
  entities: z154.array(EntityV1Schema),
  pages: z154.array(PageV1Schema),
  chunks: z154.array(ChunkV1Schema),
  datasets: z154.array(DatasetV1Schema),
  variables: z154.array(VariableV1Schema),
  widgets: z154.array(WidgetV1Schema),
  randomTables: z154.array(RandomTableV1Schema),
  tags: z154.array(TagV1Schema),
  tagCategories: z154.array(TagCategoryV1Schema),
  scenes: z154.array(SceneV1Schema),
  sceneMaps: z154.array(SceneMapV1Schema),
  sceneBackgrounds: z154.array(SceneBackgroundV1Schema),
  assets: z154.array(AssetV1Schema)
});

// src/schemas/bypp.v2.schema.ts
import { z as z155 } from "zod/v3";
var BeyondPaperV2Schema = z155.object({
  // Format metadata
  version: z155.literal(2),
  format: z155.literal("bypp"),
  // Bundle metadata
  name: z155.string(),
  exportedAt: z155.string(),
  bundleVersion: z155.string(),
  // Content
  dialects: z155.array(DialectV1Schema),
  entities: z155.array(EntityV1Schema),
  pages: z155.array(PageV1Schema),
  chunks: z155.array(ChunkV1Schema),
  datasets: z155.array(DatasetV1Schema),
  variables: z155.array(VariableV2Schema),
  widgets: z155.array(WidgetV1Schema),
  sheets: z155.array(SheetV2Schema),
  dataTables: z155.array(DataTableV2Schema),
  randomTables: z155.array(RandomTableV1Schema),
  tags: z155.array(TagV1Schema),
  tagCategories: z155.array(TagCategoryV1Schema),
  scenes: z155.array(SceneV1Schema),
  sceneMaps: z155.array(SceneMapV1Schema),
  sceneBackgrounds: z155.array(SceneBackgroundV1Schema),
  assets: z155.array(AssetV1Schema)
});

// src/schemas/bypp.v5.schema.ts
import { z as z156 } from "zod/v3";
var BeyondPaperV5Schema = z156.object({
  // Format metadata
  version: z156.literal(5),
  format: z156.literal("bypp"),
  // Bundle metadata
  name: z156.string(),
  exportedAt: z156.string(),
  bundleVersion: z156.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z156.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z156.array(z156.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z156.array(DialectV2Schema).default([]),
  entities: z156.array(EntityV2Schema).default([]),
  pages: z156.array(PageV1Schema).default([]),
  chunks: z156.array(ChunkV2Schema).default([]),
  datasets: z156.array(DatasetV2Schema).default([]),
  variables: z156.array(VariableV5Schema).default([]),
  widgets: z156.array(WidgetV5Schema).default([]),
  sheets: z156.array(SheetV3Schema).default([]),
  dataTables: z156.array(DataTableV3Schema).default([]),
  randomTables: z156.array(RandomTableV2Schema).default([]),
  tags: z156.array(TagV2Schema).default([]),
  tagCategories: z156.array(TagCategoryV1Schema).default([]),
  scenes: z156.array(SceneV2Schema).default([]),
  sceneMaps: z156.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z156.array(SceneBackgroundV2Schema).default([]),
  assets: z156.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v6.schema.ts
import { z as z157 } from "zod/v3";
var BeyondPaperV6Schema = z157.object({
  // Format metadata
  version: z157.literal(6),
  format: z157.literal("bypp"),
  // Bundle metadata
  name: z157.string(),
  exportedAt: z157.string(),
  bundleVersion: z157.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z157.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z157.array(z157.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z157.array(DialectV2Schema).default([]),
  entities: z157.array(EntityV2Schema).default([]),
  pages: z157.array(PageV1Schema).default([]),
  chunks: z157.array(ChunkV2Schema).default([]),
  datasets: z157.array(DatasetV2Schema).default([]),
  variables: z157.array(VariableV6Schema).default([]),
  widgets: z157.array(WidgetV5Schema).default([]),
  sheets: z157.array(SheetV3Schema).default([]),
  dataTables: z157.array(DataTableV3Schema).default([]),
  randomTables: z157.array(RandomTableV2Schema).default([]),
  tags: z157.array(TagV2Schema).default([]),
  tagCategories: z157.array(TagCategoryV1Schema).default([]),
  scenes: z157.array(SceneV2Schema).default([]),
  sceneMaps: z157.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z157.array(SceneBackgroundV2Schema).default([]),
  assets: z157.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v7.schema.ts
import { z as z158 } from "zod/v3";
var BeyondPaperV7Schema = z158.object({
  // Format metadata
  version: z158.literal(7),
  format: z158.literal("bypp"),
  // Bundle metadata
  name: z158.string(),
  exportedAt: z158.string(),
  bundleVersion: z158.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z158.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z158.array(z158.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z158.array(DialectV2Schema).default([]),
  entities: z158.array(EntityV2Schema).default([]),
  pages: z158.array(PageV1Schema).default([]),
  chunks: z158.array(ChunkV2Schema).default([]),
  datasets: z158.array(DatasetV2Schema).default([]),
  variables: z158.array(VariableV6Schema).default([]),
  widgets: z158.array(WidgetV5Schema).default([]),
  sheets: z158.array(SheetV3Schema).default([]),
  dataTables: z158.array(DataTableV3Schema).default([]),
  randomTables: z158.array(RandomTableV7Schema).default([]),
  tags: z158.array(TagV2Schema).default([]),
  tagCategories: z158.array(TagCategoryV1Schema).default([]),
  scenes: z158.array(SceneV2Schema).default([]),
  sceneMaps: z158.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z158.array(SceneBackgroundV2Schema).default([]),
  assets: z158.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v8.schema.ts
import { z as z159 } from "zod/v3";
var BeyondPaperV8Schema = z159.object({
  // Format metadata
  version: z159.literal(8),
  format: z159.literal("bypp"),
  // Bundle metadata
  name: z159.string(),
  exportedAt: z159.string(),
  bundleVersion: z159.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z159.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z159.array(z159.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z159.array(DialectV2Schema).default([]),
  entities: z159.array(EntityV2Schema).default([]),
  pages: z159.array(PageV1Schema).default([]),
  chunks: z159.array(ChunkV2Schema).default([]),
  datasets: z159.array(DatasetV2Schema).default([]),
  variables: z159.array(VariableV6Schema).default([]),
  widgets: z159.array(WidgetV6Schema).default([]),
  sheets: z159.array(SheetV4Schema).default([]),
  dataTables: z159.array(DataTableV3Schema).default([]),
  randomTables: z159.array(RandomTableV7Schema).default([]),
  tags: z159.array(TagV2Schema).default([]),
  tagCategories: z159.array(TagCategoryV1Schema).default([]),
  scenes: z159.array(SceneV2Schema).default([]),
  sceneMaps: z159.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z159.array(SceneBackgroundV2Schema).default([]),
  assets: z159.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v9.schema.ts
import { z as z160 } from "zod/v3";
var BeyondPaperV9Schema = z160.object({
  // Format metadata
  version: z160.literal(9),
  format: z160.literal("bypp"),
  // Bundle metadata
  name: z160.string(),
  exportedAt: z160.string(),
  bundleVersion: z160.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z160.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z160.array(z160.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z160.array(DialectV2Schema).default([]),
  entities: z160.array(EntityV2Schema).default([]),
  pages: z160.array(PageV1Schema).default([]),
  chunks: z160.array(ChunkV2Schema).default([]),
  datasets: z160.array(DatasetV2Schema).default([]),
  variables: z160.array(VariableV7Schema).default([]),
  widgets: z160.array(WidgetV7Schema).default([]),
  sheets: z160.array(SheetV5Schema).default([]),
  dataTables: z160.array(DataTableV3Schema).default([]),
  randomTables: z160.array(RandomTableV7Schema).default([]),
  tags: z160.array(TagV2Schema).default([]),
  tagCategories: z160.array(TagCategoryV1Schema).default([]),
  scenes: z160.array(SceneV2Schema).default([]),
  sceneMaps: z160.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z160.array(SceneBackgroundV2Schema).default([]),
  assets: z160.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v10.schema.ts
import { z as z161 } from "zod/v3";
var BeyondPaperV10Schema = z161.object({
  // Format metadata
  version: z161.literal(10),
  format: z161.literal("bypp"),
  // Bundle metadata
  name: z161.string(),
  exportedAt: z161.string(),
  bundleVersion: z161.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z161.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z161.array(z161.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z161.array(DialectV2Schema).default([]),
  entities: z161.array(EntityV3Schema).default([]),
  pages: z161.array(PageV1Schema).default([]),
  chunks: z161.array(ChunkV2Schema).default([]),
  datasets: z161.array(DatasetV2Schema).default([]),
  variables: z161.array(VariableV7Schema).default([]),
  widgets: z161.array(WidgetV7Schema).default([]),
  sheets: z161.array(SheetV6Schema).default([]),
  dataTables: z161.array(DataTableV3Schema).default([]),
  randomTables: z161.array(RandomTableV7Schema).default([]),
  tags: z161.array(TagV2Schema).default([]),
  tagCategories: z161.array(TagCategoryV1Schema).default([]),
  scenes: z161.array(SceneV2Schema).default([]),
  sceneMaps: z161.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z161.array(SceneBackgroundV3Schema).default([]),
  assets: z161.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v11.schema.ts
import { z as z162 } from "zod/v3";
var BeyondPaperV11Schema = z162.object({
  // Format metadata
  version: z162.literal(11),
  format: z162.literal("bypp"),
  // Bundle metadata
  name: z162.string(),
  exportedAt: z162.string(),
  bundleVersion: z162.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z162.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z162.array(z162.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z162.array(DialectV2Schema).default([]),
  entities: z162.array(EntityV3Schema).default([]),
  pages: z162.array(PageV1Schema).default([]),
  chunks: z162.array(ChunkV11Schema).default([]),
  datasets: z162.array(DatasetV2Schema).default([]),
  variables: z162.array(VariableV7Schema).default([]),
  widgets: z162.array(WidgetV7Schema).default([]),
  sheets: z162.array(SheetV6Schema).default([]),
  dataTables: z162.array(DataTableV3Schema).default([]),
  randomTables: z162.array(RandomTableV7Schema).default([]),
  tags: z162.array(TagV2Schema).default([]),
  tagCategories: z162.array(TagCategoryV1Schema).default([]),
  scenes: z162.array(SceneV2Schema).default([]),
  sceneMaps: z162.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z162.array(SceneBackgroundV3Schema).default([]),
  assets: z162.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v12.schema.ts
import { z as z163 } from "zod/v3";
var BeyondPaperV12Schema = z163.object({
  // Format metadata
  version: z163.literal(12),
  format: z163.literal("bypp"),
  // Bundle metadata
  name: z163.string(),
  exportedAt: z163.string(),
  bundleVersion: z163.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z163.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z163.array(z163.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z163.array(DialectV2Schema).default([]),
  entities: z163.array(EntityV3Schema).default([]),
  pages: z163.array(PageV1Schema).default([]),
  chunks: z163.array(ChunkV11Schema).default([]),
  datasets: z163.array(DatasetV2Schema).default([]),
  variables: z163.array(VariableV7Schema).default([]),
  widgets: z163.array(WidgetV8Schema).default([]),
  sheets: z163.array(SheetV6Schema).default([]),
  dataTables: z163.array(DataTableV3Schema).default([]),
  randomTables: z163.array(RandomTableV7Schema).default([]),
  tags: z163.array(TagV2Schema).default([]),
  tagCategories: z163.array(TagCategoryV1Schema).default([]),
  scenes: z163.array(SceneV2Schema).default([]),
  sceneMaps: z163.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z163.array(SceneBackgroundV3Schema).default([]),
  assets: z163.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v13.schema.ts
import { z as z164 } from "zod/v3";
var BeyondPaperV13Schema = z164.object({
  // Format metadata
  version: z164.literal(13),
  format: z164.literal("bypp"),
  // Bundle metadata
  name: z164.string(),
  exportedAt: z164.string(),
  bundleVersion: z164.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z164.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z164.array(z164.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z164.array(DialectV2Schema).default([]),
  entities: z164.array(EntityV4Schema).default([]),
  pages: z164.array(PageV1Schema).default([]),
  chunks: z164.array(ChunkV11Schema).default([]),
  datasets: z164.array(DatasetV2Schema).default([]),
  variables: z164.array(VariableV7Schema).default([]),
  widgets: z164.array(WidgetV9Schema).default([]),
  sheets: z164.array(SheetV7Schema).default([]),
  dataTables: z164.array(DataTableV3Schema).default([]),
  randomTables: z164.array(RandomTableV7Schema).default([]),
  tags: z164.array(TagV2Schema).default([]),
  tagCategories: z164.array(TagCategoryV1Schema).default([]),
  scenes: z164.array(SceneV2Schema).default([]),
  sceneMaps: z164.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z164.array(SceneBackgroundV4Schema).default([]),
  assets: z164.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v14.schema.ts
import { z as z165 } from "zod/v3";

// src/models/bundle-image.v14.schema.ts
var BundleImageV14Schema = WithImagesUrlsV3Schema.merge(WithCreditV1Schema);

// src/schemas/bypp.v14.schema.ts
var BeyondPaperV14Schema = z165.object({
  // Format metadata
  version: z165.literal(14),
  format: z165.literal("bypp"),
  // Bundle metadata
  name: z165.string(),
  exportedAt: z165.string(),
  bundleVersion: z165.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z165.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z165.array(z165.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z165.array(DialectV2Schema).default([]),
  entities: z165.array(EntityV4Schema).default([]),
  pages: z165.array(PageV1Schema).default([]),
  chunks: z165.array(ChunkV11Schema).default([]),
  datasets: z165.array(DatasetV2Schema).default([]),
  variables: z165.array(VariableV7Schema).default([]),
  widgets: z165.array(WidgetV9Schema).default([]),
  sheets: z165.array(SheetV7Schema).default([]),
  dataTables: z165.array(DataTableV3Schema).default([]),
  randomTables: z165.array(RandomTableV7Schema).default([]),
  tags: z165.array(TagV2Schema).default([]),
  tagCategories: z165.array(TagCategoryV1Schema).default([]),
  scenes: z165.array(SceneV2Schema).default([]),
  sceneMaps: z165.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z165.array(SceneBackgroundV4Schema).default([]),
  assets: z165.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v15.schema.ts
import { z as z166 } from "zod/v3";
var BeyondPaperV15Schema = z166.object({
  // Format metadata
  version: z166.literal(15),
  format: z166.literal("bypp"),
  // Bundle metadata
  name: z166.string(),
  exportedAt: z166.string(),
  bundleVersion: z166.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z166.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z166.array(z166.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z166.array(DialectV3Schema).default([]),
  entities: z166.array(EntityV4Schema).default([]),
  pages: z166.array(PageV1Schema).default([]),
  chunks: z166.array(ChunkV11Schema).default([]),
  datasets: z166.array(DatasetV2Schema).default([]),
  variables: z166.array(VariableV7Schema).default([]),
  widgets: z166.array(WidgetV9Schema).default([]),
  sheets: z166.array(SheetV7Schema).default([]),
  dataTables: z166.array(DataTableV3Schema).default([]),
  randomTables: z166.array(RandomTableV7Schema).default([]),
  tags: z166.array(TagV2Schema).default([]),
  tagCategories: z166.array(TagCategoryV1Schema).default([]),
  scenes: z166.array(SceneV2Schema).default([]),
  sceneMaps: z166.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z166.array(SceneBackgroundV4Schema).default([]),
  assets: z166.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v16.schema.ts
import { z as z167 } from "zod/v3";
var BeyondPaperV16Schema = z167.object({
  // Format metadata
  version: z167.literal(16),
  format: z167.literal("bypp"),
  // Bundle metadata
  name: z167.string(),
  exportedAt: z167.string(),
  bundleVersion: z167.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z167.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z167.array(z167.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z167.array(DialectV3Schema).default([]),
  entities: z167.array(EntityV4Schema).default([]),
  pages: z167.array(PageV1Schema).default([]),
  chunks: z167.array(ChunkV11Schema).default([]),
  datasets: z167.array(DatasetV2Schema).default([]),
  variables: z167.array(VariableV8Schema).default([]),
  widgets: z167.array(WidgetV9Schema).default([]),
  sheets: z167.array(SheetV7Schema).default([]),
  dataTables: z167.array(DataTableV3Schema).default([]),
  randomTables: z167.array(RandomTableV7Schema).default([]),
  tags: z167.array(TagV2Schema).default([]),
  tagCategories: z167.array(TagCategoryV1Schema).default([]),
  scenes: z167.array(SceneV2Schema).default([]),
  sceneMaps: z167.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z167.array(SceneBackgroundV4Schema).default([]),
  assets: z167.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v17.schema.ts
import { z as z168 } from "zod/v3";
var BeyondPaperV17Schema = z168.object({
  // Format metadata
  version: z168.literal(17),
  format: z168.literal("bypp"),
  // Bundle metadata
  name: z168.string(),
  exportedAt: z168.string(),
  bundleVersion: z168.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z168.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z168.array(z168.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z168.array(DialectV3Schema).default([]),
  entities: z168.array(EntityV4Schema).default([]),
  pages: z168.array(PageV1Schema).default([]),
  chunks: z168.array(ChunkV11Schema).default([]),
  datasets: z168.array(DatasetV2Schema).default([]),
  variables: z168.array(VariableV8Schema).default([]),
  widgets: z168.array(WidgetV9Schema).default([]),
  sheets: z168.array(SheetV7Schema).default([]),
  dataTables: z168.array(DataTableV3Schema).default([]),
  randomTables: z168.array(RandomTableV7Schema).default([]),
  tags: z168.array(TagV3Schema).default([]),
  tagCategories: z168.array(TagCategoryV2Schema).default([]),
  scenes: z168.array(SceneV2Schema).default([]),
  sceneMaps: z168.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z168.array(SceneBackgroundV4Schema).default([]),
  assets: z168.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v18.schema.ts
import { z as z169 } from "zod/v3";
var BeyondPaperV18Schema = z169.object({
  // Format metadata
  version: z169.literal(18),
  format: z169.literal("bypp"),
  // Bundle metadata
  name: z169.string(),
  exportedAt: z169.string(),
  bundleVersion: z169.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z169.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z169.array(z169.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z169.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z169.array(DialectV3Schema).default([]),
  entities: z169.array(EntityV4Schema).default([]),
  pages: z169.array(PageV1Schema).default([]),
  chunks: z169.array(ChunkV11Schema).default([]),
  datasets: z169.array(DatasetV2Schema).default([]),
  variables: z169.array(VariableV8Schema).default([]),
  widgets: z169.array(WidgetV9Schema).default([]),
  sheets: z169.array(SheetV7Schema).default([]),
  dataTables: z169.array(DataTableV3Schema).default([]),
  randomTables: z169.array(RandomTableV7Schema).default([]),
  tags: z169.array(TagV3Schema).default([]),
  tagCategories: z169.array(TagCategoryV2Schema).default([]),
  scenes: z169.array(SceneV2Schema).default([]),
  sceneMaps: z169.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z169.array(SceneBackgroundV4Schema).default([]),
  assets: z169.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v19.schema.ts
import { z as z171 } from "zod/v3";

// src/models/widget.v10.schema.ts
import { z as z170 } from "zod/v3";
var WidgetEntityGridV10Schema = WidgetBaseV1Schema.extend({
  type: z170.literal("entityGrid"),
  gapX: z170.number().optional(),
  gapY: z170.number().optional(),
  listOptionStyle: z170.string().optional(),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional(),
  imageWidth: z170.number().optional(),
  imageHeight: z170.number().optional()
}).merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV10Schema = z170.discriminatedUnion("type", [
  ...WidgetV9Schema.options,
  WidgetEntityGridV10Schema
]);

// src/schemas/bypp.v19.schema.ts
var BeyondPaperV19Schema = z171.object({
  // Format metadata
  version: z171.literal(19),
  format: z171.literal("bypp"),
  // Bundle metadata
  name: z171.string(),
  exportedAt: z171.string(),
  bundleVersion: z171.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z171.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z171.array(z171.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z171.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z171.array(DialectV3Schema).default([]),
  entities: z171.array(EntityV4Schema).default([]),
  pages: z171.array(PageV1Schema).default([]),
  chunks: z171.array(ChunkV11Schema).default([]),
  datasets: z171.array(DatasetV2Schema).default([]),
  variables: z171.array(VariableV9Schema).default([]),
  widgets: z171.array(WidgetV10Schema).default([]),
  sheets: z171.array(SheetV7Schema).default([]),
  dataTables: z171.array(DataTableV3Schema).default([]),
  randomTables: z171.array(RandomTableV7Schema).default([]),
  tags: z171.array(TagV3Schema).default([]),
  tagCategories: z171.array(TagCategoryV2Schema).default([]),
  scenes: z171.array(SceneV2Schema).default([]),
  sceneMaps: z171.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z171.array(SceneBackgroundV4Schema).default([]),
  assets: z171.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v20.schema.ts
import { z as z174 } from "zod/v3";

// src/models/entity.v5.schema.ts
import { z as z173 } from "zod/v3";

// src/models/entity-action.v1.schema.ts
import { z as z172 } from "zod/v3";
var EntityActionV1Schema = z172.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: z172.number().nullable().optional(),
  type: z172.literal("roll"),
  diceFormula: z172.string().optional()
});

// src/models/entity.v5.schema.ts
var EntityBaseV5Schema = EntityBaseV4Schema.extend({
  actions: z173.array(EntityActionV1Schema).default([])
});
var CharacterEntityV5Schema = EntityBaseV5Schema.extend({
  type: z173.literal("character")
});
var CreatureEntityV5Schema = EntityBaseV5Schema.extend({
  type: z173.literal("creature")
});
var GroupEntityV5Schema = EntityBaseV5Schema.extend({
  type: z173.literal("group"),
  ranks: z173.array(GroupRankV1Schema).default([]),
  charactersUids: z173.array(EntityUidSchema).default([])
});
var PlaceEntityV5Schema = EntityBaseV5Schema.merge(
  WithScenesV2Schema
).extend({ type: z173.literal("place") });
var ItemEntityV5Schema = EntityBaseV5Schema.extend({
  type: z173.literal("item")
});
var NoteEntityV5Schema = EntityBaseV5Schema.extend({
  type: z173.literal("note")
});
var AbilityEntityV5Schema = EntityBaseV5Schema.extend({
  type: z173.literal("ability")
});
var StoryEntityV5Schema = EntityBaseV5Schema.extend({
  type: z173.literal("story")
});
var EventEntityV5Schema = EntityBaseV5Schema.extend({
  type: z173.literal("event")
});
var EntityV5Schema = z173.discriminatedUnion("type", [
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
var BeyondPaperV20Schema = z174.object({
  // Format metadata
  version: z174.literal(20),
  format: z174.literal("bypp"),
  // Bundle metadata
  name: z174.string(),
  exportedAt: z174.string(),
  bundleVersion: z174.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z174.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z174.array(z174.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z174.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z174.array(DialectV3Schema).default([]),
  entities: z174.array(EntityV5Schema).default([]),
  pages: z174.array(PageV1Schema).default([]),
  chunks: z174.array(ChunkV11Schema).default([]),
  datasets: z174.array(DatasetV2Schema).default([]),
  variables: z174.array(VariableV9Schema).default([]),
  widgets: z174.array(WidgetV10Schema).default([]),
  sheets: z174.array(SheetV7Schema).default([]),
  dataTables: z174.array(DataTableV3Schema).default([]),
  randomTables: z174.array(RandomTableV7Schema).default([]),
  tags: z174.array(TagV3Schema).default([]),
  tagCategories: z174.array(TagCategoryV2Schema).default([]),
  scenes: z174.array(SceneV2Schema).default([]),
  sceneMaps: z174.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z174.array(SceneBackgroundV4Schema).default([]),
  assets: z174.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v21.schema.ts
import { z as z175 } from "zod/v3";
var BeyondPaperV21Schema = z175.object({
  // Format metadata
  version: z175.literal(21),
  format: z175.literal("bypp"),
  // Bundle metadata
  name: z175.string(),
  exportedAt: z175.string(),
  bundleVersion: z175.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z175.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z175.array(z175.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z175.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z175.array(DialectV3Schema).default([]),
  entities: z175.array(EntityV5Schema).default([]),
  pages: z175.array(PageV1Schema).default([]),
  chunks: z175.array(ChunkV12Schema).default([]),
  datasets: z175.array(DatasetV2Schema).default([]),
  variables: z175.array(VariableV9Schema).default([]),
  widgets: z175.array(WidgetV10Schema).default([]),
  sheets: z175.array(SheetV7Schema).default([]),
  dataTables: z175.array(DataTableV3Schema).default([]),
  randomTables: z175.array(RandomTableV7Schema).default([]),
  tags: z175.array(TagV3Schema).default([]),
  tagCategories: z175.array(TagCategoryV2Schema).default([]),
  scenes: z175.array(SceneV2Schema).default([]),
  sceneMaps: z175.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z175.array(SceneBackgroundV4Schema).default([]),
  assets: z175.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v22.schema.ts
import { z as z177 } from "zod/v3";

// src/models/widget.v11.schema.ts
import { z as z176 } from "zod/v3";
var WidgetV11Schema = z176.discriminatedUnion("type", [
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
var BeyondPaperV22Schema = z177.object({
  // Format metadata
  version: z177.literal(22),
  format: z177.literal("bypp"),
  // Bundle metadata
  name: z177.string(),
  exportedAt: z177.string(),
  bundleVersion: z177.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z177.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z177.array(z177.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z177.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z177.array(DialectV3Schema).default([]),
  entities: z177.array(EntityV5Schema).default([]),
  pages: z177.array(PageV1Schema).default([]),
  chunks: z177.array(ChunkV12Schema).default([]),
  datasets: z177.array(DatasetV2Schema).default([]),
  variables: z177.array(VariableV9Schema).default([]),
  widgets: z177.array(WidgetV11Schema).default([]),
  sheets: z177.array(SheetV7Schema).default([]),
  dataTables: z177.array(DataTableV3Schema).default([]),
  randomTables: z177.array(RandomTableV7Schema).default([]),
  tags: z177.array(TagV3Schema).default([]),
  tagCategories: z177.array(TagCategoryV2Schema).default([]),
  scenes: z177.array(SceneV2Schema).default([]),
  sceneMaps: z177.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z177.array(SceneBackgroundV4Schema).default([]),
  assets: z177.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v23.schema.ts
import { z as z179 } from "zod/v3";

// src/models/widget.v12.schema.ts
import { z as z178 } from "zod/v3";
var WidgetV12Schema = z178.discriminatedUnion("type", [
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
var BeyondPaperV23Schema = z179.object({
  // Format metadata
  version: z179.literal(23),
  format: z179.literal("bypp"),
  // Bundle metadata
  name: z179.string(),
  exportedAt: z179.string(),
  bundleVersion: z179.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z179.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z179.array(z179.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z179.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z179.array(DialectV3Schema).default([]),
  entities: z179.array(EntityV5Schema).default([]),
  pages: z179.array(PageV1Schema).default([]),
  chunks: z179.array(ChunkV12Schema).default([]),
  datasets: z179.array(DatasetV2Schema).default([]),
  variables: z179.array(VariableV9Schema).default([]),
  widgets: z179.array(WidgetV12Schema).default([]),
  sheets: z179.array(SheetV7Schema).default([]),
  dataTables: z179.array(DataTableV3Schema).default([]),
  randomTables: z179.array(RandomTableV7Schema).default([]),
  tags: z179.array(TagV3Schema).default([]),
  tagCategories: z179.array(TagCategoryV2Schema).default([]),
  scenes: z179.array(SceneV2Schema).default([]),
  sceneMaps: z179.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z179.array(SceneBackgroundV4Schema).default([]),
  assets: z179.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v24.schema.ts
import { z as z181 } from "zod/v3";

// src/models/widget.v13.schema.ts
import { z as z180 } from "zod/v3";
var WidgetV13Schema = z180.discriminatedUnion("type", [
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
var BeyondPaperV24Schema = z181.object({
  // Format metadata
  version: z181.literal(24),
  format: z181.literal("bypp"),
  // Bundle metadata
  name: z181.string(),
  exportedAt: z181.string(),
  bundleVersion: z181.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z181.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z181.array(z181.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z181.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z181.array(DialectV3Schema).default([]),
  entities: z181.array(EntityV5Schema).default([]),
  pages: z181.array(PageV1Schema).default([]),
  chunks: z181.array(ChunkV12Schema).default([]),
  datasets: z181.array(DatasetV2Schema).default([]),
  variables: z181.array(VariableV9Schema).default([]),
  widgets: z181.array(WidgetV13Schema).default([]),
  sheets: z181.array(SheetV7Schema).default([]),
  dataTables: z181.array(DataTableV3Schema).default([]),
  randomTables: z181.array(RandomTableV7Schema).default([]),
  tags: z181.array(TagV3Schema).default([]),
  tagCategories: z181.array(TagCategoryV2Schema).default([]),
  scenes: z181.array(SceneV2Schema).default([]),
  sceneMaps: z181.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z181.array(SceneBackgroundV4Schema).default([]),
  assets: z181.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v25.schema.ts
import { z as z182 } from "zod/v3";
var BeyondPaperV25Schema = z182.object({
  // Format metadata
  version: z182.literal(25),
  format: z182.literal("bypp"),
  // Bundle metadata
  name: z182.string(),
  exportedAt: z182.string(),
  bundleVersion: z182.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z182.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z182.array(z182.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z182.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25: a document that says nothing here is
  // painted by whatever surrounds it, which is what they all were.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z182.array(DialectV3Schema).default([]),
  entities: z182.array(EntityV5Schema).default([]),
  pages: z182.array(PageV1Schema).default([]),
  chunks: z182.array(ChunkV12Schema).default([]),
  datasets: z182.array(DatasetV2Schema).default([]),
  variables: z182.array(VariableV9Schema).default([]),
  widgets: z182.array(WidgetV13Schema).default([]),
  sheets: z182.array(SheetV7Schema).default([]),
  dataTables: z182.array(DataTableV3Schema).default([]),
  randomTables: z182.array(RandomTableV7Schema).default([]),
  tags: z182.array(TagV3Schema).default([]),
  tagCategories: z182.array(TagCategoryV2Schema).default([]),
  scenes: z182.array(SceneV2Schema).default([]),
  sceneMaps: z182.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z182.array(SceneBackgroundV4Schema).default([]),
  assets: z182.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v26.schema.ts
import { z as z183 } from "zod/v3";
var BeyondPaperV26Schema = z183.object({
  // Format metadata
  version: z183.literal(26),
  format: z183.literal("bypp"),
  // Bundle metadata
  name: z183.string(),
  exportedAt: z183.string(),
  bundleVersion: z183.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z183.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z183.array(z183.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z183.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z183.array(DialectV3Schema).default([]),
  entities: z183.array(EntityV6Schema).default([]),
  pages: z183.array(PageV1Schema).default([]),
  chunks: z183.array(ChunkV12Schema).default([]),
  datasets: z183.array(DatasetV2Schema).default([]),
  variables: z183.array(VariableV10Schema).default([]),
  widgets: z183.array(WidgetV13Schema).default([]),
  sheets: z183.array(SheetV7Schema).default([]),
  dataTables: z183.array(DataTableV3Schema).default([]),
  randomTables: z183.array(RandomTableV7Schema).default([]),
  tags: z183.array(TagV3Schema).default([]),
  tagCategories: z183.array(TagCategoryV2Schema).default([]),
  scenes: z183.array(SceneV2Schema).default([]),
  sceneMaps: z183.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z183.array(SceneBackgroundV4Schema).default([]),
  assets: z183.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v27.schema.ts
import { z as z184 } from "zod/v3";
var BeyondPaperV27Schema = z184.object({
  // Format metadata
  version: z184.literal(27),
  format: z184.literal("bypp"),
  // Bundle metadata
  name: z184.string(),
  exportedAt: z184.string(),
  bundleVersion: z184.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z184.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z184.array(z184.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z184.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z184.array(DialectV3Schema).default([]),
  entities: z184.array(EntityV6Schema).default([]),
  pages: z184.array(PageV1Schema).default([]),
  chunks: z184.array(ChunkV12Schema).default([]),
  datasets: z184.array(DatasetV2Schema).default([]),
  variables: z184.array(VariableV11Schema).default([]),
  widgets: z184.array(WidgetV13Schema).default([]),
  sheets: z184.array(SheetV7Schema).default([]),
  dataTables: z184.array(DataTableV4Schema).default([]),
  randomTables: z184.array(RandomTableV7Schema).default([]),
  tags: z184.array(TagV3Schema).default([]),
  tagCategories: z184.array(TagCategoryV2Schema).default([]),
  scenes: z184.array(SceneV2Schema).default([]),
  sceneMaps: z184.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z184.array(SceneBackgroundV4Schema).default([]),
  assets: z184.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v28.schema.ts
import { z as z186 } from "zod/v3";

// src/models/entity-spawn.v1.schema.ts
import { z as z185 } from "zod/v3";
var EntitySpawnV1Schema = z185.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  ownerUid: EntityUidSchema.optional(),
  label: z185.string().optional()
}).merge(WithDataV1Schema);

// src/schemas/bypp.v28.schema.ts
var BeyondPaperV28Schema = z186.object({
  // Format metadata
  version: z186.literal(28),
  format: z186.literal("bypp"),
  // Bundle metadata
  name: z186.string(),
  exportedAt: z186.string(),
  bundleVersion: z186.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z186.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z186.array(z186.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z186.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z186.array(DialectV3Schema).default([]),
  entities: z186.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z186.array(EntitySpawnV1Schema).default([]),
  pages: z186.array(PageV1Schema).default([]),
  chunks: z186.array(ChunkV12Schema).default([]),
  datasets: z186.array(DatasetV2Schema).default([]),
  variables: z186.array(VariableV12Schema).default([]),
  widgets: z186.array(WidgetV13Schema).default([]),
  sheets: z186.array(SheetV7Schema).default([]),
  dataTables: z186.array(DataTableV4Schema).default([]),
  randomTables: z186.array(RandomTableV7Schema).default([]),
  tags: z186.array(TagV3Schema).default([]),
  tagCategories: z186.array(TagCategoryV2Schema).default([]),
  scenes: z186.array(SceneV2Schema).default([]),
  sceneMaps: z186.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z186.array(SceneBackgroundV4Schema).default([]),
  assets: z186.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v29.schema.ts
import { z as z187 } from "zod/v3";
var BeyondPaperV29Schema = z187.object({
  // Format metadata
  version: z187.literal(29),
  format: z187.literal("bypp"),
  // Bundle metadata
  name: z187.string(),
  exportedAt: z187.string(),
  bundleVersion: z187.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z187.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z187.array(z187.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z187.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z187.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z187.array(DialectV3Schema).default([]),
  entities: z187.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z187.array(EntitySpawnV1Schema).default([]),
  pages: z187.array(PageV1Schema).default([]),
  chunks: z187.array(ChunkV12Schema).default([]),
  datasets: z187.array(DatasetV2Schema).default([]),
  variables: z187.array(VariableV12Schema).default([]),
  widgets: z187.array(WidgetV13Schema).default([]),
  sheets: z187.array(SheetV7Schema).default([]),
  dataTables: z187.array(DataTableV4Schema).default([]),
  randomTables: z187.array(RandomTableV7Schema).default([]),
  tags: z187.array(TagV3Schema).default([]),
  tagCategories: z187.array(TagCategoryV2Schema).default([]),
  scenes: z187.array(SceneV2Schema).default([]),
  sceneMaps: z187.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z187.array(SceneBackgroundV4Schema).default([]),
  assets: z187.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v30.schema.ts
import { z as z188 } from "zod/v3";
var BeyondPaperV30Schema = z188.object({
  // Format metadata
  version: z188.literal(30),
  format: z188.literal("bypp"),
  // Bundle metadata
  name: z188.string(),
  exportedAt: z188.string(),
  bundleVersion: z188.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z188.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z188.array(z188.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z188.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z188.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z188.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z188.array(EntitySubtypeV30Schema).default([]),
  entities: z188.array(EntityV7Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z188.array(EntitySpawnV1Schema).default([]),
  pages: z188.array(PageV1Schema).default([]),
  chunks: z188.array(ChunkV12Schema).default([]),
  datasets: z188.array(DatasetV3Schema).default([]),
  variables: z188.array(VariableV12Schema).default([]),
  widgets: z188.array(WidgetV13Schema).default([]),
  sheets: z188.array(SheetV7Schema).default([]),
  dataTables: z188.array(DataTableV4Schema).default([]),
  randomTables: z188.array(RandomTableV7Schema).default([]),
  tags: z188.array(TagV3Schema).default([]),
  tagCategories: z188.array(TagCategoryV2Schema).default([]),
  scenes: z188.array(SceneV2Schema).default([]),
  sceneMaps: z188.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z188.array(SceneBackgroundV4Schema).default([]),
  assets: z188.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v31.schema.ts
import { z as z189 } from "zod/v3";
var BeyondPaperV31Schema = z189.object({
  // Format metadata
  version: z189.literal(31),
  format: z189.literal("bypp"),
  // Bundle metadata
  name: z189.string(),
  exportedAt: z189.string(),
  bundleVersion: z189.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z189.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z189.array(z189.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z189.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z189.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z189.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z189.array(EntitySubtypeV30Schema).default([]),
  entities: z189.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z189.array(EntitySpawnV2Schema).default([]),
  pages: z189.array(PageV1Schema).default([]),
  chunks: z189.array(ChunkV12Schema).default([]),
  datasets: z189.array(DatasetV4Schema).default([]),
  variables: z189.array(VariableV13Schema).default([]),
  widgets: z189.array(WidgetV14Schema).default([]),
  sheets: z189.array(SheetV8Schema).default([]),
  dataTables: z189.array(DataTableV4Schema).default([]),
  randomTables: z189.array(RandomTableV7Schema).default([]),
  tags: z189.array(TagV3Schema).default([]),
  tagCategories: z189.array(TagCategoryV2Schema).default([]),
  scenes: z189.array(SceneV2Schema).default([]),
  sceneMaps: z189.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z189.array(SceneBackgroundV4Schema).default([]),
  assets: z189.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v32.schema.ts
import { z as z190 } from "zod/v3";
var BeyondPaperV32Schema = z190.object({
  // Format metadata
  version: z190.literal(32),
  format: z190.literal("bypp"),
  // Bundle metadata
  name: z190.string(),
  exportedAt: z190.string(),
  bundleVersion: z190.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z190.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z190.array(z190.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z190.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z190.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z190.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z190.array(EntitySubtypeV30Schema).default([]),
  entities: z190.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z190.array(EntitySpawnV2Schema).default([]),
  pages: z190.array(PageV1Schema).default([]),
  chunks: z190.array(ChunkV12Schema).default([]),
  datasets: z190.array(DatasetV4Schema).default([]),
  variables: z190.array(VariableV13Schema).default([]),
  widgets: z190.array(WidgetV15Schema).default([]),
  sheets: z190.array(SheetV8Schema).default([]),
  dataTables: z190.array(DataTableV4Schema).default([]),
  randomTables: z190.array(RandomTableV7Schema).default([]),
  tags: z190.array(TagV3Schema).default([]),
  tagCategories: z190.array(TagCategoryV2Schema).default([]),
  scenes: z190.array(SceneV2Schema).default([]),
  sceneMaps: z190.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z190.array(SceneBackgroundV4Schema).default([]),
  assets: z190.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v33.schema.ts
import { z as z191 } from "zod/v3";
var BeyondPaperV33Schema = z191.object({
  // Format metadata
  version: z191.literal(33),
  format: z191.literal("bypp"),
  // Bundle metadata
  name: z191.string(),
  exportedAt: z191.string(),
  bundleVersion: z191.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z191.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z191.array(z191.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z191.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z191.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z191.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z191.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z191.array(EntitySubtypeV30Schema).default([]),
  entities: z191.array(EntityV9Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z191.array(EntitySpawnV2Schema).default([]),
  pages: z191.array(PageV1Schema).default([]),
  chunks: z191.array(ChunkV12Schema).default([]),
  datasets: z191.array(DatasetV4Schema).default([]),
  variables: z191.array(VariableV13Schema).default([]),
  widgets: z191.array(WidgetV16Schema).default([]),
  sheets: z191.array(SheetV9Schema).default([]),
  dataTables: z191.array(DataTableV4Schema).default([]),
  randomTables: z191.array(RandomTableV7Schema).default([]),
  tags: z191.array(TagV3Schema).default([]),
  tagCategories: z191.array(TagCategoryV2Schema).default([]),
  scenes: z191.array(SceneV2Schema).default([]),
  sceneMaps: z191.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z191.array(SceneBackgroundV5Schema).default([]),
  assets: z191.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v34.schema.ts
import { z as z192 } from "zod/v3";
var BeyondPaperV34Schema = z192.object({
  // Format metadata
  version: z192.literal(34),
  format: z192.literal("bypp"),
  // Bundle metadata
  name: z192.string(),
  exportedAt: z192.string(),
  bundleVersion: z192.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z192.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z192.array(z192.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z192.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z192.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z192.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z192.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z192.array(EntitySubtypeV30Schema).default([]),
  entities: z192.array(EntityV10Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z192.array(EntitySpawnV2Schema).default([]),
  pages: z192.array(PageV1Schema).default([]),
  chunks: z192.array(ChunkV12Schema).default([]),
  datasets: z192.array(DatasetV4Schema).default([]),
  variables: z192.array(VariableV13Schema).default([]),
  widgets: z192.array(WidgetV16Schema).default([]),
  sheets: z192.array(SheetV9Schema).default([]),
  dataTables: z192.array(DataTableV4Schema).default([]),
  randomTables: z192.array(RandomTableV7Schema).default([]),
  tags: z192.array(TagV3Schema).default([]),
  tagCategories: z192.array(TagCategoryV2Schema).default([]),
  scenes: z192.array(SceneV2Schema).default([]),
  sceneMaps: z192.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z192.array(SceneBackgroundV5Schema).default([]),
  assets: z192.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v35.schema.ts
import { z as z193 } from "zod/v3";
var BeyondPaperV35Schema = z193.object({
  // Format metadata
  version: z193.literal(35),
  format: z193.literal("bypp"),
  // Bundle metadata
  name: z193.string(),
  exportedAt: z193.string(),
  bundleVersion: z193.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z193.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z193.array(z193.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z193.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z193.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z193.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z193.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z193.array(EntitySubtypeV30Schema).default([]),
  entities: z193.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z193.array(EntitySpawnV3Schema).default([]),
  pages: z193.array(PageV1Schema).default([]),
  chunks: z193.array(ChunkV12Schema).default([]),
  datasets: z193.array(DatasetV4Schema).default([]),
  variables: z193.array(VariableV13Schema).default([]),
  widgets: z193.array(WidgetV16Schema).default([]),
  sheets: z193.array(SheetV9Schema).default([]),
  dataTables: z193.array(DataTableV4Schema).default([]),
  randomTables: z193.array(RandomTableV7Schema).default([]),
  tags: z193.array(TagV3Schema).default([]),
  tagCategories: z193.array(TagCategoryV2Schema).default([]),
  scenes: z193.array(SceneV2Schema).default([]),
  sceneMaps: z193.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z193.array(SceneBackgroundV5Schema).default([]),
  assets: z193.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v36.schema.ts
import { z as z194 } from "zod/v3";
var BeyondPaperV36Schema = z194.object({
  // Format metadata
  version: z194.literal(36),
  format: z194.literal("bypp"),
  // Bundle metadata
  name: z194.string(),
  exportedAt: z194.string(),
  bundleVersion: z194.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z194.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z194.array(z194.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z194.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z194.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z194.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z194.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z194.array(EntitySubtypeV30Schema).default([]),
  entities: z194.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z194.array(EntitySpawnV3Schema).default([]),
  pages: z194.array(PageV1Schema).default([]),
  chunks: z194.array(ChunkV12Schema).default([]),
  datasets: z194.array(DatasetV5Schema).default([]),
  variables: z194.array(VariableV14Schema).default([]),
  widgets: z194.array(WidgetV17Schema).default([]),
  sheets: z194.array(SheetV9Schema).default([]),
  dataTables: z194.array(DataTableV4Schema).default([]),
  randomTables: z194.array(RandomTableV7Schema).default([]),
  tags: z194.array(TagV3Schema).default([]),
  tagCategories: z194.array(TagCategoryV2Schema).default([]),
  scenes: z194.array(SceneV2Schema).default([]),
  sceneMaps: z194.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z194.array(SceneBackgroundV5Schema).default([]),
  assets: z194.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v37.schema.ts
import { z as z195 } from "zod/v3";
var BeyondPaperV37Schema = z195.object({
  // Format metadata
  version: z195.literal(37),
  format: z195.literal("bypp"),
  // Bundle metadata
  name: z195.string(),
  exportedAt: z195.string(),
  bundleVersion: z195.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z195.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z195.array(z195.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z195.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z195.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z195.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z195.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z195.array(EntitySubtypeV30Schema).default([]),
  entities: z195.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z195.array(EntitySpawnV3Schema).default([]),
  pages: z195.array(PageV1Schema).default([]),
  chunks: z195.array(ChunkV12Schema).default([]),
  datasets: z195.array(DatasetV6Schema).default([]),
  variables: z195.array(VariableV15Schema).default([]),
  widgets: z195.array(WidgetV17Schema).default([]),
  sheets: z195.array(SheetV9Schema).default([]),
  dataTables: z195.array(DataTableV4Schema).default([]),
  randomTables: z195.array(RandomTableV7Schema).default([]),
  tags: z195.array(TagV3Schema).default([]),
  tagCategories: z195.array(TagCategoryV2Schema).default([]),
  scenes: z195.array(SceneV2Schema).default([]),
  sceneMaps: z195.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z195.array(SceneBackgroundV5Schema).default([]),
  assets: z195.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v38.schema.ts
import { z as z196 } from "zod/v3";
var BeyondPaperV38Schema = z196.object({
  // Format metadata
  version: z196.literal(38),
  format: z196.literal("bypp"),
  // Bundle metadata
  name: z196.string(),
  exportedAt: z196.string(),
  bundleVersion: z196.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z196.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z196.array(z196.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z196.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z196.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z196.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z196.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z196.array(EntitySubtypeV30Schema).default([]),
  entities: z196.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z196.array(EntitySpawnV3Schema).default([]),
  pages: z196.array(PageV1Schema).default([]),
  chunks: z196.array(ChunkV12Schema).default([]),
  datasets: z196.array(DatasetV7Schema).default([]),
  variables: z196.array(VariableV16Schema).default([]),
  widgets: z196.array(WidgetV17Schema).default([]),
  sheets: z196.array(SheetV9Schema).default([]),
  dataTables: z196.array(DataTableV4Schema).default([]),
  randomTables: z196.array(RandomTableV7Schema).default([]),
  tags: z196.array(TagV3Schema).default([]),
  tagCategories: z196.array(TagCategoryV2Schema).default([]),
  scenes: z196.array(SceneV2Schema).default([]),
  sceneMaps: z196.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z196.array(SceneBackgroundV5Schema).default([]),
  assets: z196.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v39.schema.ts
import { z as z197 } from "zod/v3";
var BeyondPaperV39Schema = z197.object({
  // Format metadata
  version: z197.literal(39),
  format: z197.literal("bypp"),
  // Bundle metadata
  name: z197.string(),
  exportedAt: z197.string(),
  bundleVersion: z197.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z197.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z197.array(z197.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z197.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z197.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z197.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z197.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z197.array(EntitySubtypeV30Schema).default([]),
  entities: z197.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z197.array(EntitySpawnV3Schema).default([]),
  pages: z197.array(PageV1Schema).default([]),
  chunks: z197.array(ChunkV12Schema).default([]),
  datasets: z197.array(DatasetV7Schema).default([]),
  variables: z197.array(VariableV16Schema).default([]),
  widgets: z197.array(WidgetV17Schema).default([]),
  sheets: z197.array(SheetV9Schema).default([]),
  dataTables: z197.array(DataTableV4Schema).default([]),
  randomTables: z197.array(RandomTableV7Schema).default([]),
  tags: z197.array(TagV3Schema).default([]),
  tagCategories: z197.array(TagCategoryV2Schema).default([]),
  scenes: z197.array(SceneV2Schema).default([]),
  sceneMaps: z197.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z197.array(SceneBackgroundV5Schema).default([]),
  assets: z197.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v40.schema.ts
import { z as z198 } from "zod/v3";
var BeyondPaperV40Schema = z198.object({
  // Format metadata
  version: z198.literal(40),
  format: z198.literal("bypp"),
  // Bundle metadata
  name: z198.string(),
  exportedAt: z198.string(),
  bundleVersion: z198.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z198.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z198.array(z198.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z198.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z198.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z198.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z198.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z198.array(EntitySubtypeV30Schema).default([]),
  entities: z198.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z198.array(EntitySpawnV3Schema).default([]),
  pages: z198.array(PageV1Schema).default([]),
  chunks: z198.array(ChunkV12Schema).default([]),
  datasets: z198.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z198.array(AttributesSetV40Schema).default([]),
  variables: z198.array(VariableV16Schema).default([]),
  widgets: z198.array(WidgetV18Schema).default([]),
  sheets: z198.array(SheetV9Schema).default([]),
  dataTables: z198.array(DataTableV4Schema).default([]),
  randomTables: z198.array(RandomTableV7Schema).default([]),
  tags: z198.array(TagV3Schema).default([]),
  tagCategories: z198.array(TagCategoryV2Schema).default([]),
  scenes: z198.array(SceneV2Schema).default([]),
  sceneMaps: z198.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z198.array(SceneBackgroundV5Schema).default([]),
  assets: z198.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v41.schema.ts
import { z as z199 } from "zod/v3";
var BeyondPaperV41Schema = z199.object({
  // Format metadata
  version: z199.literal(41),
  format: z199.literal("bypp"),
  // Bundle metadata
  name: z199.string(),
  exportedAt: z199.string(),
  bundleVersion: z199.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z199.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z199.array(z199.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z199.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z199.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z199.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z199.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z199.array(EntitySubtypeV30Schema).default([]),
  entities: z199.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z199.array(EntitySpawnV3Schema).default([]),
  pages: z199.array(PageV1Schema).default([]),
  chunks: z199.array(ChunkV12Schema).default([]),
  datasets: z199.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z199.array(AttributesSetV40Schema).default([]),
  variables: z199.array(VariableV17Schema).default([]),
  widgets: z199.array(WidgetV19Schema).default([]),
  sheets: z199.array(SheetV9Schema).default([]),
  dataTables: z199.array(DataTableV4Schema).default([]),
  randomTables: z199.array(RandomTableV7Schema).default([]),
  tags: z199.array(TagV3Schema).default([]),
  tagCategories: z199.array(TagCategoryV2Schema).default([]),
  scenes: z199.array(SceneV2Schema).default([]),
  sceneMaps: z199.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z199.array(SceneBackgroundV5Schema).default([]),
  assets: z199.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v42.schema.ts
import { z as z200 } from "zod/v3";
var BeyondPaperV42Schema = z200.object({
  // Format metadata
  version: z200.literal(42),
  format: z200.literal("bypp"),
  // Bundle metadata
  name: z200.string(),
  exportedAt: z200.string(),
  bundleVersion: z200.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z200.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z200.array(z200.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z200.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z200.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z200.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z200.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z200.array(EntitySubtypeV30Schema).default([]),
  entities: z200.array(EntityV13Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z200.array(EntitySpawnV3Schema).default([]),
  pages: z200.array(PageV1Schema).default([]),
  chunks: z200.array(ChunkV12Schema).default([]),
  datasets: z200.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z200.array(AttributesSetV40Schema).default([]),
  variables: z200.array(VariableV18Schema).default([]),
  widgets: z200.array(WidgetV19Schema).default([]),
  sheets: z200.array(SheetV9Schema).default([]),
  dataTables: z200.array(DataTableV4Schema).default([]),
  randomTables: z200.array(RandomTableV7Schema).default([]),
  tags: z200.array(TagV3Schema).default([]),
  tagCategories: z200.array(TagCategoryV2Schema).default([]),
  scenes: z200.array(SceneV2Schema).default([]),
  sceneMaps: z200.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z200.array(SceneBackgroundV5Schema).default([]),
  assets: z200.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v43.schema.ts
import { z as z201 } from "zod/v3";
var BeyondPaperV43Schema = z201.object({
  // Format metadata
  version: z201.literal(43),
  format: z201.literal("bypp"),
  // Bundle metadata
  name: z201.string(),
  exportedAt: z201.string(),
  bundleVersion: z201.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z201.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z201.array(z201.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z201.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z201.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z201.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z201.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z201.array(EntitySubtypeV43Schema).default([]),
  entities: z201.array(EntityV14Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z201.array(EntitySpawnV3Schema).default([]),
  pages: z201.array(PageV1Schema).default([]),
  chunks: z201.array(ChunkV12Schema).default([]),
  datasets: z201.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z201.array(AttributesSetV40Schema).default([]),
  variables: z201.array(VariableV18Schema).default([]),
  widgets: z201.array(WidgetV19Schema).default([]),
  sheets: z201.array(SheetV9Schema).default([]),
  dataTables: z201.array(DataTableV4Schema).default([]),
  randomTables: z201.array(RandomTableV7Schema).default([]),
  tags: z201.array(TagV3Schema).default([]),
  tagCategories: z201.array(TagCategoryV2Schema).default([]),
  scenes: z201.array(SceneV2Schema).default([]),
  sceneMaps: z201.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z201.array(SceneBackgroundV5Schema).default([]),
  assets: z201.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v44.schema.ts
import { z as z203 } from "zod/v3";

// src/models/entity.v15.schema.ts
import { z as z202 } from "zod/v3";
var actions5 = { actions: z202.array(EntityActionV5Schema).default([]) };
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
var EntityV15Schema = z202.discriminatedUnion("type", [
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
var BeyondPaperV44Schema = z203.object({
  // Format metadata
  version: z203.literal(44),
  format: z203.literal("bypp"),
  // Bundle metadata
  name: z203.string(),
  exportedAt: z203.string(),
  bundleVersion: z203.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z203.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z203.array(z203.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z203.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z203.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z203.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z203.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z203.array(EntitySubtypeV43Schema).default([]),
  entities: z203.array(EntityV15Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z203.array(EntitySpawnV3Schema).default([]),
  pages: z203.array(PageV1Schema).default([]),
  chunks: z203.array(ChunkV12Schema).default([]),
  datasets: z203.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z203.array(AttributesSetV40Schema).default([]),
  variables: z203.array(VariableV19Schema).default([]),
  widgets: z203.array(WidgetV19Schema).default([]),
  sheets: z203.array(SheetV9Schema).default([]),
  dataTables: z203.array(DataTableV4Schema).default([]),
  randomTables: z203.array(RandomTableV7Schema).default([]),
  tags: z203.array(TagV3Schema).default([]),
  tagCategories: z203.array(TagCategoryV2Schema).default([]),
  scenes: z203.array(SceneV2Schema).default([]),
  sceneMaps: z203.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z203.array(SceneBackgroundV5Schema).default([]),
  assets: z203.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v45.schema.ts
import { z as z204 } from "zod/v3";
var BeyondPaperV45Schema = z204.object({
  // Format metadata
  version: z204.literal(45),
  format: z204.literal("bypp"),
  // Bundle metadata
  name: z204.string(),
  exportedAt: z204.string(),
  bundleVersion: z204.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z204.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z204.array(z204.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z204.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z204.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z204.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z204.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z204.array(EntitySubtypeV43Schema).default([]),
  entities: z204.array(EntityV16Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z204.array(EntitySpawnV3Schema).default([]),
  pages: z204.array(PageV1Schema).default([]),
  chunks: z204.array(ChunkV12Schema).default([]),
  datasets: z204.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z204.array(AttributesSetV40Schema).default([]),
  variables: z204.array(VariableV20Schema).default([]),
  widgets: z204.array(WidgetV19Schema).default([]),
  sheets: z204.array(SheetV9Schema).default([]),
  dataTables: z204.array(DataTableV4Schema).default([]),
  randomTables: z204.array(RandomTableV7Schema).default([]),
  tags: z204.array(TagV3Schema).default([]),
  tagCategories: z204.array(TagCategoryV2Schema).default([]),
  scenes: z204.array(SceneV2Schema).default([]),
  sceneMaps: z204.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z204.array(SceneBackgroundV5Schema).default([]),
  assets: z204.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v46.schema.ts
import { z as z205 } from "zod/v3";
var BeyondPaperV46Schema = z205.object({
  // Format metadata
  version: z205.literal(46),
  format: z205.literal("bypp"),
  // Bundle metadata
  name: z205.string(),
  exportedAt: z205.string(),
  bundleVersion: z205.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z205.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z205.array(z205.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z205.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z205.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z205.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z205.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z205.array(EntitySubtypeV43Schema).default([]),
  entities: z205.array(EntityV16Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z205.array(EntitySpawnV3Schema).default([]),
  pages: z205.array(PageV1Schema).default([]),
  chunks: z205.array(ChunkV46Schema).default([]),
  datasets: z205.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z205.array(AttributesSetV40Schema).default([]),
  variables: z205.array(VariableV20Schema).default([]),
  widgets: z205.array(WidgetV46Schema).default([]),
  sheets: z205.array(SheetV9Schema).default([]),
  dataTables: z205.array(DataTableV4Schema).default([]),
  randomTables: z205.array(RandomTableV7Schema).default([]),
  tags: z205.array(TagV3Schema).default([]),
  tagCategories: z205.array(TagCategoryV2Schema).default([]),
  scenes: z205.array(SceneV2Schema).default([]),
  sceneMaps: z205.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z205.array(SceneBackgroundV5Schema).default([]),
  assets: z205.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v47.schema.ts
import { z as z206 } from "zod/v3";
var BeyondPaperV47Schema = z206.object({
  // Format metadata
  version: z206.literal(47),
  format: z206.literal("bypp"),
  // Bundle metadata
  name: z206.string(),
  exportedAt: z206.string(),
  bundleVersion: z206.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z206.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z206.array(z206.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z206.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z206.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z206.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z206.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z206.array(EntitySubtypeV43Schema).default([]),
  entities: z206.array(EntityV17Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z206.array(EntitySpawnV3Schema).default([]),
  pages: z206.array(PageV1Schema).default([]),
  chunks: z206.array(ChunkV46Schema).default([]),
  datasets: z206.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z206.array(AttributesSetV40Schema).default([]),
  variables: z206.array(VariableV20Schema).default([]),
  widgets: z206.array(WidgetV46Schema).default([]),
  sheets: z206.array(SheetV9Schema).default([]),
  dataTables: z206.array(DataTableV4Schema).default([]),
  randomTables: z206.array(RandomTableV7Schema).default([]),
  tags: z206.array(TagV3Schema).default([]),
  tagCategories: z206.array(TagCategoryV2Schema).default([]),
  scenes: z206.array(SceneV2Schema).default([]),
  sceneMaps: z206.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z206.array(SceneBackgroundV5Schema).default([]),
  assets: z206.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v48.schema.ts
import { z as z207 } from "zod/v3";
var BeyondPaperV48Schema = z207.object({
  // Format metadata
  version: z207.literal(48),
  format: z207.literal("bypp"),
  // Bundle metadata
  name: z207.string(),
  exportedAt: z207.string(),
  bundleVersion: z207.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z207.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z207.array(z207.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z207.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z207.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z207.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z207.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z207.array(EntitySubtypeV43Schema).default([]),
  entities: z207.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z207.array(EntitySpawnV3Schema).default([]),
  pages: z207.array(PageV1Schema).default([]),
  chunks: z207.array(ChunkV46Schema).default([]),
  datasets: z207.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z207.array(AttributesSetV40Schema).default([]),
  variables: z207.array(VariableV21Schema).default([]),
  widgets: z207.array(WidgetV46Schema).default([]),
  sheets: z207.array(SheetV9Schema).default([]),
  dataTables: z207.array(DataTableV4Schema).default([]),
  randomTables: z207.array(RandomTableV48Schema).default([]),
  tags: z207.array(TagV3Schema).default([]),
  tagCategories: z207.array(TagCategoryV2Schema).default([]),
  scenes: z207.array(SceneV2Schema).default([]),
  sceneMaps: z207.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z207.array(SceneBackgroundV5Schema).default([]),
  assets: z207.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v49.schema.ts
import { z as z208 } from "zod/v3";
var BeyondPaperV49Schema = z208.object({
  // Format metadata
  version: z208.literal(49),
  format: z208.literal("bypp"),
  // Bundle metadata
  name: z208.string(),
  exportedAt: z208.string(),
  bundleVersion: z208.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z208.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z208.array(z208.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z208.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z208.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z208.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z208.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z208.array(EntitySubtypeV43Schema).default([]),
  entities: z208.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z208.array(EntitySpawnV3Schema).default([]),
  pages: z208.array(PageV1Schema).default([]),
  chunks: z208.array(ChunkV49Schema).default([]),
  datasets: z208.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z208.array(AttributesSetV40Schema).default([]),
  variables: z208.array(VariableV21Schema).default([]),
  widgets: z208.array(WidgetV46Schema).default([]),
  sheets: z208.array(SheetV9Schema).default([]),
  dataTables: z208.array(DataTableV4Schema).default([]),
  randomTables: z208.array(RandomTableV48Schema).default([]),
  tags: z208.array(TagV3Schema).default([]),
  tagCategories: z208.array(TagCategoryV2Schema).default([]),
  scenes: z208.array(SceneV2Schema).default([]),
  sceneMaps: z208.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z208.array(SceneBackgroundV5Schema).default([]),
  assets: z208.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v50.schema.ts
import { z as z209 } from "zod/v3";
var BeyondPaperV50Schema = z209.object({
  // Format metadata
  version: z209.literal(50),
  format: z209.literal("bypp"),
  // Bundle metadata
  name: z209.string(),
  exportedAt: z209.string(),
  bundleVersion: z209.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z209.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z209.array(z209.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z209.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z209.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z209.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z209.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v43.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z209.array(EntitySubtypeV43Schema).default([]),
  entities: z209.array(EntityV18Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z209.array(EntitySpawnV3Schema).default([]),
  pages: z209.array(PageV1Schema).default([]),
  chunks: z209.array(ChunkV49Schema).default([]),
  datasets: z209.array(DatasetV9Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z209.array(AttributesSetV40Schema).default([]),
  variables: z209.array(VariableV22Schema).default([]),
  widgets: z209.array(WidgetV46Schema).default([]),
  sheets: z209.array(SheetV9Schema).default([]),
  dataTables: z209.array(DataTableV4Schema).default([]),
  randomTables: z209.array(RandomTableV48Schema).default([]),
  tags: z209.array(TagV3Schema).default([]),
  tagCategories: z209.array(TagCategoryV2Schema).default([]),
  scenes: z209.array(SceneV2Schema).default([]),
  sceneMaps: z209.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z209.array(SceneBackgroundV5Schema).default([]),
  assets: z209.array(AssetV4Schema).default([])
});

// src/migrations/v1-to-v2.ts
var v1ToV2 = (v1) => ({
  ...v1,
  version: 2,
  sheets: [],
  dataTables: []
});

// src/migrations/v2-to-v1.ts
var v2ToV1 = (v2) => {
  const { sheets, dataTables, variables, ...rest } = v2;
  void sheets;
  void dataTables;
  return {
    ...rest,
    version: 1,
    variables: variables.filter(
      (v) => v.type !== "dataTableRef" && v.type !== "dataTableLookup"
    )
  };
};

// src/migrations/v2-to-v3.ts
var v2ToV3 = (v2) => ({
  ...v2,
  version: 3,
  license: "ARR",
  licenseVersion: "4.0",
  attribution: { authorName: "Unknown" }
});

// src/migrations/v3-to-v2.ts
var v3ToV2 = (v3) => {
  const {
    license,
    licenseVersion,
    attribution,
    parentAttribution,
    creatorLinks,
    ...rest
  } = v3;
  void license;
  void licenseVersion;
  void attribution;
  void parentAttribution;
  void creatorLinks;
  return { ...rest, version: 2 };
};

// src/migrations/v3-to-v4.ts
var v3ToV4 = (v3) => {
  const {
    parentAttribution,
    sceneMaps,
    scenes,
    ...rest
  } = v3;
  const v4ParentAttribution = parentAttribution ? {
    bundleName: parentAttribution.artifactName,
    authorName: parentAttribution.authorName,
    license: parentAttribution.license,
    ...parentAttribution.sourceUrl !== void 0 ? { sourceUrl: parentAttribution.sourceUrl } : {}
  } : void 0;
  const v4SceneMaps = sceneMaps.map((sm) => {
    if (sm.type === "dd2vtt") {
      const { type: _type, ...withoutType } = sm;
      void _type;
      return { ...withoutType, type: "customImage", sourceFormat: "dd2vtt" };
    }
    return sm;
  });
  const v4Scenes = scenes.map((s) => {
    const { weather: _w, gameMode: _g, ...sceneRest } = s;
    void _w;
    void _g;
    return sceneRest;
  });
  return {
    ...rest,
    version: 4,
    ...v4ParentAttribution ? { parentAttribution: v4ParentAttribution } : {},
    sceneMaps: v4SceneMaps,
    scenes: v4Scenes
  };
};

// src/migrations/v4-to-v3.ts
var v4ToV3 = (v4) => {
  const { parentAttribution, sceneMaps, scenes, ...rest } = v4;
  const v3ParentAttribution = parentAttribution ? {
    artifactName: parentAttribution.bundleName,
    authorName: parentAttribution.authorName,
    license: parentAttribution.license,
    ...parentAttribution.sourceUrl !== void 0 ? { sourceUrl: parentAttribution.sourceUrl } : {}
  } : void 0;
  const v3SceneMaps = sceneMaps.map((sm) => {
    if (sm.type === "customImage" && sm.sourceFormat === "dd2vtt") {
      const { sourceFormat: _sf2, type: _t, ...withoutAnnotations } = sm;
      void _sf2;
      void _t;
      return { ...withoutAnnotations, type: "dd2vtt" };
    }
    const { sourceFormat: _sf, ...withoutAnnotation } = sm;
    void _sf;
    return withoutAnnotation;
  });
  return {
    ...rest,
    version: 3,
    ...v3ParentAttribution ? { parentAttribution: v3ParentAttribution } : {},
    sceneMaps: v3SceneMaps,
    scenes
  };
};

// src/migrations/v4-to-v5.ts
var v4ToV5 = (v4) => ({
  ...v4,
  version: 5
});

// src/migrations/v5-to-v4.ts
var v5ToV4 = (v5) => {
  const { widgets, sheets, variables, ...rest } = v5;
  const droppedWidgetUids = new Set(
    widgets.filter((w) => w.type === "entityImage").map((w) => w.uid)
  );
  const v4Widgets = widgets.filter((w) => w.type !== "entityImage");
  const v4Sheets = sheets.map((sheet) => ({
    ...sheet,
    widgetUids: sheet.widgetUids.filter((uid) => !droppedWidgetUids.has(uid))
  }));
  const v4Variables = variables.filter((v) => v.type !== "image");
  return {
    ...rest,
    version: 4,
    widgets: v4Widgets,
    sheets: v4Sheets,
    variables: v4Variables
  };
};

// src/migrations/v5-to-v6.ts
var v5ToV6 = (v5) => ({
  ...v5,
  version: 6
});

// src/migrations/v6-to-v5.ts
var v6ToV5 = (v6) => {
  const { variables, ...rest } = v6;
  const v5Variables = variables.filter(
    (v) => v.type !== "dataTableDirectLookup"
  );
  return {
    ...rest,
    version: 5,
    variables: v5Variables
  };
};

// src/migrations/v6-to-v7.ts
var v6ToV7 = (v6) => ({
  ...v6,
  version: 7,
  randomTables: v6.randomTables.map((table) => ({
    ...table,
    rows: table.rows.map(({ randomTableUid, ...row }) => ({
      ...row,
      ...randomTableUid ? { randomTableRefs: { $1: randomTableUid } } : {}
    }))
  }))
});

// src/migrations/v7-to-v6.ts
var v7ToV6 = (v7) => ({
  ...v7,
  version: 6,
  randomTables: v7.randomTables.map(
    ({ diceFormula: _diceFormula, ...table }) => ({
      ...table,
      rows: table.rows.map(({ randomTableRefs, ...row }) => {
        const firstUid = randomTableRefs ? Object.values(randomTableRefs)[0] : void 0;
        return {
          ...row,
          ...firstUid ? { randomTableUid: firstUid } : {}
        };
      })
    })
  )
});

// src/migrations/v7-to-v8.ts
var v7ToV8 = (v7) => ({
  ...v7,
  version: 8
});

// src/migrations/v8-to-v7.ts
var v8ToV7 = (v8) => ({
  ...v8,
  version: 7,
  widgets: v8.widgets.map((widget) => {
    if (!widget.style) {
      return widget;
    }
    const {
      borderWidth: _bw,
      borderStyle: _bs,
      borderColor: _bc,
      borderRadius: _br,
      background: _bg,
      ...style
    } = widget.style;
    return { ...widget, style };
  }),
  sheets: v8.sheets.map(({ styles: _styles, ...sheet }) => sheet)
});

// src/migrations/v8-to-v9.ts
var v8ToV9 = (v8) => ({
  ...v8,
  version: 9
});

// src/migrations/v9-to-v8.ts
var v9ToV8 = (v9) => {
  const { widgets, sheets, variables, ...rest } = v9;
  const droppedWidgetUids = new Set(
    widgets.filter((w) => w.type === "wheel").map((w) => w.uid)
  );
  const v8Widgets = widgets.filter((w) => w.type !== "wheel").map((widget) => ({ ...widget, style: stripRotation(widget.style) }));
  const v8Sheets = sheets.map((sheet) => ({
    ...sheet,
    widgetUids: sheet.widgetUids.filter((uid) => !droppedWidgetUids.has(uid)),
    styles: sheet.styles ? Object.fromEntries(
      Object.entries(sheet.styles).map(([target, style]) => [
        target,
        stripRotation(style)
      ])
    ) : sheet.styles
  }));
  const v8Variables = variables.map((variable) => {
    if (variable.type !== "number") {
      return variable;
    }
    const { min: _min, max: _max, step: _step, ...rest2 } = variable;
    return rest2;
  });
  return {
    ...rest,
    version: 8,
    widgets: v8Widgets,
    sheets: v8Sheets,
    variables: v8Variables
  };
};
var stripRotation = (style) => {
  if (!style) {
    return style;
  }
  const { rotation: _rotation, ...rest } = style;
  return rest;
};

// src/migrations/v9-to-v10.ts
var v9ToV10 = (v9) => ({
  ...v9,
  version: 10
});

// src/migrations/v10-to-v9.ts
var v10ToV9 = (v10) => ({
  ...v10,
  version: 9,
  sheets: v10.sheets.map(stripDimensions),
  entities: v10.entities.map(stripDimensions),
  sceneMaps: v10.sceneMaps.map(stripDimensions),
  sceneBackgrounds: v10.sceneBackgrounds.map(stripDimensions)
});
var stripDimensions = (item2) => {
  if (!("dimensions" in item2)) {
    return item2;
  }
  const { dimensions: _dimensions, ...rest } = item2;
  return rest;
};

// src/migrations/v10-to-v11.ts
var v10ToV11 = (v10) => {
  const textChunkUids = new Set(
    v10.chunks.filter((c) => c.type === "text").map((c) => c.uid)
  );
  const proxyToTarget = /* @__PURE__ */ new Map();
  const targetToEntity = /* @__PURE__ */ new Map();
  for (const chunk of v10.chunks) {
    if (chunk.type !== "textProxy") {
      continue;
    }
    if (!textChunkUids.has(chunk.chunkUid)) {
      continue;
    }
    proxyToTarget.set(chunk.uid, chunk.chunkUid);
    if (!targetToEntity.has(chunk.chunkUid)) {
      targetToEntity.set(chunk.chunkUid, chunk.entityUid);
    }
  }
  const chunks = v10.chunks.filter((chunk) => chunk.type !== "textProxy").map((chunk) => {
    const wrappedInEntityUid = targetToEntity.get(chunk.uid);
    if (!wrappedInEntityUid) {
      return chunk;
    }
    return { ...chunk, wrappedInEntityUid };
  });
  const survivingUids = new Set(chunks.map((c) => c.uid));
  const pages = v10.pages.map((page) => {
    if (page.type !== "standard") {
      return page;
    }
    const seen = /* @__PURE__ */ new Set();
    const chunksOrder = [];
    for (const uid of page.chunksOrder) {
      const resolved = proxyToTarget.get(uid) ?? uid;
      if (!survivingUids.has(resolved) || seen.has(resolved)) {
        continue;
      }
      seen.add(resolved);
      chunksOrder.push(resolved);
    }
    return { ...page, chunksOrder };
  });
  return {
    ...v10,
    version: 11,
    chunks,
    pages
  };
};

// src/migrations/v11-to-v10.ts
var v11ToV10 = (v11) => ({
  ...v11,
  version: 10,
  chunks: v11.chunks.map(stripWrappedInEntityUid)
});
var stripWrappedInEntityUid = (chunk) => {
  if (!("wrappedInEntityUid" in chunk)) {
    return chunk;
  }
  const { wrappedInEntityUid: _wrappedInEntityUid, ...rest } = chunk;
  return rest;
};

// src/migrations/v11-to-v12.ts
var v11ToV12 = (v11) => ({
  ...v11,
  version: 12
});

// src/migrations/v12-to-v11.ts
var v12ToV11 = (v12) => {
  const { widgets, sheets, ...rest } = v12;
  const droppedWidgetUids = new Set(
    widgets.filter((w) => w.type === "actionRoll").map((w) => w.uid)
  );
  const v11Widgets = widgets.filter((w) => w.type !== "actionRoll").map((widget) => {
    const { actionsVariablesUids: _actionsVariablesUids, ...widgetRest } = widget;
    return widgetRest;
  });
  const v11Sheets = sheets.map((sheet) => ({
    ...sheet,
    widgetUids: sheet.widgetUids.filter((uid) => !droppedWidgetUids.has(uid))
  }));
  return {
    ...rest,
    version: 11,
    widgets: v11Widgets,
    sheets: v11Sheets
  };
};

// src/migrations/v12-to-v13.ts
var v12ToV13 = (v12) => ({
  ...v12,
  version: 13
});

// src/migrations/v13-to-v12.ts
var v13ToV12 = (v13) => ({
  ...v13,
  version: 12,
  assets: v13.assets.map(stripCredit),
  entities: v13.entities.map(stripCredit),
  sceneMaps: v13.sceneMaps.map(stripCredit),
  sceneBackgrounds: v13.sceneBackgrounds.map(stripCredit),
  sheets: v13.sheets.map(stripCredit),
  widgets: v13.widgets.map(stripCredit)
});
var stripCredit = (item2) => {
  if (!("credit" in item2)) {
    return item2;
  }
  const { credit: _credit, ...rest } = item2;
  return rest;
};

// src/migrations/v13-to-v14.ts
var v13ToV14 = (v13) => ({
  ...v13,
  version: 14
});

// src/migrations/v14-to-v13.ts
var v14ToV13 = (v14) => {
  const { image: _image, ...rest } = v14;
  return {
    ...rest,
    version: 13
  };
};

// src/migrations/v14-to-v15.ts
var v14ToV15 = (v14) => ({
  ...v14,
  version: 15,
  dialects: v14.dialects.map(({ font, ...rest }) => ({
    ...rest,
    fontFamily: font.fontFamily
  }))
});

// src/migrations/v15-to-v14.ts
var LEGACY_FONT_BASE_URL = "https://harpy.gg/assets/fonts";
var v15ToV14 = (v15) => ({
  ...v15,
  version: 14,
  dialects: v15.dialects.flatMap(
    ({ fontFamily, ...rest }) => fontFamily === void 0 ? [] : [
      {
        ...rest,
        font: {
          fontFamily,
          fontUrl: `${LEGACY_FONT_BASE_URL}/${fontFamily}.woff2`
        }
      }
    ]
  )
});

// src/migrations/v15-to-v16.ts
var v15ToV16 = (v15) => ({
  ...v15,
  version: 16
});

// src/migrations/v16-to-v15.ts
var v16ToV15 = (v16) => ({
  ...v16,
  version: 15,
  variables: v16.variables.map(({ icon: _icon, ...rest }) => rest)
});

// src/migrations/v16-to-v17.ts
var v16ToV17 = (v16) => ({
  ...v16,
  version: 17
});

// src/migrations/v17-to-v16.ts
var v17ToV16 = (v17) => ({
  ...v17,
  version: 16,
  tags: v17.tags.map(({ icon: _icon, ...rest }) => rest),
  tagCategories: v17.tagCategories.map(({ icon: _icon, ...rest }) => rest)
});

// src/migrations/v17-to-v18.ts
var v17ToV18 = (v17) => ({
  ...v17,
  version: 18,
  requires: []
});

// src/migrations/v18-to-v17.ts
var v18ToV17 = ({
  requires: _requires,
  ...v18
}) => ({
  ...v18,
  version: 17
});

// src/migrations/v18-to-v19.ts
var v18ToV19 = (v18) => ({
  ...v18,
  version: 19
});

// src/migrations/v19-to-v18.ts
var v19ToV18 = (v19) => {
  const droppedVariables = new Set(
    v19.variables.filter((v) => v.type === "entityRef" || v.type === "entityLookup").map((v) => v.uid)
  );
  const droppedWidgets = new Set(
    v19.widgets.filter((w) => w.type === "entityGrid").map((w) => w.uid)
  );
  return {
    ...v19,
    version: 18,
    variables: v19.variables.filter((v) => !droppedVariables.has(v.uid)),
    widgets: v19.widgets.flatMap((w) => {
      if (w.type === "entityGrid") {
        return [];
      }
      if (w.variableUid && droppedVariables.has(w.variableUid)) {
        const { variableUid: _variableUid, ...unbound } = w;
        return [unbound];
      }
      return [w];
    }),
    sheets: v19.sheets.map((sheet) => ({
      ...sheet,
      widgetUids: sheet.widgetUids.filter((uid) => !droppedWidgets.has(uid))
    })),
    entities: v19.entities.map((entity) => {
      if (!entity.data) {
        return entity;
      }
      const data = Object.fromEntries(
        Object.entries(entity.data).filter(
          ([uid]) => !droppedVariables.has(uid)
        )
      );
      return Object.keys(data).length > 0 ? { ...entity, data } : (({ data: _data, ...rest }) => rest)(entity);
    })
  };
};

// src/migrations/v19-to-v20.ts
var v19ToV20 = (v19) => ({
  ...v19,
  version: 20,
  entities: v19.entities.map((entity) => ({ ...entity, actions: [] }))
});

// src/migrations/v20-to-v19.ts
var v20ToV19 = (v20) => ({
  ...v20,
  version: 19,
  entities: v20.entities.map(({ actions: _actions, ...entity }) => entity)
});

// src/migrations/v20-to-v21.ts
var v20ToV21 = (v20) => ({
  ...v20,
  version: 21
});

// src/migrations/v21-to-v20.ts
var escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var toText = (chunk) => chunk.type === "markdown" ? {
  ...chunk,
  type: "text",
  content: `<pre>${escapeHtml(chunk.content)}</pre>`
} : chunk;
var v21ToV20 = (v21) => ({
  ...v21,
  version: 20,
  chunks: v21.chunks.map(toText)
});

// src/migrations/v21-to-v22.ts
var v21ToV22 = (v21) => ({
  ...v21,
  version: 22
});

// src/migrations/v22-to-v21.ts
var dropEmphasis = (widget) => {
  if (!widget.style) {
    return widget;
  }
  const { fontWeight, fontStyle, ...style } = widget.style;
  return { ...widget, style };
};
var v22ToV21 = (v22) => ({
  ...v22,
  version: 21,
  widgets: v22.widgets.map(dropEmphasis)
});

// src/migrations/v22-to-v23.ts
var v22ToV23 = (v22) => ({
  ...v22,
  version: 23
});

// src/migrations/v23-to-v22.ts
var dropFlowStyle = (widget) => {
  if (!widget.style) {
    return widget;
  }
  const {
    marginTop,
    marginRight,
    marginBottom,
    marginLeft,
    backgroundColor,
    textDecoration,
    backgroundRepeat,
    ...style
  } = widget.style;
  return { ...widget, style };
};
var v23ToV22 = (v23) => ({
  ...v23,
  version: 22,
  widgets: v23.widgets.map(dropFlowStyle)
});

// src/migrations/v23-to-v24.ts
function narrowSides(edges) {
  const [top, right, bottom, left] = edges;
  if (top === void 0 || right === void 0 || bottom === void 0 || left === void 0) {
    return void 0;
  }
  if (top === right && right === bottom && bottom === left) {
    return top;
  }
  if (top === bottom && right === left) {
    return [top, right];
  }
  return [top, right, bottom, left];
}
function foldMargin(style) {
  const sides = narrowSides([
    style.marginTop,
    style.marginRight,
    style.marginBottom,
    style.marginLeft
  ]);
  if (sides === void 0) {
    return style;
  }
  const { marginTop, marginRight, marginBottom, marginLeft, ...rest } = style;
  return { ...rest, margin: sides };
}
function foldPadding(style) {
  const sides = narrowSides([
    style.paddingTop,
    style.paddingRight,
    style.paddingBottom,
    style.paddingLeft
  ]);
  if (sides === void 0) {
    return style;
  }
  const { paddingTop, paddingRight, paddingBottom, paddingLeft, ...rest } = style;
  return { ...rest, padding: sides };
}
function foldSides(widget) {
  if (!widget.style) {
    return widget;
  }
  return { ...widget, style: foldPadding(foldMargin(widget.style)) };
}
var v23ToV24 = (v23) => ({
  ...v23,
  version: 24,
  widgets: v23.widgets.map(foldSides)
});

// src/migrations/v24-to-v23.ts
function resolveSides(sides) {
  if (sides === void 0) {
    return void 0;
  }
  if (typeof sides === "number") {
    return [sides, sides, sides, sides];
  }
  const [first, second, third, fourth] = sides;
  if (sides.length === 2 && first !== void 0 && second !== void 0) {
    return [first, second, first, second];
  }
  if (sides.length === 4 && first !== void 0 && second !== void 0 && third !== void 0 && fourth !== void 0) {
    return [first, second, third, fourth];
  }
  return void 0;
}
function collapseBorderWidth(borderWidth) {
  if (borderWidth === void 0 || typeof borderWidth === "number") {
    return borderWidth;
  }
  const edges = resolveSides(borderWidth);
  if (!edges) {
    return void 0;
  }
  const [top, right, bottom, left] = edges;
  return top === right && right === bottom && bottom === left ? top : void 0;
}
function expandSides(widget) {
  const styleV24 = widget.style;
  if (!styleV24) {
    return { ...widget, style: styleV24 };
  }
  const { margin, padding, borderWidth, ...rest } = styleV24;
  const marginEdges = resolveSides(margin);
  const paddingEdges = resolveSides(padding);
  const width = collapseBorderWidth(borderWidth);
  const style = {
    ...rest,
    ...marginEdges && {
      marginTop: marginEdges[0],
      marginRight: marginEdges[1],
      marginBottom: marginEdges[2],
      marginLeft: marginEdges[3]
    },
    ...paddingEdges && {
      paddingTop: paddingEdges[0],
      paddingRight: paddingEdges[1],
      paddingBottom: paddingEdges[2],
      paddingLeft: paddingEdges[3]
    },
    ...width !== void 0 && { borderWidth: width }
  };
  return { ...widget, style };
}
var v24ToV23 = (v24) => ({
  ...v24,
  version: 23,
  widgets: v24.widgets.map(expandSides)
});

// src/migrations/v24-to-v25.ts
var v24ToV25 = (v24) => ({
  ...v24,
  version: 25
});

// src/migrations/v25-to-v24.ts
var v25ToV24 = ({
  theme: _theme,
  ...v25
}) => ({
  ...v25,
  version: 24
});

// src/migrations/v25-to-v26.ts
var v25ToV26 = (v25) => ({
  ...v25,
  version: 26
});

// src/migrations/v26-to-v25.ts
var firstFormula = (rolls) => rolls && rolls.length > 0 ? { diceFormula: rolls[0].diceFormula } : {};
var v26ToV25 = (v26) => ({
  ...v26,
  version: 25,
  variables: v26.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { rolls, updates: _updates, log: _log, ...roll } = variable;
    return { ...roll, ...firstFormula(rolls) };
  }),
  entities: v26.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(
      ({ rolls, updates: _updates, log: _log, ...action }) => ({
        ...action,
        ...firstFormula(rolls)
      })
    )
  }))
});

// src/migrations/v26-to-v27.ts
var translatable = ({
  label,
  ...option
}) => ({
  ...option,
  label: { en: label }
});
var v26ToV27 = (v26) => ({
  ...v26,
  version: 27,
  variables: v26.variables.map((variable) => {
    const label = variable.label === void 0 ? void 0 : { en: variable.label };
    return variable.type === "choice" ? { ...variable, label, options: variable.options?.map(translatable) } : { ...variable, label };
  }),
  dataTables: v26.dataTables.map((table) => ({
    ...table,
    columns: table.columns.map(
      (column) => column.type === "choice" ? { ...column, options: column.options?.map(translatable) } : column
    )
  }))
});

// src/migrations/v27-to-v26.ts
var oneLanguage = (label) => label.en || Object.values(label).find((value) => value.length > 0);
var flat = ({ label, ...option }) => ({
  ...option,
  label: oneLanguage(label) ?? ""
});
var v27ToV26 = (v27) => ({
  ...v27,
  version: 26,
  variables: v27.variables.map((variable) => {
    const label = variable.label && oneLanguage(variable.label);
    return variable.type === "choice" ? { ...variable, label, options: variable.options?.map(flat) } : { ...variable, label };
  }),
  dataTables: v27.dataTables.map((table) => ({
    ...table,
    columns: table.columns.map(
      (column) => column.type === "choice" ? { ...column, options: column.options?.map(flat) } : column
    )
  }))
});

// src/migrations/v27-to-v28.ts
var v27ToV28 = (v27) => ({
  ...v27,
  version: 28,
  entitySpawns: []
});

// src/migrations/v28-to-v27.ts
var v28ToV27 = (v28) => {
  const spawnRefs = new Set(
    v28.variables.filter((v) => v.type === "entitySpawnRef").map((v) => v.uid)
  );
  const droppedVariables = /* @__PURE__ */ new Set([
    ...spawnRefs,
    ...v28.variables.filter(
      (v) => v.type === "entityLookup" && v.sourceVariableUid !== void 0 && spawnRefs.has(v.sourceVariableUid)
    ).map((v) => v.uid)
  ]);
  const { entitySpawns: _entitySpawns, ...rest } = v28;
  return {
    ...rest,
    version: 27,
    variables: v28.variables.flatMap(
      (v) => v.type === "entitySpawnRef" || droppedVariables.has(v.uid) ? [] : [v]
    ),
    widgets: v28.widgets.map((w) => {
      if (w.variableUid && droppedVariables.has(w.variableUid)) {
        const { variableUid: _variableUid, ...unbound } = w;
        return unbound;
      }
      return w;
    }),
    entities: v28.entities.map((entity) => {
      if (!entity.data) {
        return entity;
      }
      const data = Object.fromEntries(
        Object.entries(entity.data).filter(
          ([uid]) => !droppedVariables.has(uid)
        )
      );
      return Object.keys(data).length > 0 ? { ...entity, data } : (({ data: _data, ...rest2 }) => rest2)(entity);
    })
  };
};

// src/migrations/v28-to-v29.ts
var v28ToV29 = (v28) => ({
  ...v28,
  version: 29,
  credits: []
});

// src/migrations/v29-to-v28.ts
var v29ToV28 = (v29) => {
  const { credits: _credits, ...rest } = v29;
  return { ...rest, version: 28 };
};

// src/migrations/v29-to-v30.ts
var v29ToV30 = (v29) => ({
  ...v29,
  version: 30,
  entitySubtypes: [],
  datasets: v29.datasets.map((dataset) => ({
    ...dataset,
    targetsSubtypes: []
  }))
});

// src/migrations/v30-to-v29.ts
var v30ToV29 = (v30) => {
  const { entitySubtypes, ...rest } = v30;
  const baseOf = new Map(
    entitySubtypes.map((subtype) => [subtype.uid, subtype.baseType])
  );
  return {
    ...rest,
    version: 29,
    entities: v30.entities.map(({ subtypeUid: _subtypeUid, ...entity }) => entity),
    datasets: v30.datasets.map(({ targetsSubtypes, ...dataset }) => {
      const bases = targetsSubtypes.flatMap((uid) => baseOf.get(uid) ?? []);
      return {
        ...dataset,
        targets: [.../* @__PURE__ */ new Set([...dataset.targets, ...bases])]
      };
    }),
    variables: v30.variables.map(
      (variable) => (variable.type === "entityRef" || variable.type === "entitySpawnRef") && variable.targetsTypes ? {
        ...variable,
        targetsTypes: [
          ...new Set(
            variable.targetsTypes.map((ref) => baseOf.get(ref) ?? ref)
          )
        ]
      } : variable
    )
  };
};

// src/migrations/v30-to-v31.ts
var v30ToV31 = (v30) => ({
  ...v30,
  version: 31,
  entities: v30.entities.map((entity) => ({ ...entity, modes: [] })),
  entitySpawns: v30.entitySpawns.map(
    ({ ownerUid, ...spawn }) => ownerUid ? { ...spawn, owner: { kind: "entity", uid: ownerUid } } : spawn
  ),
  widgets: v30.widgets.map((widget) => {
    if (widget.type !== "entityGrid") {
      return widget;
    }
    const {
      listOptionStyle: _listOptionStyle,
      formatSlug: _formatSlug,
      objectFit: _objectFit,
      imageHeight: _imageHeight,
      ...grid
    } = widget;
    return grid;
  })
});

// src/migrations/v31-to-v30.ts
var v31ToV30 = (v31) => {
  const ownerOf = new Map(
    v31.entitySpawns.map((spawn) => [spawn.uid, spawn.owner])
  );
  function entityBearing(owner) {
    const seen = /* @__PURE__ */ new Set();
    let current = owner;
    while (current?.kind === "spawn" && !seen.has(current.uid)) {
      seen.add(current.uid);
      current = ownerOf.get(current.uid);
    }
    return current?.kind === "entity" ? current.uid : void 0;
  }
  return {
    ...v31,
    version: 30,
    entities: v31.entities.map(
      ({
        modes: _modes,
        stackOrder: _stackOrder,
        item: _item,
        synonyms: _synonyms,
        shortcutRows: _shortcutRows,
        ...entity
      }) => ({
        ...entity,
        actions: entity.actions.map((action) => ({ ...action, type: "roll" }))
      })
    ),
    entitySpawns: v31.entitySpawns.map(
      ({ owner, activeModes: _activeModes, stackOrder: _stackOrder, ...spawn }) => {
        const ownerUid = entityBearing(owner);
        return ownerUid ? { ...spawn, ownerUid } : spawn;
      }
    ),
    variables: v31.variables.map((variable) => {
      if (variable.type !== "number") {
        return variable;
      }
      const { maxVariable: _maxVariable, ...number } = variable;
      return number;
    }),
    sheets: v31.sheets.map(({ height: _height, ...sheet }) => sheet),
    datasets: v31.datasets.map(
      ({ icon: _icon, adminOnly: _adminOnly, ...dataset }) => dataset
    )
  };
};

// src/migrations/v31-to-v32.ts
var v31ToV32 = (v31) => ({
  ...v31,
  version: 32
});

// src/migrations/v32-to-v31.ts
var v32ToV31 = (v32) => ({
  ...v32,
  version: 31,
  widgets: v32.widgets.map((widget) => {
    if (widget.type !== "pips") {
      return widget;
    }
    const {
      layout: _layout,
      curve: _curve,
      startAngle: _startAngle,
      closed: _closed,
      ...pips2
    } = widget;
    return pips2;
  })
});

// src/migrations/v32-to-v33.ts
var artistKey = (credit) => `${credit.name.trim().toLowerCase()}\0${credit.url ?? ""}`;
var artistsFromCredits = (credits) => {
  const byKey = /* @__PURE__ */ new Map();
  for (const credit of credits) {
    const key = artistKey(credit);
    const known = byKey.get(key);
    if (known) {
      known.licenses.add(credit.license ?? "");
      continue;
    }
    byKey.set(key, {
      artist: {
        uid: `artist-${byKey.size + 1}`,
        name: credit.name.trim(),
        ...credit.url ? { url: credit.url } : {}
      },
      licenses: /* @__PURE__ */ new Set([credit.license ?? ""])
    });
  }
  const artists = [...byKey.values()].map(({ artist, licenses }) => {
    const [only] = licenses;
    return licenses.size === 1 && only ? { ...artist, license: credits.find((c) => c.license === only)?.license } : artist;
  });
  const toArtistCredit = (credit) => {
    const index = [...byKey.keys()].indexOf(artistKey(credit));
    const artist = artists[index];
    if (!artist) {
      throw new Error("v32-to-v33: a credit lost its artist");
    }
    return {
      artistUid: artist.uid,
      ...credit.license && !artist.license ? { license: credit.license } : {}
    };
  };
  return { artists, toArtistCredit };
};
var v32ToV33 = (v32) => {
  const credits = [
    v32.image?.credit,
    ...v32.assets.map((file) => file.credit),
    ...v32.entities.map((file) => file.credit),
    ...v32.sheets.map((file) => file.credit),
    ...v32.widgets.map((file) => file.credit),
    ...v32.sceneMaps.map((file) => file.credit),
    ...v32.sceneBackgrounds.map((file) => file.credit)
  ].filter((credit) => !!credit);
  const { artists, toArtistCredit } = artistsFromCredits(credits);
  const artistCreditOf = (credit) => credit ? { artistCredit: toArtistCredit(credit) } : {};
  return {
    ...v32,
    version: 33,
    artists,
    ...v32.image ? (({ credit, ...image }) => ({
      image: { ...image, ...artistCreditOf(credit) }
    }))(v32.image) : {},
    assets: v32.assets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    entities: v32.entities.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    sheets: v32.sheets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    widgets: v32.widgets.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    sceneMaps: v32.sceneMaps.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    })),
    sceneBackgrounds: v32.sceneBackgrounds.map(({ credit, ...file }) => ({
      ...file,
      ...artistCreditOf(credit)
    }))
  };
};

// src/migrations/v33-to-v32.ts
var v33ToV32 = (v33) => {
  const artistsByUid = new Map(
    v33.artists.map((artist) => [artist.uid, artist])
  );
  const toCredit = (artistCredit) => {
    const artist = artistsByUid.get(artistCredit.artistUid);
    if (!artist) {
      return null;
    }
    const license = artistCredit.license ?? artist.license;
    return {
      name: artist.name,
      ...artist.url ? { url: artist.url } : {},
      ...license ? { license } : {}
    };
  };
  const creditOf = (artistCredit) => {
    const credit = artistCredit ? toCredit(artistCredit) : null;
    return credit ? { credit } : {};
  };
  const { artists: _artists, image, ...rest } = v33;
  return {
    ...rest,
    version: 32,
    ...image ? (({ artistCredit, ...cover }) => ({
      image: { ...cover, ...creditOf(artistCredit) }
    }))(image) : {},
    assets: v33.assets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    entities: v33.entities.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    sheets: v33.sheets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    widgets: v33.widgets.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    sceneMaps: v33.sceneMaps.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    })),
    sceneBackgrounds: v33.sceneBackgrounds.map(({ artistCredit, ...file }) => ({
      ...file,
      ...creditOf(artistCredit)
    }))
  };
};

// src/migrations/v33-to-v34.ts
var v33ToV34 = (v33) => ({
  ...v33,
  version: 34
});

// src/migrations/v34-to-v33.ts
var v34ToV33 = (v34) => ({
  ...v34,
  version: 33,
  entities: v34.entities.map(({ icon: _icon, hue: _hue, ...entity }) => entity)
});

// src/migrations/v34-to-v35.ts
var v34ToV35 = (v34) => ({
  ...v34,
  version: 35
});

// src/migrations/v35-to-v34.ts
var v35ToV34 = (v35) => ({
  ...v35,
  version: 34,
  entities: v35.entities.map((entity) => ({
    ...entity,
    modes: entity.modes.map(({ lists: _lists, ...mode }) => mode)
  })),
  entitySpawns: v35.entitySpawns.map(
    ({ choices: _choices, ...spawn }) => spawn
  )
});

// src/migrations/v35-to-v36.ts
var v35ToV36 = (v35) => ({
  ...v35,
  version: 36
});

// src/migrations/v36-to-v35.ts
var v36ToV35 = (v36) => {
  const laneWidgetUids = new Set(
    v36.datasets.flatMap((dataset) => dataset.laneWidgetUids ?? [])
  );
  return {
    ...v36,
    version: 35,
    datasets: v36.datasets.map(
      ({ laneWidgetUids: _laneWidgetUids, ...dataset }) => dataset
    ),
    widgets: v36.widgets.filter((widget) => !laneWidgetUids.has(widget.uid)).map(({ lane: _lane, ...widget }) => widget),
    sheets: v36.sheets.map((sheet) => ({
      ...sheet,
      widgetUids: sheet.widgetUids.filter((uid) => !laneWidgetUids.has(uid))
    })),
    variables: v36.variables.map((variable) => {
      if (variable.type === "number" || variable.type === "formula" || variable.type === "entitySpawnRef") {
        const { gameDisplay: _gameDisplay, ...rest } = variable;
        return rest;
      }
      return variable;
    })
  };
};

// src/migrations/v36-to-v37.ts
var v36ToV37 = (v36) => ({
  ...v36,
  version: 37
});

// src/migrations/v37-to-v36.ts
var v37ToV36 = (v37) => ({
  ...v37,
  version: 36,
  datasets: v37.datasets.map(({ onlyIf: _onlyIf, ...dataset }) => dataset),
  variables: v37.variables.map((variable) => {
    if (variable.type === "number") {
      const { refresh: _refresh, ...rest } = variable;
      return rest;
    }
    return variable;
  })
});

// src/migrations/v37-to-v38.ts
var nameOf = (icon) => {
  const words = icon.split("-").join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};
var v37ToV38 = (v37) => ({
  ...v37,
  version: 38,
  datasets: v37.datasets.map((dataset) => {
    const icons = [
      ...new Set(
        v37.variables.flatMap(
          ({ icon, datasetsUids }) => icon && datasetsUids.includes(dataset.uid) ? [icon] : []
        )
      )
    ];
    return icons.length > 0 ? {
      ...dataset,
      categories: icons.map((icon) => ({
        uid: icon,
        name: nameOf(icon),
        icon
      }))
    } : dataset;
  }),
  variables: v37.variables.map(
    ({ icon, ...variable }) => icon && variable.datasetsUids.length > 0 ? {
      ...variable,
      categoryByDataset: Object.fromEntries(
        variable.datasetsUids.map((datasetUid) => [datasetUid, icon])
      )
    } : variable
  )
});

// src/migrations/v38-to-v37.ts
var v38ToV37 = (v38) => {
  const categoriesOf = new Map(
    v38.datasets.map(({ uid, categories }) => [uid, categories ?? []])
  );
  return {
    ...v38,
    version: 37,
    datasets: v38.datasets.map(
      ({ categories: _categories, ...dataset }) => dataset
    ),
    variables: v38.variables.map(({ categoryByDataset, ...variable }) => {
      const icon = variable.datasetsUids.map(
        (datasetUid) => categoriesOf.get(datasetUid)?.find(({ uid }) => uid === categoryByDataset?.[datasetUid])?.icon
      ).find((found) => found !== void 0);
      return icon ? { ...variable, icon } : variable;
    })
  };
};

// src/migrations/v38-to-v39.ts
var v38ToV39 = (v38) => ({
  ...v38,
  version: 39
});

// src/migrations/v39-to-v38.ts
var v39ToV38 = (v39) => ({
  ...v39,
  version: 38,
  entities: v39.entities.map((entity) => {
    if (entity.type !== "character") {
      return entity;
    }
    const { activeModes: _activeModes, ...character } = entity;
    return character;
  })
});

// src/migrations/v39-to-v40.ts
var v39ToV40 = (v39) => {
  const laneWidgetUids = new Set(
    v39.datasets.flatMap(({ laneWidgetUids: laneWidgetUids2 }) => laneWidgetUids2 ?? [])
  );
  return {
    ...v39,
    version: 40,
    datasets: v39.datasets.map(
      ({ laneWidgetUids: _laneWidgetUids, ...dataset }) => dataset
    ),
    widgets: v39.widgets.filter(({ uid }) => !laneWidgetUids.has(uid)).map(({ lane: _lane, ...widget }) => widget),
    attributesSets: []
  };
};

// src/migrations/v40-to-v39.ts
var v40ToV39 = (v40) => {
  const { attributesSets, ...rest } = v40;
  const setWidgetUids = new Set(
    attributesSets.flatMap(({ widgetUids }) => widgetUids)
  );
  return {
    ...rest,
    version: 39,
    widgets: v40.widgets.filter(({ uid }) => !setWidgetUids.has(uid)).map(({ slot: _slot, ...widget }) => widget)
  };
};

// src/migrations/v40-to-v41.ts
var v40ToV41 = (v40) => {
  const looks = /* @__PURE__ */ new Map();
  for (const variable of v40.variables) {
    if ((variable.type === "number" || variable.type === "formula") && variable.gameDisplay) {
      const { color, icon, pipsIcon } = variable.gameDisplay;
      const bounds = variable.type === "formula" ? {
        max: variable.gameDisplay.max,
        maxVariable: variable.gameDisplay.maxVariable
      } : {};
      looks.set(variable.uid, { color, icon, pipsIcon, ...bounds });
    }
  }
  const setWidgetUids = new Set(
    v40.attributesSets.flatMap(({ widgetUids }) => widgetUids)
  );
  return {
    ...v40,
    version: 41,
    variables: v40.variables.map((variable) => {
      if (variable.type !== "number" && variable.type !== "formula") {
        return variable;
      }
      const { gameDisplay: _gameDisplay, ...rest } = variable;
      return rest;
    }),
    widgets: v40.widgets.map((widget) => {
      const look = widget.variableUid ? looks.get(widget.variableUid) : void 0;
      return look && setWidgetUids.has(widget.uid) ? dressed(widget, look) : widget;
    })
  };
};
function dressed(widget, look) {
  const boundsOf = (own) => own.max === void 0 && !own.maxVariable ? { max: look.max, maxVariable: look.maxVariable } : {};
  const style = { ...widget.style, color: widget.style?.color ?? look.color };
  switch (widget.type) {
    case "bar":
      return {
        ...widget,
        ...boundsOf(widget),
        barColor: widget.barColor ?? look.color
      };
    case "pips":
      return {
        ...widget,
        ...boundsOf(widget),
        style,
        icon: widget.icon ?? look.pipsIcon
      };
    case "bigNumber":
      return {
        ...widget,
        ...boundsOf(widget),
        style,
        icon: look.icon
      };
    default:
      return widget;
  }
}

// src/migrations/v41-to-v40.ts
var v41ToV40 = (v41) => ({
  ...v41,
  version: 40,
  widgets: v41.widgets.map((widget) => {
    if (widget.type !== "bigNumber") {
      return widget;
    }
    const { icon: _icon, ...rest } = widget;
    return rest;
  })
});

// src/migrations/v41-to-v42.ts
var v41ToV42 = (v41) => ({
  ...v41,
  version: 42
});

// src/migrations/v42-to-v41.ts
var v42ToV41 = (v42) => ({
  ...v42,
  version: 41,
  variables: v42.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { lists: _lists, entityLists: _entityLists, ...rest } = variable;
    return rest;
  }),
  entities: v42.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(
      ({ lists: _lists, entityLists: _entityLists, ...action }) => action
    )
  }))
});

// src/migrations/v42-to-v43.ts
var v42ToV43 = (v42) => ({
  ...v42,
  version: 43
});

// src/migrations/v43-to-v42.ts
var v43ToV42 = (v43) => ({
  ...v43,
  version: 42,
  entities: v43.entities.map(toV13),
  entitySubtypes: v43.entitySubtypes.flatMap(
    (subtype) => subtype.baseType === "vehicle" ? [] : [{ ...subtype, baseType: subtype.baseType === "aspect" ? "note" : subtype.baseType }]
  ),
  datasets: v43.datasets.map((dataset) => ({
    ...dataset,
    targets: toV42Types(dataset.targets)
  })),
  variables: v43.variables.map(
    (variable) => "targetsTypes" in variable && variable.targetsTypes ? { ...variable, targetsTypes: toV42Types(variable.targetsTypes) } : variable
  )
});
function toV42Types(names) {
  return names.flatMap((name) => {
    if (name === "vehicle") {
      return [];
    }
    return [name === "aspect" ? "note" : name];
  });
}
function toV13(entity) {
  switch (entity.type) {
    case "aspect":
      return { ...entity, type: "note" };
    case "vehicle": {
      const { unique: unique2, scenesUids, ...rest } = entity;
      return unique2 ? { ...rest, type: "place", scenesUids } : { ...rest, type: "creature" };
    }
    case "creature":
    case "item": {
      const { unique: _unique, ...rest } = entity;
      return rest;
    }
    default:
      return entity;
  }
}

// src/migrations/v43-to-v44.ts
var v43ToV44 = (v43) => ({
  ...v43,
  version: 44
});

// src/migrations/v44-to-v43.ts
var v44ToV43 = (v44) => ({
  ...v44,
  version: 43,
  variables: v44.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { prompts: _prompts, ...rest } = variable;
    return rest;
  }),
  entities: v44.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(({ prompts: _prompts, ...action }) => action)
  }))
});

// src/migrations/v44-to-v45.ts
var v44ToV45 = (v44) => ({
  ...v44,
  version: 45
});

// src/migrations/v45-to-v44.ts
var v45ToV44 = (v45) => ({
  ...v45,
  version: 44,
  variables: v45.variables.map((variable) => {
    if (variable.type !== "roll") {
      return variable;
    }
    const { zone: _zone, ...rest } = variable;
    return rest;
  }),
  entities: v45.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(({ zone: _zone, ...action }) => action)
  }))
});

// src/migrations/v45-to-v46.ts
var v45ToV46 = (v45) => ({
  ...v45,
  version: 46
});

// src/migrations/v46-to-v45.ts
var v46ToV45 = (v46) => {
  const tableNames = new Map(
    v46.dataTables.map(({ uid, name }) => [
      uid,
      name.en ?? Object.values(name)[0] ?? ""
    ])
  );
  function toMarkdown(chunk) {
    if (chunk.type !== "dataTable") {
      return chunk;
    }
    const {
      dataTableUid,
      columnUids: _columnUids,
      onlyRows: _onlyRows,
      ...base2
    } = chunk;
    return {
      ...base2,
      type: "markdown",
      content: tableNames.get(dataTableUid) ?? ""
    };
  }
  return {
    ...v46,
    version: 45,
    chunks: v46.chunks.map(toMarkdown),
    widgets: v46.widgets.map((widget) => {
      if (widget.type !== "bigNumber") {
        return widget;
      }
      const { showMax: _showMax, ...rest } = widget;
      return rest;
    })
  };
};

// src/migrations/v46-to-v47.ts
var v46ToV47 = (v46) => ({
  ...v46,
  version: 47
});

// src/migrations/v47-to-v46.ts
var v47ToV46 = (v47) => ({
  ...v47,
  version: 46,
  entities: v47.entities.map(
    (entity) => entity.item?.kind === "countable" ? { ...entity, item: { kind: "countable" } } : entity
  )
});

// src/migrations/v47-to-v48.ts
var v47ToV48 = (v47) => ({
  ...v47,
  version: 48,
  datasets: v47.datasets.map((dataset) => ({ ...dataset, variablesOrder: [] }))
});

// src/migrations/v48-to-v47.ts
var v48ToV47 = (v48) => ({
  ...v48,
  version: 47,
  variables: v48.variables.map(
    (variable) => variable.type === "roll" ? withoutTable(variable) : variable
  ),
  entities: v48.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(withoutTable)
  })),
  randomTables: v48.randomTables.map((table) => ({
    ...table,
    rows: table.rows.map(({ key: _key, ...row }) => row)
  })),
  datasets: v48.datasets.map(
    ({ variablesOrder: _variablesOrder, ...dataset }) => dataset
  )
});
function withoutTable(action) {
  const { zone, ...rest } = action;
  const isForTable = zone?.table && !zone.outcomes?.length;
  return zone && !isForTable ? { ...rest, zone: toZoneV45(zone) } : rest;
}
function toZoneV45({
  table: _table,
  outcomes,
  ...zone
}) {
  return outcomes ? {
    ...zone,
    outcomes: outcomes.map((outcome) => ({
      ...outcome,
      zone: toZoneV45(outcome.zone)
    }))
  } : zone;
}

// src/migrations/v48-to-v49.ts
var v48ToV49 = (v48) => ({
  ...v48,
  version: 49
});

// src/migrations/v49-to-v48.ts
var NO_ROW = VariableChoiceUidSchema.parse("no-row");
var v49ToV48 = (v49) => ({
  ...v49,
  version: 48,
  chunks: v49.chunks.map(toChunkV46)
});
function toChunkV46(chunk) {
  if (chunk.type !== "dataTable") {
    return chunk;
  }
  const { onlyRows, ...rest } = chunk;
  return onlyRows ? { ...rest, onlyRows: onlyRows.map(toLineV46) } : rest;
}
var toLineV46 = (line) => "values" in line ? line : { columnUid: line.columnUid, values: [NO_ROW] };

// src/migrations/v49-to-v50.ts
var v49ToV50 = (v49) => ({
  ...v49,
  version: 50
});

// src/migrations/v50-to-v49.ts
var v50ToV49 = (v50) => ({
  ...v50,
  version: 49,
  variables: v50.variables.map(
    ({ isHiddenFromAbilities: _isHiddenFromAbilities, ...variable }) => variable
  )
});

// src/migrations/v50-to-v51.ts
var v50ToV51 = (v50) => ({
  ...v50,
  version: 51
});

// src/migrations/v51-to-v50.ts
var v51ToV50 = (v51) => ({
  ...v51,
  version: 50,
  variables: v51.variables.map(
    (variable) => variable.type === "roll" ? withoutQuantity(variable) : variable
  ),
  entities: v51.entities.map((entity) => ({
    ...entity,
    actions: entity.actions.map(withoutQuantity)
  }))
});
function withoutQuantity({ entityLists, zone, ...action }) {
  return {
    ...action,
    ...entityLists ? { entityLists: entityLists.map(toLineV42) } : {},
    ...zone ? { zone: toZoneV48(zone) } : {}
  };
}
function toZoneV48({
  entityLists,
  outcomes,
  ...zone
}) {
  return {
    ...zone,
    ...entityLists ? { entityLists: entityLists.map(toLineV42) } : {},
    ...outcomes ? {
      outcomes: outcomes.map((outcome) => ({
        ...outcome,
        zone: toZoneV48(outcome.zone)
      }))
    } : {}
  };
}
var toLineV42 = ({
  quantity: _quantity,
  ...line
}) => line;

// src/migrations/index.ts
var MIGRATIONS = {
  1: v1ToV2,
  2: v2ToV3,
  3: v3ToV4,
  4: v4ToV5,
  5: v5ToV6,
  6: v6ToV7,
  7: v7ToV8,
  8: v8ToV9,
  9: v9ToV10,
  10: v10ToV11,
  11: v11ToV12,
  12: v12ToV13,
  13: v13ToV14,
  14: v14ToV15,
  15: v15ToV16,
  16: v16ToV17,
  17: v17ToV18,
  18: v18ToV19,
  19: v19ToV20,
  20: v20ToV21,
  21: v21ToV22,
  22: v22ToV23,
  23: v23ToV24,
  24: v24ToV25,
  25: v25ToV26,
  26: v26ToV27,
  27: v27ToV28,
  28: v28ToV29,
  29: v29ToV30,
  30: v30ToV31,
  31: v31ToV32,
  32: v32ToV33,
  33: v33ToV34,
  34: v34ToV35,
  35: v35ToV36,
  36: v36ToV37,
  37: v37ToV38,
  38: v38ToV39,
  39: v39ToV40,
  40: v40ToV41,
  41: v41ToV42,
  42: v42ToV43,
  43: v43ToV44,
  44: v44ToV45,
  45: v45ToV46,
  46: v46ToV47,
  47: v47ToV48,
  48: v48ToV49,
  49: v49ToV50,
  50: v50ToV51
};
var DOWN_MIGRATIONS = {
  2: v2ToV1,
  3: v3ToV2,
  4: v4ToV3,
  5: v5ToV4,
  6: v6ToV5,
  7: v7ToV6,
  8: v8ToV7,
  9: v9ToV8,
  10: v10ToV9,
  11: v11ToV10,
  12: v12ToV11,
  13: v13ToV12,
  14: v14ToV13,
  15: v15ToV14,
  16: v16ToV15,
  17: v17ToV16,
  18: v18ToV17,
  19: v19ToV18,
  20: v20ToV19,
  21: v21ToV20,
  22: v22ToV21,
  23: v23ToV22,
  24: v24ToV23,
  25: v25ToV24,
  26: v26ToV25,
  27: v27ToV26,
  28: v28ToV27,
  29: v29ToV28,
  30: v30ToV29,
  31: v31ToV30,
  32: v32ToV31,
  33: v33ToV32,
  34: v34ToV33,
  35: v35ToV34,
  36: v36ToV35,
  37: v37ToV36,
  38: v38ToV37,
  39: v39ToV38,
  40: v40ToV39,
  41: v41ToV40,
  42: v42ToV41,
  43: v43ToV42,
  44: v44ToV43,
  45: v45ToV44,
  46: v46ToV45,
  47: v47ToV46,
  48: v48ToV47,
  49: v49ToV48,
  50: v50ToV49,
  51: v51ToV50
};
var SCHEMA_BY_VERSION = {
  1: BeyondPaperV1Schema,
  2: BeyondPaperV2Schema,
  3: BeyondPaperV3Schema,
  4: BeyondPaperV4Schema,
  5: BeyondPaperV5Schema,
  6: BeyondPaperV6Schema,
  7: BeyondPaperV7Schema,
  8: BeyondPaperV8Schema,
  9: BeyondPaperV9Schema,
  10: BeyondPaperV10Schema,
  11: BeyondPaperV11Schema,
  12: BeyondPaperV12Schema,
  13: BeyondPaperV13Schema,
  14: BeyondPaperV14Schema,
  15: BeyondPaperV15Schema,
  16: BeyondPaperV16Schema,
  17: BeyondPaperV17Schema,
  18: BeyondPaperV18Schema,
  19: BeyondPaperV19Schema,
  20: BeyondPaperV20Schema,
  21: BeyondPaperV21Schema,
  22: BeyondPaperV22Schema,
  23: BeyondPaperV23Schema,
  24: BeyondPaperV24Schema,
  25: BeyondPaperV25Schema,
  26: BeyondPaperV26Schema,
  27: BeyondPaperV27Schema,
  28: BeyondPaperV28Schema,
  29: BeyondPaperV29Schema,
  30: BeyondPaperV30Schema,
  31: BeyondPaperV31Schema,
  32: BeyondPaperV32Schema,
  33: BeyondPaperV33Schema,
  34: BeyondPaperV34Schema,
  35: BeyondPaperV35Schema,
  36: BeyondPaperV36Schema,
  37: BeyondPaperV37Schema,
  38: BeyondPaperV38Schema,
  39: BeyondPaperV39Schema,
  40: BeyondPaperV40Schema,
  41: BeyondPaperV41Schema,
  42: BeyondPaperV42Schema,
  43: BeyondPaperV43Schema,
  44: BeyondPaperV44Schema,
  45: BeyondPaperV45Schema,
  46: BeyondPaperV46Schema,
  47: BeyondPaperV47Schema,
  48: BeyondPaperV48Schema,
  49: BeyondPaperV49Schema,
  50: BeyondPaperV50Schema,
  51: BeyondPaperV51Schema
};
var migrate = (raw, targetVersion = BYPP_FORMAT_VERSION) => {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("migrate: input is not an object");
  }
  if (!("version" in raw) || typeof raw.version !== "number") {
    throw new Error("migrate: input is missing a numeric `version` field");
  }
  let current = raw;
  let currentVersion = raw.version;
  const sourceSchema = SCHEMA_BY_VERSION[currentVersion];
  if (sourceSchema) {
    current = parseOrThrow(sourceSchema, current, currentVersion, "input");
  }
  while (currentVersion < targetVersion) {
    const step = MIGRATIONS[currentVersion];
    if (!step) {
      throw new Error(
        `migrate: no upgrade registered from v${currentVersion} to v${currentVersion + 1}`
      );
    }
    current = step(current);
    currentVersion++;
    assertVersionBumped(current, currentVersion);
    current = validateStep(current, currentVersion);
  }
  while (currentVersion > targetVersion) {
    const step = DOWN_MIGRATIONS[currentVersion];
    if (!step) {
      throw new Error(
        `migrate: no downgrade registered from v${currentVersion} to v${currentVersion - 1}`
      );
    }
    current = step(current);
    currentVersion--;
    assertVersionBumped(current, currentVersion);
    current = validateStep(current, currentVersion);
  }
  return current;
};
var parseOrThrow = (schema, value, version, label) => {
  const result = schema.safeParse(value);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n");
    const prefix = label === "input" ? `migrate: input does not conform to v${version} schema` : `migrate: step output for v${version} failed validation`;
    throw new Error(`${prefix}:
${issues}`);
  }
  return result.data;
};
var assertVersionBumped = (current, expected) => {
  const observed = typeof current === "object" && current !== null && "version" in current && typeof current.version === "number" ? current.version : null;
  if (observed !== expected) {
    throw new Error(
      `migrate: step did not set output.version to v${expected} (got ${observed})`
    );
  }
};
var validateStep = (current, version) => {
  const schema = SCHEMA_BY_VERSION[version];
  if (!schema) {
    return current;
  }
  return parseOrThrow(schema, current, version, "step output");
};

// src/models/system-variable.v31.schema.ts
import { z as z210 } from "zod/v3";
var SystemVariableUidV31Schema = z210.enum([
  "system-name",
  "system-description",
  "system-image",
  "system-inventory",
  "system-quantity",
  "system-weight"
]);

// src/models/system-variable.v47.schema.ts
import { z as z211 } from "zod/v3";
var SystemVariableUidV47Schema = z211.enum([
  ...SystemVariableUidV31Schema.options,
  "system-summons",
  "system-price"
]);
export {
  AbilityEntityV19Schema as AbilityEntitySchema,
  AbilityEntityV10Schema,
  AbilityEntityV11Schema,
  AbilityEntityV13Schema,
  AbilityEntityV15Schema,
  AbilityEntityV16Schema,
  AbilityEntityV17Schema,
  AbilityEntityV18Schema,
  AbilityEntityV19Schema,
  AbilityEntityV1Schema,
  AbilityEntityV2Schema,
  AbilityEntityV3Schema,
  AbilityEntityV4Schema,
  AbilityEntityV5Schema,
  AbilityEntityV6Schema,
  AbilityEntityV7Schema,
  AbilityEntityV8Schema,
  AbilityEntityV9Schema,
  ActionEntityListLineV51Schema as ActionEntityListLineSchema,
  ActionEntityListLineV42Schema,
  ActionEntityListLineV51Schema,
  ActionListLineV42Schema as ActionListLineSchema,
  ActionListLineV42Schema,
  ActionOutcomeKindV45Schema as ActionOutcomeKindSchema,
  ActionOutcomeKindV45Schema,
  ActionOutcomeV51Schema as ActionOutcomeSchema,
  ActionOutcomeV45Schema,
  ActionOutcomeV48Schema,
  ActionOutcomeV51Schema,
  ActionPromptOptionKeyV44Schema,
  ActionPromptOptionV44Schema as ActionPromptOptionSchema,
  ActionPromptOptionV44Schema,
  ActionPromptV44Schema as ActionPromptSchema,
  ActionPromptV44Schema,
  ActionRequirementComparatorV45Schema as ActionRequirementComparatorSchema,
  ActionRequirementComparatorV45Schema,
  ActionRequirementV45Schema as ActionRequirementSchema,
  ActionRequirementV45Schema,
  ActionRollV26Schema as ActionRollSchema,
  ActionRollV26Schema,
  ActionSectionsV51Schema as ActionSectionsSchema,
  ActionSectionsV26Schema,
  ActionSectionsV42Schema,
  ActionSectionsV44Schema,
  ActionSectionsV45Schema,
  ActionSectionsV48Schema,
  ActionSectionsV51Schema,
  ActionTableV48Schema as ActionTableSchema,
  ActionTableV48Schema,
  IconCompoSlotConfigV1Schema as ActionVisualIconCompoSlotConfigSchema,
  ActionVisualV1Schema as ActionVisualSchema,
  ActionVisualV1Schema,
  ActionZoneV51Schema as ActionZoneSchema,
  ActionZoneV45Schema,
  ActionZoneV48Schema,
  ActionZoneV51Schema,
  ArtistCreditV1Schema as ArtistCreditSchema,
  ArtistCreditV1Schema,
  ArtistV33Schema as ArtistSchema,
  ArtistV33Schema,
  AspectEntityV19Schema as AspectEntitySchema,
  AspectEntityV14Schema,
  AspectEntityV15Schema,
  AspectEntityV16Schema,
  AspectEntityV17Schema,
  AspectEntityV18Schema,
  AspectEntityV19Schema,
  AssetBaseV4Schema as AssetBaseSchema,
  AssetBaseV1Schema,
  AssetBaseV2Schema,
  AssetBaseV3Schema,
  AssetBaseV4Schema,
  AssetV4Schema as AssetSchema,
  AssetUidSchema,
  AssetV1Schema,
  AssetV2Schema,
  AssetV3Schema,
  AssetV4Schema,
  AttributesSetLaneV40Schema as AttributesSetLaneSchema,
  AttributesSetLaneV40Schema,
  AttributesSetV40Schema as AttributesSetSchema,
  AttributesSetV40Schema,
  AttributionV3Schema as AttributionSchema,
  AttributionV3Schema,
  AudioAssetV4Schema as AudioAssetSchema,
  AudioAssetV1Schema,
  AudioAssetV2Schema,
  AudioAssetV3Schema,
  AudioAssetV4Schema,
  AudioExternalAssetV4Schema as AudioExternalAssetSchema,
  AudioExternalAssetV1Schema,
  AudioExternalAssetV2Schema,
  AudioExternalAssetV3Schema,
  AudioExternalAssetV4Schema,
  BYPP_FORMAT_EXT,
  BYPP_FORMAT_VERSION,
  BarOrientationV1Schema as BarOrientationSchema,
  BarOrientationV1Schema,
  BeyondPaperV51Schema as BeyondPaperSchema,
  BeyondPaperV10Schema,
  BeyondPaperV11Schema,
  BeyondPaperV12Schema,
  BeyondPaperV13Schema,
  BeyondPaperV14Schema,
  BeyondPaperV15Schema,
  BeyondPaperV16Schema,
  BeyondPaperV17Schema,
  BeyondPaperV18Schema,
  BeyondPaperV19Schema,
  BeyondPaperV1Schema,
  BeyondPaperV20Schema,
  BeyondPaperV21Schema,
  BeyondPaperV22Schema,
  BeyondPaperV23Schema,
  BeyondPaperV24Schema,
  BeyondPaperV25Schema,
  BeyondPaperV26Schema,
  BeyondPaperV27Schema,
  BeyondPaperV28Schema,
  BeyondPaperV29Schema,
  BeyondPaperV2Schema,
  BeyondPaperV30Schema,
  BeyondPaperV31Schema,
  BeyondPaperV32Schema,
  BeyondPaperV33Schema,
  BeyondPaperV34Schema,
  BeyondPaperV35Schema,
  BeyondPaperV36Schema,
  BeyondPaperV37Schema,
  BeyondPaperV38Schema,
  BeyondPaperV39Schema,
  BeyondPaperV3Schema,
  BeyondPaperV40Schema,
  BeyondPaperV41Schema,
  BeyondPaperV42Schema,
  BeyondPaperV43Schema,
  BeyondPaperV44Schema,
  BeyondPaperV45Schema,
  BeyondPaperV46Schema,
  BeyondPaperV47Schema,
  BeyondPaperV48Schema,
  BeyondPaperV49Schema,
  BeyondPaperV4Schema,
  BeyondPaperV50Schema,
  BeyondPaperV51Schema,
  BeyondPaperV5Schema,
  BeyondPaperV6Schema,
  BeyondPaperV7Schema,
  BeyondPaperV8Schema,
  BeyondPaperV9Schema,
  BooleanVariableV22Schema as BooleanVariableSchema,
  BooleanVariableV11Schema,
  BooleanVariableV16Schema,
  BooleanVariableV1Schema,
  BooleanVariableV22Schema,
  BooleanVariableV8Schema,
  BundleCreditV29Schema as BundleCreditSchema,
  BundleCreditV29Schema,
  BundleImageV15Schema as BundleImageSchema,
  BundleImageV14Schema,
  BundleImageV15Schema,
  ByppFileUrlV1Schema as ByppFileUrlSchema,
  ByppFileUrlV1Schema,
  CategoryByDatasetV16Schema as CategoryByDatasetSchema,
  CategoryByDatasetV16Schema,
  CcLicenseV3Schema as CcLicenseSchema,
  CcLicenseV3Schema,
  CharacterEntityV19Schema as CharacterEntitySchema,
  CharacterEntityV10Schema,
  CharacterEntityV11Schema,
  CharacterEntityV12Schema,
  CharacterEntityV13Schema,
  CharacterEntityV15Schema,
  CharacterEntityV16Schema,
  CharacterEntityV17Schema,
  CharacterEntityV18Schema,
  CharacterEntityV19Schema,
  CharacterEntityV1Schema,
  CharacterEntityV2Schema,
  CharacterEntityV3Schema,
  CharacterEntityV4Schema,
  CharacterEntityV5Schema,
  CharacterEntityV6Schema,
  CharacterEntityV7Schema,
  CharacterEntityV8Schema,
  CharacterEntityV9Schema,
  ChoiceOptionV27Schema as ChoiceOptionSchema,
  ChoiceOptionV1Schema,
  ChoiceOptionV27Schema,
  ChoiceVariableV22Schema as ChoiceVariableSchema,
  ChoiceVariableV11Schema,
  ChoiceVariableV16Schema,
  ChoiceVariableV1Schema,
  ChoiceVariableV22Schema,
  ChoiceVariableV8Schema,
  ChunkBaseV2Schema as ChunkBaseSchema,
  ChunkBaseV1Schema,
  ChunkBaseV2Schema,
  ChunkBlockStyleV1Schema as ChunkBlockStyleSchema,
  ChunkBlockStyleV1Schema,
  ChunkDataTableV49Schema as ChunkDataTableSchema,
  ChunkDataTableV46Schema,
  ChunkDataTableV49Schema,
  ChunkGalleryV2Schema as ChunkGallerySchema,
  ChunkGalleryV1Schema,
  ChunkGalleryV2Schema,
  ChunkHeadingLevelV1Schema as ChunkHeadingLevelSchema,
  ChunkHeadingLevelV1Schema,
  ChunkHeadingModeV1Schema as ChunkHeadingModeSchema,
  ChunkHeadingModeV1Schema,
  ChunkMarkdownV12Schema as ChunkMarkdownSchema,
  ChunkMarkdownV12Schema,
  ChunkRandomV2Schema as ChunkRandomSchema,
  ChunkRandomV1Schema,
  ChunkRandomV2Schema,
  ChunkV49Schema as ChunkSchema,
  ChunkTextProxyV1Schema,
  ChunkTextProxyV2Schema,
  ChunkTextV11Schema as ChunkTextSchema,
  ChunkTextV11Schema,
  ChunkTextV1Schema,
  ChunkTextV2Schema,
  ChunkUidSchema,
  ChunkV11Schema,
  ChunkV12Schema,
  ChunkV1Schema,
  ChunkV2Schema,
  ChunkV46Schema,
  ChunkV49Schema,
  CreatureEntityV19Schema as CreatureEntitySchema,
  CreatureEntityV10Schema,
  CreatureEntityV11Schema,
  CreatureEntityV13Schema,
  CreatureEntityV14Schema,
  CreatureEntityV15Schema,
  CreatureEntityV16Schema,
  CreatureEntityV17Schema,
  CreatureEntityV18Schema,
  CreatureEntityV19Schema,
  CreatureEntityV1Schema,
  CreatureEntityV2Schema,
  CreatureEntityV3Schema,
  CreatureEntityV4Schema,
  CreatureEntityV5Schema,
  CreatureEntityV6Schema,
  CreatureEntityV7Schema,
  CreatureEntityV8Schema,
  CreatureEntityV9Schema,
  CreditV1Schema as CreditSchema,
  CreditV1Schema,
  CurrencyV47Schema as CurrencySchema,
  CurrencyV47Schema,
  CustomImageSceneBackgroundV5Schema as CustomImageSceneBackgroundSchema,
  CustomImageSceneBackgroundV1Schema,
  CustomImageSceneBackgroundV2Schema,
  CustomImageSceneBackgroundV3Schema,
  CustomImageSceneBackgroundV4Schema,
  CustomImageSceneBackgroundV5Schema,
  CustomImageSceneMapV5Schema as CustomImageSceneMapSchema,
  CustomImageSceneMapV1Schema,
  CustomImageSceneMapV2Schema,
  CustomImageSceneMapV3Schema,
  CustomImageSceneMapV4Schema,
  CustomImageSceneMapV5Schema,
  CustomVideoSceneBackgroundV5Schema as CustomVideoSceneBackgroundSchema,
  CustomVideoSceneBackgroundV1Schema,
  CustomVideoSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV4Schema,
  CustomVideoSceneBackgroundV5Schema,
  CustomVideoSceneMapV5Schema as CustomVideoSceneMapSchema,
  CustomVideoSceneMapV1Schema,
  CustomVideoSceneMapV2Schema,
  CustomVideoSceneMapV3Schema,
  CustomVideoSceneMapV4Schema,
  CustomVideoSceneMapV5Schema,
  DOWN_MIGRATIONS,
  DataTableCellValueV2Schema as DataTableCellValueSchema,
  DataTableCellValueV2Schema,
  DataTableColumnBooleanV2Schema as DataTableColumnBooleanSchema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV4Schema as DataTableColumnChoiceSchema,
  DataTableColumnChoiceV2Schema,
  DataTableColumnChoiceV4Schema,
  DataTableColumnDataTableLookupV2Schema as DataTableColumnDataTableLookupSchema,
  DataTableColumnDataTableLookupV2Schema,
  DataTableColumnDataTableRefV2Schema as DataTableColumnDataTableRefSchema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnIconV2Schema as DataTableColumnIconSchema,
  DataTableColumnIconV2Schema,
  DataTableColumnNumberV2Schema as DataTableColumnNumberSchema,
  DataTableColumnNumberV2Schema,
  DataTableColumnV4Schema as DataTableColumnSchema,
  DataTableColumnTextV2Schema as DataTableColumnTextSchema,
  DataTableColumnTextV2Schema,
  DataTableColumnTranslatableTextV2Schema as DataTableColumnTranslatableTextSchema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnUidSchema,
  DataTableColumnV2Schema,
  DataTableColumnV4Schema,
  DataTableComparatorV49Schema as DataTableComparatorSchema,
  DataTableComparatorV49Schema,
  DataTableConditionV49Schema as DataTableConditionSchema,
  DataTableConditionV46Schema,
  DataTableConditionV49Schema,
  DataTableDirectLookupVariableV22Schema as DataTableDirectLookupVariableSchema,
  DataTableDirectLookupVariableV11Schema,
  DataTableDirectLookupVariableV16Schema,
  DataTableDirectLookupVariableV22Schema,
  DataTableDirectLookupVariableV6Schema,
  DataTableDirectLookupVariableV8Schema,
  DataTableLookupVariableV22Schema as DataTableLookupVariableSchema,
  DataTableLookupVariableV11Schema,
  DataTableLookupVariableV16Schema,
  DataTableLookupVariableV22Schema,
  DataTableLookupVariableV2Schema,
  DataTableLookupVariableV8Schema,
  DataTableNumberConditionV49Schema as DataTableNumberConditionSchema,
  DataTableNumberConditionV49Schema,
  DataTableRefVariableV22Schema as DataTableRefVariableSchema,
  DataTableRefVariableV11Schema,
  DataTableRefVariableV16Schema,
  DataTableRefVariableV22Schema,
  DataTableRefVariableV2Schema,
  DataTableRefVariableV8Schema,
  DataTableRowV3Schema as DataTableRowSchema,
  DataTableRowUidSchema,
  DataTableRowV2Schema,
  DataTableRowV3Schema,
  DataTableV4Schema as DataTableSchema,
  DataTableUidSchema,
  DataTableV2Schema,
  DataTableV3Schema,
  DataTableV4Schema,
  DatasetCategoryV7Schema as DatasetCategorySchema,
  DatasetCategoryV7Schema,
  DatasetConditionV6Schema as DatasetConditionSchema,
  DatasetConditionV6Schema,
  DatasetV9Schema as DatasetSchema,
  DatasetTargetV2Schema as DatasetTargetSchema,
  DatasetTargetV1Schema,
  DatasetTargetV2Schema,
  DatasetUidSchema,
  DatasetV1Schema,
  DatasetV2Schema,
  DatasetV3Schema,
  DatasetV4Schema,
  DatasetV5Schema,
  DatasetV6Schema,
  DatasetV7Schema,
  DatasetV8Schema,
  DatasetV9Schema,
  Dd2VttSceneMapV1Schema,
  DialectFontV1Schema,
  DialectFontV2Schema,
  DialectV3Schema as DialectSchema,
  DialectUidSchema,
  DialectV1Schema,
  DialectV2Schema,
  DialectV3Schema,
  ENTITY_IMAGE_RENDITIONS,
  EntityActionV8Schema as EntityActionSchema,
  EntityActionV1Schema,
  EntityActionV2Schema,
  EntityActionV3Schema,
  EntityActionV4Schema,
  EntityActionV5Schema,
  EntityActionV6Schema,
  EntityActionV7Schema,
  EntityActionV8Schema,
  EntityAssetV4Schema as EntityAssetSchema,
  EntityAssetV1Schema,
  EntityAssetV2Schema,
  EntityAssetV3Schema,
  EntityAssetV4Schema,
  EntityBaseV19Schema as EntityBaseSchema,
  EntityBaseV10Schema,
  EntityBaseV11Schema,
  EntityBaseV13Schema,
  EntityBaseV15Schema,
  EntityBaseV16Schema,
  EntityBaseV17Schema,
  EntityBaseV18Schema,
  EntityBaseV19Schema,
  EntityBaseV1Schema,
  EntityBaseV2Schema,
  EntityBaseV3Schema,
  EntityBaseV4Schema,
  EntityBaseV5Schema,
  EntityBaseV6Schema,
  EntityBaseV7Schema,
  EntityBaseV8Schema,
  EntityBaseV9Schema,
  EntityImageFormatV5Schema as EntityImageFormatSchema,
  EntityImageFormatV5Schema,
  EntityImageObjectFitV5Schema as EntityImageObjectFitSchema,
  EntityImageObjectFitV5Schema,
  EntityLookupVariableV22Schema as EntityLookupVariableSchema,
  EntityLookupVariableV11Schema,
  EntityLookupVariableV16Schema,
  EntityLookupVariableV22Schema,
  EntityLookupVariableV9Schema,
  EntityModeV35Schema as EntityModeSchema,
  EntityModeUidSchema,
  EntityModeV31Schema,
  EntityModeV35Schema,
  EntityRefVariableV22Schema as EntityRefVariableSchema,
  EntityRefVariableV11Schema,
  EntityRefVariableV16Schema,
  EntityRefVariableV22Schema,
  EntityRefVariableV9Schema,
  EntityV19Schema as EntitySchema,
  EntityShortcutRowV31Schema as EntityShortcutRowSchema,
  EntityShortcutRowV31Schema,
  EntityShortcutV31Schema as EntityShortcutSchema,
  EntityShortcutV31Schema,
  EntitySpawnRefVariableV22Schema as EntitySpawnRefVariableSchema,
  EntitySpawnRefVariableV12Schema,
  EntitySpawnRefVariableV14Schema,
  EntitySpawnRefVariableV16Schema,
  EntitySpawnRefVariableV22Schema,
  EntitySpawnV3Schema as EntitySpawnSchema,
  EntitySpawnUidSchema,
  EntitySpawnV1Schema,
  EntitySpawnV2Schema,
  EntitySpawnV3Schema,
  EntitySubtypeV43Schema as EntitySubtypeSchema,
  EntitySubtypeUidSchema,
  EntitySubtypeV30Schema,
  EntitySubtypeV43Schema,
  EntityTypeV14Schema as EntityTypeSchema,
  EntityTypeV14Schema,
  EntityTypeV1Schema,
  EntityTypeV1Schema as EntityTypeV2Schema,
  EntityTypeV1Schema as EntityTypeV3Schema,
  EntityTypeV1Schema as EntityTypeV4Schema,
  EntityTypeV1Schema as EntityTypeV5Schema,
  EntityTypeV1Schema as EntityTypeV6Schema,
  EntityUidSchema,
  EntityV10Schema,
  EntityV11Schema,
  EntityV12Schema,
  EntityV13Schema,
  EntityV14Schema,
  EntityV15Schema,
  EntityV16Schema,
  EntityV17Schema,
  EntityV18Schema,
  EntityV19Schema,
  EntityV1Schema,
  EntityV2Schema,
  EntityV3Schema,
  EntityV4Schema,
  EntityV5Schema,
  EntityV6Schema,
  EntityV7Schema,
  EntityV8Schema,
  EntityV9Schema,
  EventEntityV19Schema as EventEntitySchema,
  EventEntityV10Schema,
  EventEntityV11Schema,
  EventEntityV13Schema,
  EventEntityV15Schema,
  EventEntityV16Schema,
  EventEntityV17Schema,
  EventEntityV18Schema,
  EventEntityV19Schema,
  EventEntityV1Schema,
  EventEntityV2Schema,
  EventEntityV3Schema,
  EventEntityV4Schema,
  EventEntityV5Schema,
  EventEntityV6Schema,
  EventEntityV7Schema,
  EventEntityV8Schema,
  EventEntityV9Schema,
  FormulaGameDisplayV14Schema,
  FormulaVariableV22Schema as FormulaVariableSchema,
  FormulaVariableV11Schema,
  FormulaVariableV14Schema,
  FormulaVariableV16Schema,
  FormulaVariableV17Schema,
  FormulaVariableV1Schema,
  FormulaVariableV22Schema,
  FormulaVariableV8Schema,
  GameDisplayPortraitV14Schema,
  GameDisplayShapeV14Schema,
  GridDataV1Schema as GridDataSchema,
  GridDataV1Schema,
  GroupEntityV19Schema as GroupEntitySchema,
  GroupEntityV10Schema,
  GroupEntityV11Schema,
  GroupEntityV13Schema,
  GroupEntityV15Schema,
  GroupEntityV16Schema,
  GroupEntityV17Schema,
  GroupEntityV18Schema,
  GroupEntityV19Schema,
  GroupEntityV1Schema,
  GroupEntityV2Schema,
  GroupEntityV3Schema,
  GroupEntityV4Schema,
  GroupEntityV5Schema,
  GroupEntityV6Schema,
  GroupEntityV7Schema,
  GroupEntityV8Schema,
  GroupEntityV9Schema,
  GroupRankCharacterV1Schema as GroupRankCharacterSchema,
  GroupRankCharacterV1Schema,
  GroupRankV1Schema as GroupRankSchema,
  GroupRankV1Schema,
  IconCompoV1Schema as IconCompoSchema,
  IconCompoSlotConfigV1Schema as IconCompoSlotConfigSchema,
  IconCompoSlotConfigV1Schema,
  IconCompoV1Schema,
  ImageAssetV4Schema as ImageAssetSchema,
  ImageAssetV1Schema,
  ImageAssetV2Schema,
  ImageAssetV3Schema,
  ImageAssetV4Schema,
  ImageDimensionsV1Schema as ImageDimensionsSchema,
  ImageDimensionsV1Schema,
  ImageVariableV22Schema as ImageVariableSchema,
  ImageVariableV11Schema,
  ImageVariableV16Schema,
  ImageVariableV22Schema,
  ImageVariableV5Schema,
  ImageVariableV8Schema,
  ItemEntityV19Schema as ItemEntitySchema,
  ItemEntityV10Schema,
  ItemEntityV11Schema,
  ItemEntityV13Schema,
  ItemEntityV14Schema,
  ItemEntityV15Schema,
  ItemEntityV16Schema,
  ItemEntityV17Schema,
  ItemEntityV18Schema,
  ItemEntityV19Schema,
  ItemEntityV1Schema,
  ItemEntityV2Schema,
  ItemEntityV3Schema,
  ItemEntityV4Schema,
  ItemEntityV5Schema,
  ItemEntityV6Schema,
  ItemEntityV7Schema,
  ItemEntityV8Schema,
  ItemEntityV9Schema,
  ItemKindV47Schema as ItemKindSchema,
  ItemKindV31Schema,
  ItemKindV47Schema,
  KNOWN_AUDIO_EXTS,
  KNOWN_EXTERNAL_AUDIO_PROVIDERS,
  KNOWN_VTT_SOURCE_FORMATS,
  ListOptionV35Schema as ListOptionSchema,
  ListOptionV35Schema,
  MIGRATIONS,
  ModeListUpdateV35Schema as ModeListUpdateSchema,
  ModeListUpdateV35Schema,
  NoteEntityV19Schema as NoteEntitySchema,
  NoteEntityV10Schema,
  NoteEntityV11Schema,
  NoteEntityV13Schema,
  NoteEntityV15Schema,
  NoteEntityV16Schema,
  NoteEntityV17Schema,
  NoteEntityV18Schema,
  NoteEntityV19Schema,
  NoteEntityV1Schema,
  NoteEntityV2Schema,
  NoteEntityV3Schema,
  NoteEntityV4Schema,
  NoteEntityV5Schema,
  NoteEntityV6Schema,
  NoteEntityV7Schema,
  NoteEntityV8Schema,
  NoteEntityV9Schema,
  NumberGameDisplayV14Schema,
  NumberVariableV22Schema as NumberVariableSchema,
  NumberVariableV11Schema,
  NumberVariableV13Schema,
  NumberVariableV14Schema,
  NumberVariableV15Schema,
  NumberVariableV16Schema,
  NumberVariableV17Schema,
  NumberVariableV1Schema,
  NumberVariableV22Schema,
  NumberVariableV2Schema,
  NumberVariableV8Schema,
  ObjectFitV6Schema as ObjectFitSchema,
  ObjectFitV6Schema,
  PageEntityV1Schema as PageEntitySchema,
  PageEntityV1Schema,
  PageV1Schema as PageSchema,
  PageStandardV1Schema as PageStandardSchema,
  PageStandardV1Schema,
  PageUidSchema,
  PageV1Schema,
  ParentAttributionV4Schema as ParentAttributionSchema,
  ParentAttributionV3Schema,
  ParentAttributionV4Schema,
  PipsLayoutV15Schema as PipsLayoutSchema,
  PipsLayoutV15Schema,
  PlaceEntityV19Schema as PlaceEntitySchema,
  PlaceEntityV10Schema,
  PlaceEntityV11Schema,
  PlaceEntityV13Schema,
  PlaceEntityV15Schema,
  PlaceEntityV16Schema,
  PlaceEntityV17Schema,
  PlaceEntityV18Schema,
  PlaceEntityV19Schema,
  PlaceEntityV1Schema,
  PlaceEntityV2Schema,
  PlaceEntityV3Schema,
  PlaceEntityV4Schema,
  PlaceEntityV5Schema,
  PlaceEntityV6Schema,
  PlaceEntityV7Schema,
  PlaceEntityV8Schema,
  PlaceEntityV9Schema,
  RandomTableRowV48Schema as RandomTableRowSchema,
  RandomTableRowUidSchema,
  RandomTableRowV1Schema,
  RandomTableRowV2Schema,
  RandomTableRowV48Schema,
  RandomTableRowV7Schema,
  RandomTableV48Schema as RandomTableSchema,
  RandomTableUidSchema,
  RandomTableV1Schema,
  RandomTableV2Schema,
  RandomTableV48Schema,
  RandomTableV7Schema,
  RequirementV1Schema as RequirementSchema,
  RequirementSourceV1Schema as RequirementSourceSchema,
  RequirementSourceV1Schema,
  RequirementV1Schema,
  RollVariableV23Schema as RollVariableSchema,
  RollVariableV10Schema,
  RollVariableV11Schema,
  RollVariableV16Schema,
  RollVariableV18Schema,
  RollVariableV19Schema,
  RollVariableV1Schema,
  RollVariableV20Schema,
  RollVariableV21Schema,
  RollVariableV22Schema,
  RollVariableV23Schema,
  RollVariableV8Schema,
  SCHEMA_BY_VERSION,
  SceneBackgroundBaseV2Schema as SceneBackgroundBaseSchema,
  SceneBackgroundBaseV1Schema,
  SceneBackgroundBaseV2Schema,
  SceneBackgroundV5Schema as SceneBackgroundSchema,
  SceneBackgroundUidSchema,
  SceneBackgroundV1Schema,
  SceneBackgroundV2Schema,
  SceneBackgroundV3Schema,
  SceneBackgroundV4Schema,
  SceneBackgroundV5Schema,
  SceneGameModeV1Schema,
  SceneMapBaseV2Schema as SceneMapBaseSchema,
  SceneMapBaseV1Schema,
  SceneMapBaseV2Schema,
  SceneMapV5Schema as SceneMapSchema,
  SceneMapUidSchema,
  SceneMapV1Schema,
  SceneMapV2Schema,
  SceneMapV3Schema,
  SceneMapV4Schema,
  SceneMapV5Schema,
  SceneV2Schema as SceneSchema,
  SceneUidSchema,
  SceneV1Schema,
  SceneV2Schema,
  SheetV9Schema as SheetSchema,
  SheetUidSchema,
  SheetV2Schema,
  SheetV3Schema,
  SheetV5Schema,
  SheetV6Schema,
  SheetV7Schema,
  SheetV8Schema,
  SheetV9Schema,
  ShortcutActionFromV31Schema as ShortcutActionFromSchema,
  ShortcutActionFromV31Schema,
  SidesV6Schema as SidesSchema,
  SidesV6Schema,
  SpawnOwnerV2Schema as SpawnOwnerSchema,
  SpawnOwnerV2Schema,
  SpawnRefGameDisplayV14Schema as SpawnRefGameDisplaySchema,
  SpawnRefGameDisplayV14Schema,
  StackOrderEntryV31Schema as StackOrderEntrySchema,
  StackOrderEntryV31Schema,
  StoryEntityV19Schema as StoryEntitySchema,
  StoryEntityV10Schema,
  StoryEntityV11Schema,
  StoryEntityV13Schema,
  StoryEntityV15Schema,
  StoryEntityV16Schema,
  StoryEntityV17Schema,
  StoryEntityV18Schema,
  StoryEntityV19Schema,
  StoryEntityV1Schema,
  StoryEntityV2Schema,
  StoryEntityV3Schema,
  StoryEntityV4Schema,
  StoryEntityV5Schema,
  StoryEntityV6Schema,
  StoryEntityV7Schema,
  StoryEntityV8Schema,
  StoryEntityV9Schema,
  StyleV6Schema as StyleSchema,
  StyleV1Schema,
  StyleV2Schema,
  StyleV3Schema,
  StyleV4Schema,
  StyleV5Schema,
  StyleV6Schema,
  SystemVariableUidV47Schema as SystemVariableUidSchema,
  SystemVariableUidV31Schema,
  SystemVariableUidV47Schema,
  TagCategoryV2Schema as TagCategorySchema,
  TagCategoryUidSchema,
  TagCategoryV1Schema,
  TagCategoryV2Schema,
  TagV3Schema as TagSchema,
  TagUidSchema,
  TagV1Schema,
  TagV2Schema,
  TagV3Schema,
  TextVariableV22Schema as TextVariableSchema,
  TextVariableV11Schema,
  TextVariableV16Schema,
  TextVariableV1Schema,
  TextVariableV22Schema,
  TextVariableV8Schema,
  ThemeV25Schema as ThemeSchema,
  ThemeStyleV25Schema as ThemeStyleSchema,
  ThemeStyleV25Schema,
  ThemeTagStyleV25Schema as ThemeTagStyleSchema,
  ThemeTagStyleV25Schema,
  ThemeV25Schema,
  TranslatableTextV2Schema as TranslatableTextSchema,
  TranslatableTextV2Schema,
  VariableBaseV8Schema as VariableBaseSchema,
  VariableBaseV1Schema,
  VariableBaseV8Schema,
  VariableChoiceUidSchema,
  VariableDataValueV1Schema as VariableDataValueSchema,
  VariableDataValueV1Schema,
  VariableLabelV27Schema,
  VariableV23Schema as VariableSchema,
  VariableUidSchema,
  VariableUpdateV26Schema as VariableUpdateSchema,
  VariableUpdateV26Schema,
  VariableV10Schema,
  VariableV11Schema,
  VariableV12Schema,
  VariableV13Schema,
  VariableV14Schema,
  VariableV15Schema,
  VariableV16Schema,
  VariableV17Schema,
  VariableV18Schema,
  VariableV19Schema,
  VariableV1Schema,
  VariableV20Schema,
  VariableV21Schema,
  VariableV22Schema,
  VariableV23Schema,
  VariableV2Schema,
  VariableV5Schema,
  VariableV6Schema,
  VariableV7Schema,
  VariableV8Schema,
  VariableV9Schema,
  VariablesDataRecordV1Schema as VariablesDataRecordSchema,
  VariablesDataRecordV1Schema,
  VehicleEntityV19Schema as VehicleEntitySchema,
  VehicleEntityV14Schema,
  VehicleEntityV15Schema,
  VehicleEntityV16Schema,
  VehicleEntityV17Schema,
  VehicleEntityV18Schema,
  VehicleEntityV19Schema,
  VideoAssetV4Schema as VideoAssetSchema,
  VideoAssetV1Schema,
  VideoAssetV2Schema,
  VideoAssetV3Schema,
  VideoAssetV4Schema,
  WidgetActionRollV9Schema as WidgetActionRollSchema,
  WidgetActionRollV16Schema,
  WidgetActionRollV17Schema,
  WidgetActionRollV18Schema,
  WidgetActionRollV8Schema,
  WidgetActionRollV9Schema,
  WidgetBackgroundV6Schema as WidgetBackgroundSchema,
  WidgetBackgroundV6Schema,
  WidgetBarV1Schema as WidgetBarSchema,
  WidgetBarV1Schema,
  WidgetBaseV1Schema as WidgetBaseSchema,
  WidgetBaseV1Schema,
  WidgetBigNumberV46Schema as WidgetBigNumberSchema,
  WidgetBigNumberV19Schema,
  WidgetBigNumberV1Schema,
  WidgetBigNumberV46Schema,
  WidgetBulletListV1Schema as WidgetBulletListSchema,
  WidgetBulletListV1Schema,
  WidgetEmptyV1Schema as WidgetEmptySchema,
  WidgetEmptyV1Schema,
  WidgetEntityGridV14Schema as WidgetEntityGridSchema,
  WidgetEntityGridV10Schema,
  WidgetEntityGridV14Schema,
  WidgetEntityGridV16Schema,
  WidgetEntityGridV17Schema,
  WidgetEntityGridV18Schema,
  WidgetEntityImageV6Schema as WidgetEntityImageSchema,
  WidgetEntityImageV5Schema,
  WidgetInlineListV1Schema as WidgetInlineListSchema,
  WidgetInlineListV1Schema,
  WidgetLaneV17Schema,
  WidgetPipsV18Schema as WidgetPipsSchema,
  WidgetPipsV15Schema,
  WidgetPipsV16Schema,
  WidgetPipsV17Schema,
  WidgetPipsV18Schema,
  WidgetPipsV1Schema,
  WidgetPlainTextV1Schema as WidgetPlainTextSchema,
  WidgetPlainTextV1Schema,
  WidgetV46Schema as WidgetSchema,
  WidgetSlotV18Schema as WidgetSlotSchema,
  WidgetSlotV18Schema,
  WidgetToggleV1Schema as WidgetToggleSchema,
  WidgetToggleV1Schema,
  WidgetUidSchema,
  WidgetV10Schema,
  WidgetV11Schema,
  WidgetV12Schema,
  WidgetV13Schema,
  WidgetV14Schema,
  WidgetV15Schema,
  WidgetV16Schema,
  WidgetV17Schema,
  WidgetV18Schema,
  WidgetV19Schema,
  WidgetV1Schema,
  WidgetV46Schema,
  WidgetV5Schema,
  WidgetV7Schema,
  WidgetV8Schema,
  WidgetV9Schema,
  WidgetWheelV7Schema as WidgetWheelSchema,
  WithArchiveV2Schema as WithArchiveSchema,
  WithArchiveV1Schema,
  WithArchiveV2Schema,
  WithAreaV1Schema as WithAreaSchema,
  WithAreaV1Schema,
  WithArtistCreditV1Schema as WithArtistCreditSchema,
  WithArtistCreditV1Schema,
  WithAssetsV1Schema as WithAssetsSchema,
  WithAssetsV1Schema,
  WithAudioUrlsV2Schema as WithAudioUrlsSchema,
  WithAudioUrlsV1Schema,
  WithAudioUrlsV2Schema,
  WithCreditV1Schema as WithCreditSchema,
  WithCreditV1Schema,
  WithDataV1Schema as WithDataSchema,
  WithDataV1Schema,
  WithIconV1Schema,
  WithImagesUrlsV2Schema as WithImagesUrlsSchema,
  WithImagesUrlsV1Schema,
  WithImagesUrlsV2Schema,
  WithImagesUrlsV3Schema,
  WithLocalizedNameV2Schema as WithLocalizedNameSchema,
  WithLocalizedNameV2Schema,
  WithNameV1Schema as WithNameSchema,
  WithNameV1Schema,
  WithPagesV2Schema as WithPagesSchema,
  WithPagesV1Schema,
  WithPagesV2Schema,
  WithPositionV1Schema as WithPositionSchema,
  WithPositionV1Schema,
  WithScenesV2Schema as WithScenesSchema,
  WithScenesV1Schema,
  WithScenesV2Schema,
  WithStyleV6Schema as WithStyleSchema,
  WithStyleV1Schema,
  WithStyleV2Schema,
  WithStyleV3Schema,
  WithStyleV4Schema,
  WithStyleV5Schema,
  WithStyleV6Schema,
  WithVideoUrlsV2Schema as WithVideoUrlsSchema,
  WithVideoUrlsV1Schema,
  WithVideoUrlsV2Schema,
  WithWidgetActionsV8Schema as WithWidgetActionsSchema,
  WithWidgetActionsV8Schema,
  migrate
};
//# sourceMappingURL=index.js.map