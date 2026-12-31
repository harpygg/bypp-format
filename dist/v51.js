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

// src/migrations/v49-to-v48.ts
var NO_ROW = VariableChoiceUidSchema.parse("no-row");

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

// src/v51.ts
var BYPP_FORMAT_VERSION2 = 51;
export {
  ActionEntityListLineV51Schema as ActionEntityListLineSchema,
  ActionListLineV42Schema as ActionListLineSchema,
  ActionOutcomeV51Schema as ActionOutcomeSchema,
  ActionPromptOptionV44Schema as ActionPromptOptionSchema,
  ActionPromptV44Schema as ActionPromptSchema,
  ActionRequirementV45Schema as ActionRequirementSchema,
  ActionRollV26Schema as ActionRollSchema,
  ActionSectionsV51Schema as ActionSectionsSchema,
  ActionTableV48Schema as ActionTableSchema,
  ActionZoneV51Schema as ActionZoneSchema,
  ArtistCreditV1Schema as ArtistCreditSchema,
  ArtistV33Schema as ArtistSchema,
  AspectEntityV19Schema as AspectEntitySchema,
  AssetV4Schema as AssetSchema,
  AttributesSetLaneV40Schema as AttributesSetLaneSchema,
  AttributesSetV40Schema as AttributesSetSchema,
  BYPP_FORMAT_VERSION2 as BYPP_FORMAT_VERSION,
  BeyondPaperV51Schema as BeyondPaperSchema,
  BundleCreditV29Schema as BundleCreditSchema,
  BundleImageV15Schema as BundleImageSchema,
  ByppFileUrlV1Schema as ByppFileUrlSchema,
  CategoryByDatasetV16Schema as CategoryByDatasetSchema,
  CharacterEntityV19Schema as CharacterEntitySchema,
  ChoiceOptionV27Schema as ChoiceOptionSchema,
  ChoiceVariableV22Schema as ChoiceVariableSchema,
  ChunkDataTableV49Schema as ChunkDataTableSchema,
  ChunkMarkdownV12Schema as ChunkMarkdownSchema,
  ChunkV49Schema as ChunkSchema,
  CreditV1Schema as CreditSchema,
  CurrencyV47Schema as CurrencySchema,
  DataTableComparatorV49Schema as DataTableComparatorSchema,
  DataTableConditionV49Schema as DataTableConditionSchema,
  DataTableNumberConditionV49Schema as DataTableNumberConditionSchema,
  DataTableV4Schema as DataTableSchema,
  DatasetCategoryV7Schema as DatasetCategorySchema,
  DatasetConditionV6Schema as DatasetConditionSchema,
  DatasetV9Schema as DatasetSchema,
  DialectV3Schema as DialectSchema,
  EntityActionV8Schema as EntityActionSchema,
  EntityModeV35Schema as EntityModeSchema,
  EntityV19Schema as EntitySchema,
  EntityShortcutRowV31Schema as EntityShortcutRowSchema,
  EntityShortcutV31Schema as EntityShortcutSchema,
  EntitySpawnRefVariableV22Schema as EntitySpawnRefVariableSchema,
  EntitySpawnV3Schema as EntitySpawnSchema,
  EntitySubtypeV43Schema as EntitySubtypeSchema,
  EntityTypeV14Schema as EntityTypeSchema,
  ItemEntityV19Schema as ItemEntitySchema,
  ItemKindV47Schema as ItemKindSchema,
  ListOptionV35Schema as ListOptionSchema,
  ModeListUpdateV35Schema as ModeListUpdateSchema,
  NumberVariableV22Schema as NumberVariableSchema,
  PageV1Schema as PageSchema,
  PipsLayoutV15Schema as PipsLayoutSchema,
  RandomTableRowV48Schema as RandomTableRowSchema,
  RandomTableV48Schema as RandomTableSchema,
  RequirementV1Schema as RequirementSchema,
  RequirementSourceV1Schema as RequirementSourceSchema,
  RollVariableV23Schema as RollVariableSchema,
  SceneBackgroundV5Schema as SceneBackgroundSchema,
  SceneMapV5Schema as SceneMapSchema,
  SceneV2Schema as SceneSchema,
  SheetV9Schema as SheetSchema,
  ShortcutActionFromV31Schema as ShortcutActionFromSchema,
  SidesV6Schema as SidesSchema,
  SpawnOwnerV2Schema as SpawnOwnerSchema,
  SpawnRefGameDisplayV14Schema as SpawnRefGameDisplaySchema,
  StackOrderEntryV31Schema as StackOrderEntrySchema,
  StyleV6Schema as StyleSchema,
  SystemVariableUidV47Schema as SystemVariableUidSchema,
  TagCategoryV2Schema as TagCategorySchema,
  TagV3Schema as TagSchema,
  ThemeV25Schema as ThemeSchema,
  ThemeStyleV25Schema as ThemeStyleSchema,
  ThemeTagStyleV25Schema as ThemeTagStyleSchema,
  VariableV23Schema as VariableSchema,
  VariableUpdateV26Schema as VariableUpdateSchema,
  VehicleEntityV19Schema as VehicleEntitySchema,
  WidgetBigNumberV46Schema as WidgetBigNumberSchema,
  WidgetPipsV18Schema as WidgetPipsSchema,
  WidgetV46Schema as WidgetSchema,
  WidgetSlotV18Schema as WidgetSlotSchema,
  WithArtistCreditV1Schema as WithArtistCreditSchema,
  WithIconV1Schema as WithIconSchema
};
//# sourceMappingURL=v51.js.map