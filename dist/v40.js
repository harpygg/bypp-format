// src/schemas/bypp.v42.schema.ts
import { z as z132 } from "zod/v3";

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

// src/models/chunk.v12.schema.ts
import { z as z46 } from "zod/v3";

// src/models/chunk.v2.schema.ts
import { z as z44 } from "zod/v3";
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
import { z as z45 } from "zod/v3";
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
import { z as z56 } from "zod/v3";

// src/models/data-table.v3.schema.ts
import { z as z47 } from "zod/v3";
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
import { z as z55 } from "zod/v3";

// src/models/variable.v8.schema.ts
import { z as z52 } from "zod/v3";

// src/mixins/with-icon.v1.schema.ts
import { z as z48 } from "zod/v3";
var WithIconV1Schema = z48.object({
  icon: z48.string().optional()
});

// src/models/variable.v5.schema.ts
import { z as z49 } from "zod/v3";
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
import { z as z50 } from "zod/v3";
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
import { z as z51 } from "zod/v3";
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
import { z as z53 } from "zod/v3";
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
import { z as z54 } from "zod/v3";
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

// src/models/attributes-set.v40.schema.ts
import { z as z62 } from "zod/v3";

// src/models/dataset.v2.schema.ts
import { z as z57 } from "zod/v3";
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

// src/models/dataset.v6.schema.ts
import { z as z61 } from "zod/v3";

// src/models/dataset.v5.schema.ts
import { z as z60 } from "zod/v3";

// src/models/dataset.v4.schema.ts
import { z as z59 } from "zod/v3";

// src/models/dataset.v3.schema.ts
import { z as z58 } from "zod/v3";
var DatasetV3Schema = DatasetV2Schema.extend({
  targetsSubtypes: z58.array(EntitySubtypeUidSchema).default([])
});

// src/models/dataset.v4.schema.ts
var DatasetV4Schema = DatasetV3Schema.merge(WithIconV1Schema).extend({
  adminOnly: z59.boolean().optional()
});

// src/models/dataset.v5.schema.ts
var DatasetV5Schema = DatasetV4Schema.extend({
  laneWidgetUids: z60.array(WidgetUidSchema).optional()
});

// src/models/dataset.v6.schema.ts
var DatasetConditionV6Schema = z61.object({
  variableUid: VariableUidSchema,
  values: z61.array(
    z61.union([VariableChoiceUidSchema, DataTableRowUidSchema, EntityUidSchema])
  )
});
var DatasetV6Schema = DatasetV5Schema.extend({
  onlyIf: z61.array(DatasetConditionV6Schema).optional()
});

// src/models/attributes-set.v40.schema.ts
var AttributesSetLaneV40Schema = z62.object({
  uid: AttributesSetLaneUidSchema,
  weight: z62.number()
});
var AttributesSetV40Schema = z62.object({
  uid: AttributesSetUidSchema,
  name: z62.string(),
  targets: z62.array(DatasetTargetV2Schema).default([]),
  targetsSubtypes: z62.array(EntitySubtypeUidSchema).default([]),
  targetTagsGroup: z62.enum(["every", "some"]).optional(),
  onlyIf: z62.array(DatasetConditionV6Schema).optional(),
  lanes: z62.array(AttributesSetLaneV40Schema).default([]),
  widgetUids: z62.array(WidgetUidSchema).default([])
});

// src/models/dataset.v7.schema.ts
import { z as z63 } from "zod/v3";
var DatasetCategoryV7Schema = z63.object({
  uid: DatasetCategoryUidSchema,
  name: z63.string(),
  icon: z63.string()
});
var DatasetV7Schema = DatasetV6Schema.extend({
  categories: z63.array(DatasetCategoryV7Schema).optional()
});

// src/models/dataset.v8.schema.ts
var DatasetV8Schema = DatasetV7Schema.omit({ laneWidgetUids: true });

// src/models/dialect.v3.schema.ts
import { z as z64 } from "zod/v3";
var DialectV3Schema = z64.object({
  uid: DialectUidSchema,
  name: z64.string(),
  fontFamily: z64.string().optional(),
  order: z64.number().optional(),
  spokenByEntitiesUids: z64.array(EntityUidSchema).default([])
});

// src/models/entity.v13.schema.ts
import { z as z90 } from "zod/v3";

// src/models/entity-action.v4.schema.ts
import { z as z76 } from "zod/v3";

// src/models/entity-action.v3.schema.ts
import { z as z66 } from "zod/v3";

// src/models/entity-action.v2.schema.ts
import { z as z65 } from "zod/v3";
var EntityActionV2Schema = z65.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: z65.number().nullable().optional(),
  type: z65.literal("roll"),
  diceFormula: z65.string().optional()
}).merge(ActionSectionsV26Schema);

// src/models/entity-action.v3.schema.ts
var EntityActionV3Schema = EntityActionV2Schema.extend({
  type: z66.literal("roll").optional()
});

// src/models/variable.v18.schema.ts
import { z as z75 } from "zod/v3";

// src/models/entity-mode.v35.schema.ts
import { z as z68 } from "zod/v3";

// src/models/entity-mode.v31.schema.ts
import { z as z67 } from "zod/v3";
var EntityModeV31Schema = z67.object({
  uid: EntityModeUidSchema,
  label: TranslatableTextV2Schema,
  icon: z67.string().optional(),
  arrival: z67.enum(["off", "on"]),
  locked: z67.literal(true).optional(),
  gameDisplay: z67.object({ color: z67.string() }).optional(),
  updates: z67.array(VariableUpdateV26Schema).default([])
});
var StackOrderEntryV31Schema = z67.object({
  spawnUid: EntitySpawnUidSchema,
  modeUid: EntityModeUidSchema
});

// src/models/entity-mode.v35.schema.ts
var ListOptionV35Schema = z68.union([
  VariableChoiceUidSchema,
  DataTableRowUidSchema
]);
var ModeListUpdateV35Schema = z68.discriminatedUnion("kind", [
  z68.object({
    kind: z68.literal("add"),
    variableUid: VariableUidSchema,
    options: z68.array(ListOptionV35Schema)
  }),
  z68.object({
    kind: z68.literal("remove"),
    variableUid: VariableUidSchema,
    options: z68.array(ListOptionV35Schema)
  }),
  z68.object({
    kind: z68.literal("choose"),
    key: z68.string(),
    variableUid: VariableUidSchema,
    count: z68.number().int().positive(),
    options: z68.array(ListOptionV35Schema)
  })
]);
var EntityModeV35Schema = EntityModeV31Schema.extend({
  lists: z68.array(ModeListUpdateV35Schema).optional()
});

// src/models/variable.v16.schema.ts
import { z as z73 } from "zod/v3";

// src/models/variable.v14.schema.ts
import { z as z71 } from "zod/v3";

// src/models/variable.v12.schema.ts
import { z as z69 } from "zod/v3";
var EntitySpawnRefVariableV12Schema = EntityRefVariableV9Schema.merge(
  VariableLabelV27Schema
).extend({
  type: z69.literal("entitySpawnRef")
});
var VariableV12Schema = z69.discriminatedUnion("type", [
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
import { z as z70 } from "zod/v3";
var NumberVariableV13Schema = NumberVariableV11Schema.extend({
  maxVariable: VariableUidSchema.nullable().optional()
});
var VariableV13Schema = z70.discriminatedUnion("type", [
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
var GameDisplayShapeV14Schema = z71.object({
  kind: z71.string(),
  visibility: z71.string()
});
var GameDisplayPortraitV14Schema = z71.object({
  kind: z71.string(),
  place: z71.string()
});
var NumberGameDisplayV14Schema = z71.object({
  color: z71.string(),
  icon: z71.string().optional(),
  audience: z71.string().optional(),
  pipsIcon: z71.string().optional(),
  strip: GameDisplayShapeV14Schema.optional(),
  token: GameDisplayShapeV14Schema.optional(),
  portrait: GameDisplayPortraitV14Schema.optional()
});
var FormulaGameDisplayV14Schema = NumberGameDisplayV14Schema.extend({
  max: z71.number().optional(),
  maxVariable: VariableUidSchema.optional()
});
var SpawnRefGameDisplayV14Schema = z71.object({
  places: z71.object({
    strip: z71.string().optional(),
    token: z71.string().optional(),
    portrait: z71.boolean().optional()
  }).optional(),
  audience: z71.string().optional()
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
var VariableV14Schema = z71.discriminatedUnion("type", [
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
import { z as z72 } from "zod/v3";
var NumberVariableV15Schema = NumberVariableV14Schema.extend({
  refresh: z72.string().optional()
});
var VariableV15Schema = z72.discriminatedUnion("type", [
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
var CategoryByDatasetV16Schema = z73.record(
  z73.string(),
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
var VariableV16Schema = z73.discriminatedUnion("type", [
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
import { z as z74 } from "zod/v3";
var NumberVariableV17Schema = NumberVariableV16Schema.omit({
  gameDisplay: true
});
var FormulaVariableV17Schema = FormulaVariableV16Schema.omit({
  gameDisplay: true
});
var VariableV17Schema = z74.discriminatedUnion("type", [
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
var ActionListLineV42Schema = z75.object({
  kind: z75.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  options: z75.array(ListOptionV35Schema)
});
var ActionEntityListLineV42Schema = z75.object({
  kind: z75.enum(["add", "remove"]),
  variableUid: VariableUidSchema,
  entityUids: z75.array(EntityUidSchema)
});
var ActionSectionsV42Schema = ActionSectionsV26Schema.extend({
  lists: z75.array(ActionListLineV42Schema).optional(),
  entityLists: z75.array(ActionEntityListLineV42Schema).optional()
});
var RollVariableV18Schema = RollVariableV16Schema.extend({
  lists: z75.array(ActionListLineV42Schema).optional(),
  entityLists: z75.array(ActionEntityListLineV42Schema).optional()
});
var VariableV18Schema = z75.discriminatedUnion("type", [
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

// src/models/entity-action.v4.schema.ts
var EntityActionV4Schema = EntityActionV3Schema.extend({
  lists: z76.array(ActionListLineV42Schema).optional(),
  entityLists: z76.array(ActionEntityListLineV42Schema).optional()
});

// src/models/entity.v11.schema.ts
import { z as z88 } from "zod/v3";

// src/mixins/with-scenes.v2.schema.ts
import { z as z77 } from "zod/v3";
var WithScenesV2Schema = z77.object({
  scenesUids: z77.array(SceneUidSchema).default([])
});

// src/models/entity.v10.schema.ts
import { z as z87 } from "zod/v3";

// src/models/entity.v9.schema.ts
import { z as z86 } from "zod/v3";

// src/models/entity.v8.schema.ts
import { z as z85 } from "zod/v3";

// src/models/entity-shortcut.v31.schema.ts
import { z as z78 } from "zod/v3";
var ShortcutActionFromV31Schema = z78.discriminatedUnion("kind", [
  z78.object({ kind: z78.literal("subject") }),
  z78.object({ kind: z78.literal("linked"), entityUid: EntityUidSchema }),
  z78.object({ kind: z78.literal("held"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutV31Schema = z78.discriminatedUnion("kind", [
  z78.object({
    kind: z78.literal("action"),
    actionKey: z78.string(),
    from: ShortcutActionFromV31Schema
  }),
  z78.object({ kind: z78.literal("item"), spawnUid: EntitySpawnUidSchema })
]);
var EntityShortcutRowV31Schema = z78.object({
  slots: z78.array(EntityShortcutV31Schema.nullable())
});

// src/models/entity.v7.schema.ts
import { z as z84 } from "zod/v3";

// src/models/entity.v6.schema.ts
import { z as z83 } from "zod/v3";

// src/models/entity.v4.schema.ts
import { z as z82 } from "zod/v3";

// src/models/entity.v3.schema.ts
import { z as z81 } from "zod/v3";

// src/mixins/with-archive.v2.schema.ts
import { z as z79 } from "zod/v3";
var WithArchiveV2Schema = z79.object({
  isArchived: z79.boolean().default(false)
});

// src/mixins/with-pages.v2.schema.ts
import { z as z80 } from "zod/v3";
var WithPagesV2Schema = z80.object({
  pagesOrder: z80.array(PageUidSchema).default([])
});

// src/models/entity.v3.schema.ts
var EntityBaseV3Schema = z81.object({
  uid: EntityUidSchema,
  displayName: z81.string().optional(),
  description: z81.string().optional(),
  tagsUid: z81.array(TagUidSchema).default([]),
  sheetOverrides: z81.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV3Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV3Schema = EntityBaseV3Schema.extend({
  type: z81.literal("character")
});
var CreatureEntityV3Schema = EntityBaseV3Schema.extend({
  type: z81.literal("creature")
});
var GroupEntityV3Schema = EntityBaseV3Schema.extend({
  type: z81.literal("group"),
  ranks: z81.array(GroupRankV1Schema).default([]),
  charactersUids: z81.array(EntityUidSchema).default([])
});
var PlaceEntityV3Schema = EntityBaseV3Schema.merge(
  WithScenesV2Schema
).extend({ type: z81.literal("place") });
var ItemEntityV3Schema = EntityBaseV3Schema.extend({
  type: z81.literal("item")
});
var NoteEntityV3Schema = EntityBaseV3Schema.extend({
  type: z81.literal("note")
});
var AbilityEntityV3Schema = EntityBaseV3Schema.extend({
  type: z81.literal("ability")
});
var StoryEntityV3Schema = EntityBaseV3Schema.extend({
  type: z81.literal("story")
});
var EventEntityV3Schema = EntityBaseV3Schema.extend({
  type: z81.literal("event")
});
var EntityV3Schema = z81.discriminatedUnion("type", [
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
  type: z82.literal("character")
});
var CreatureEntityV4Schema = EntityBaseV4Schema.extend({
  type: z82.literal("creature")
});
var GroupEntityV4Schema = EntityBaseV4Schema.extend({
  type: z82.literal("group"),
  ranks: z82.array(GroupRankV1Schema).default([]),
  charactersUids: z82.array(EntityUidSchema).default([])
});
var PlaceEntityV4Schema = EntityBaseV4Schema.merge(
  WithScenesV2Schema
).extend({ type: z82.literal("place") });
var ItemEntityV4Schema = EntityBaseV4Schema.extend({
  type: z82.literal("item")
});
var NoteEntityV4Schema = EntityBaseV4Schema.extend({
  type: z82.literal("note")
});
var AbilityEntityV4Schema = EntityBaseV4Schema.extend({
  type: z82.literal("ability")
});
var StoryEntityV4Schema = EntityBaseV4Schema.extend({
  type: z82.literal("story")
});
var EventEntityV4Schema = EntityBaseV4Schema.extend({
  type: z82.literal("event")
});
var EntityV4Schema = z82.discriminatedUnion("type", [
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
  actions: z83.array(EntityActionV2Schema).default([])
});
var CharacterEntityV6Schema = EntityBaseV6Schema.extend({
  type: z83.literal("character")
});
var CreatureEntityV6Schema = EntityBaseV6Schema.extend({
  type: z83.literal("creature")
});
var GroupEntityV6Schema = EntityBaseV6Schema.extend({
  type: z83.literal("group"),
  ranks: z83.array(GroupRankV1Schema).default([]),
  charactersUids: z83.array(EntityUidSchema).default([])
});
var PlaceEntityV6Schema = EntityBaseV6Schema.merge(
  WithScenesV2Schema
).extend({ type: z83.literal("place") });
var ItemEntityV6Schema = EntityBaseV6Schema.extend({
  type: z83.literal("item")
});
var NoteEntityV6Schema = EntityBaseV6Schema.extend({
  type: z83.literal("note")
});
var AbilityEntityV6Schema = EntityBaseV6Schema.extend({
  type: z83.literal("ability")
});
var StoryEntityV6Schema = EntityBaseV6Schema.extend({
  type: z83.literal("story")
});
var EventEntityV6Schema = EntityBaseV6Schema.extend({
  type: z83.literal("event")
});
var EntityV6Schema = z83.discriminatedUnion("type", [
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
  type: z84.literal("character")
});
var CreatureEntityV7Schema = EntityBaseV7Schema.extend({
  type: z84.literal("creature")
});
var GroupEntityV7Schema = EntityBaseV7Schema.extend({
  type: z84.literal("group"),
  ranks: z84.array(GroupRankV1Schema).default([]),
  charactersUids: z84.array(EntityUidSchema).default([])
});
var PlaceEntityV7Schema = EntityBaseV7Schema.merge(
  WithScenesV2Schema
).extend({ type: z84.literal("place") });
var ItemEntityV7Schema = EntityBaseV7Schema.extend({
  type: z84.literal("item")
});
var NoteEntityV7Schema = EntityBaseV7Schema.extend({
  type: z84.literal("note")
});
var AbilityEntityV7Schema = EntityBaseV7Schema.extend({
  type: z84.literal("ability")
});
var StoryEntityV7Schema = EntityBaseV7Schema.extend({
  type: z84.literal("story")
});
var EventEntityV7Schema = EntityBaseV7Schema.extend({
  type: z84.literal("event")
});
var EntityV7Schema = z84.discriminatedUnion("type", [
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
var ItemKindV31Schema = z85.discriminatedUnion("kind", [
  z85.object({
    kind: z85.literal("container"),
    slots: z85.number().int().positive()
  }),
  z85.object({ kind: z85.literal("countable") })
]);
var EntityBaseV8Schema = EntityBaseV7Schema.extend({
  actions: z85.array(EntityActionV3Schema).default([]),
  modes: z85.array(EntityModeV31Schema).default([]),
  stackOrder: z85.array(StackOrderEntryV31Schema).optional(),
  item: ItemKindV31Schema.optional(),
  synonyms: z85.array(z85.string()).optional(),
  shortcutRows: z85.array(EntityShortcutRowV31Schema).optional()
});
var CharacterEntityV8Schema = EntityBaseV8Schema.extend({
  type: z85.literal("character")
});
var CreatureEntityV8Schema = EntityBaseV8Schema.extend({
  type: z85.literal("creature")
});
var GroupEntityV8Schema = EntityBaseV8Schema.extend({
  type: z85.literal("group"),
  ranks: z85.array(GroupRankV1Schema).default([]),
  charactersUids: z85.array(EntityUidSchema).default([])
});
var PlaceEntityV8Schema = EntityBaseV8Schema.merge(
  WithScenesV2Schema
).extend({ type: z85.literal("place") });
var ItemEntityV8Schema = EntityBaseV8Schema.extend({
  type: z85.literal("item")
});
var NoteEntityV8Schema = EntityBaseV8Schema.extend({
  type: z85.literal("note")
});
var AbilityEntityV8Schema = EntityBaseV8Schema.extend({
  type: z85.literal("ability")
});
var StoryEntityV8Schema = EntityBaseV8Schema.extend({
  type: z85.literal("story")
});
var EventEntityV8Schema = EntityBaseV8Schema.extend({
  type: z85.literal("event")
});
var EntityV8Schema = z85.discriminatedUnion("type", [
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
  type: z86.literal("character")
});
var CreatureEntityV9Schema = EntityBaseV9Schema.extend({
  type: z86.literal("creature")
});
var GroupEntityV9Schema = EntityBaseV9Schema.extend({
  type: z86.literal("group"),
  ranks: z86.array(GroupRankV1Schema).default([]),
  charactersUids: z86.array(EntityUidSchema).default([])
});
var PlaceEntityV9Schema = EntityBaseV9Schema.merge(
  WithScenesV2Schema
).extend({ type: z86.literal("place") });
var ItemEntityV9Schema = EntityBaseV9Schema.extend({
  type: z86.literal("item")
});
var NoteEntityV9Schema = EntityBaseV9Schema.extend({
  type: z86.literal("note")
});
var AbilityEntityV9Schema = EntityBaseV9Schema.extend({
  type: z86.literal("ability")
});
var StoryEntityV9Schema = EntityBaseV9Schema.extend({
  type: z86.literal("story")
});
var EventEntityV9Schema = EntityBaseV9Schema.extend({
  type: z86.literal("event")
});
var EntityV9Schema = z86.discriminatedUnion("type", [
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
  hue: z87.number().nullable().optional()
});
var CharacterEntityV10Schema = EntityBaseV10Schema.extend({
  type: z87.literal("character")
});
var CreatureEntityV10Schema = EntityBaseV10Schema.extend({
  type: z87.literal("creature")
});
var GroupEntityV10Schema = EntityBaseV10Schema.extend({
  type: z87.literal("group"),
  ranks: z87.array(GroupRankV1Schema).default([]),
  charactersUids: z87.array(EntityUidSchema).default([])
});
var PlaceEntityV10Schema = EntityBaseV10Schema.merge(
  WithScenesV2Schema
).extend({ type: z87.literal("place") });
var ItemEntityV10Schema = EntityBaseV10Schema.extend({
  type: z87.literal("item")
});
var NoteEntityV10Schema = EntityBaseV10Schema.extend({
  type: z87.literal("note")
});
var AbilityEntityV10Schema = EntityBaseV10Schema.extend({
  type: z87.literal("ability")
});
var StoryEntityV10Schema = EntityBaseV10Schema.extend({
  type: z87.literal("story")
});
var EventEntityV10Schema = EntityBaseV10Schema.extend({
  type: z87.literal("event")
});
var EntityV10Schema = z87.discriminatedUnion("type", [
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
  modes: z88.array(EntityModeV35Schema).default([])
});
var CharacterEntityV11Schema = EntityBaseV11Schema.extend({
  type: z88.literal("character")
});
var CreatureEntityV11Schema = EntityBaseV11Schema.extend({
  type: z88.literal("creature")
});
var GroupEntityV11Schema = EntityBaseV11Schema.extend({
  type: z88.literal("group"),
  ranks: z88.array(GroupRankV1Schema).default([]),
  charactersUids: z88.array(EntityUidSchema).default([])
});
var PlaceEntityV11Schema = EntityBaseV11Schema.merge(
  WithScenesV2Schema
).extend({ type: z88.literal("place") });
var ItemEntityV11Schema = EntityBaseV11Schema.extend({
  type: z88.literal("item")
});
var NoteEntityV11Schema = EntityBaseV11Schema.extend({
  type: z88.literal("note")
});
var AbilityEntityV11Schema = EntityBaseV11Schema.extend({
  type: z88.literal("ability")
});
var StoryEntityV11Schema = EntityBaseV11Schema.extend({
  type: z88.literal("story")
});
var EventEntityV11Schema = EntityBaseV11Schema.extend({
  type: z88.literal("event")
});
var EntityV11Schema = z88.discriminatedUnion("type", [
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
import { z as z89 } from "zod/v3";
var CharacterEntityV12Schema = CharacterEntityV11Schema.extend({
  activeModes: z89.array(EntityModeUidSchema).optional()
});
var EntityV12Schema = z89.discriminatedUnion("type", [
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
var actions = { actions: z90.array(EntityActionV4Schema).default([]) };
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
var EntityV13Schema = z90.discriminatedUnion("type", [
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

// src/models/entity-subtype.v30.schema.ts
import { z as z91 } from "zod/v3";
var EntitySubtypeV30Schema = z91.object({
  uid: EntitySubtypeUidSchema,
  name: TranslatableTextV2Schema,
  baseType: EntityTypeV1Schema,
  // A bare icon name, as `with-icon.v1` describes.
  icon: z91.string().optional(),
  help: TranslatableTextV2Schema.optional()
});

// src/models/entity-spawn.v3.schema.ts
import { z as z93 } from "zod/v3";

// src/models/entity-spawn.v2.schema.ts
import { z as z92 } from "zod/v3";
var SpawnOwnerV2Schema = z92.discriminatedUnion("kind", [
  z92.object({ kind: z92.literal("entity"), uid: EntityUidSchema }),
  z92.object({ kind: z92.literal("spawn"), uid: EntitySpawnUidSchema })
]);
var EntitySpawnV2Schema = z92.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  owner: SpawnOwnerV2Schema.optional(),
  label: z92.string().optional(),
  activeModes: z92.array(EntityModeUidSchema).optional(),
  stackOrder: z92.array(StackOrderEntryV31Schema).optional()
}).merge(WithDataV1Schema);

// src/models/entity-spawn.v3.schema.ts
var EntitySpawnV3Schema = EntitySpawnV2Schema.extend({
  choices: z93.record(z93.string(), z93.array(ListOptionV35Schema)).optional()
});

// src/models/random-table.v7.schema.ts
import { z as z94 } from "zod/v3";
var RandomTableRowV7Schema = z94.object({
  uid: RandomTableRowUidSchema,
  range: z94.number().default(1),
  content: z94.string(),
  randomTableRefs: z94.record(RandomTableUidSchema).optional()
});
var RandomTableV7Schema = z94.object({
  uid: RandomTableUidSchema,
  title: z94.string(),
  rows: z94.array(RandomTableRowV7Schema).default([]),
  diceFormula: z94.string().optional()
});

// src/models/requirement.v1.schema.ts
import { z as z95 } from "zod/v3";
var ByppFileUrlV1Schema = z95.string().url().refine(
  (url) => {
    try {
      return /\.bypp$/i.test(new URL(url).pathname);
    } catch {
      return false;
    }
  },
  { message: "must be the address of a .bypp file" }
);
var RequirementSourceV1Schema = z95.object({
  byppUrl: ByppFileUrlV1Schema,
  bundleName: z95.string().optional(),
  bundleVersion: z95.string().optional()
});
var RequirementV1Schema = z95.object({
  category: z95.string(),
  uid: z95.string(),
  name: z95.string().optional(),
  from: RequirementSourceV1Schema.optional()
});

// src/models/scene.v2.schema.ts
import { z as z96 } from "zod/v3";
var SceneV2Schema = z96.object({ uid: SceneUidSchema }).merge(WithNameV1Schema).extend({
  mapUid: SceneMapUidSchema.optional(),
  backgroundUid: SceneBackgroundUidSchema.optional(),
  lightPositionX: z96.number().optional(),
  lightPositionY: z96.number().optional(),
  lightPositionZ: z96.number().optional(),
  lightIntensity: z96.number().optional(),
  lightColor: z96.string().optional(),
  useCustomLightPosition: z96.boolean().optional(),
  indoorLight: z96.boolean().optional()
});

// src/models/scene-background.v5.schema.ts
import { z as z100 } from "zod/v3";

// src/models/scene-background.v4.schema.ts
import { z as z99 } from "zod/v3";

// src/models/scene-background.v3.schema.ts
import { z as z98 } from "zod/v3";

// src/models/scene-background.v2.schema.ts
import { z as z97 } from "zod/v3";
var SceneBackgroundBaseV2Schema = z97.object({ uid: SceneBackgroundUidSchema }).merge(WithNameV1Schema).extend({
  opacity: z97.number().optional()
});
var CustomImageSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV2Schema).extend({
  type: z97.literal("customImage")
});
var CustomVideoSceneBackgroundV2Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: z97.literal("customVideo")
});
var SceneBackgroundV2Schema = z97.discriminatedUnion("type", [
  CustomImageSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV2Schema
]);

// src/models/scene-background.v3.schema.ts
var CustomImageSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithImagesUrlsV3Schema).extend({
  type: z98.literal("customImage")
});
var CustomVideoSceneBackgroundV3Schema = SceneBackgroundBaseV2Schema.merge(WithVideoUrlsV2Schema).extend({
  type: z98.literal("customVideo")
});
var SceneBackgroundV3Schema = z98.discriminatedUnion("type", [
  CustomImageSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV3Schema
]);

// src/models/scene-background.v4.schema.ts
var CustomImageSceneBackgroundV4Schema = CustomImageSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var CustomVideoSceneBackgroundV4Schema = CustomVideoSceneBackgroundV3Schema.merge(WithCreditV1Schema);
var SceneBackgroundV4Schema = z99.discriminatedUnion("type", [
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
var SceneBackgroundV5Schema = z100.discriminatedUnion("type", [
  CustomImageSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV5Schema
]);

// src/models/scene-map.v5.schema.ts
import { z as z104 } from "zod/v3";

// src/models/scene-map.v4.schema.ts
import { z as z103 } from "zod/v3";

// src/models/scene-map.v3.schema.ts
import { z as z102 } from "zod/v3";

// src/models/scene-map.v2.schema.ts
import { z as z101 } from "zod/v3";
var SceneMapBaseV2Schema = z101.object({ uid: SceneMapUidSchema }).merge(WithNameV1Schema).extend({
  grid: GridDataV1Schema,
  sourceFormat: z101.string().optional()
});
var CustomImageSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV2Schema
).extend({
  type: z101.literal("customImage")
});
var CustomVideoSceneMapV2Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: z101.literal("customVideo")
});
var SceneMapV2Schema = z101.discriminatedUnion("type", [
  CustomImageSceneMapV2Schema,
  CustomVideoSceneMapV2Schema
]);

// src/models/scene-map.v3.schema.ts
var CustomImageSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithImagesUrlsV3Schema
).extend({
  type: z102.literal("customImage")
});
var CustomVideoSceneMapV3Schema = SceneMapBaseV2Schema.merge(
  WithVideoUrlsV2Schema
).extend({
  type: z102.literal("customVideo")
});
var SceneMapV3Schema = z102.discriminatedUnion("type", [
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
var SceneMapV4Schema = z103.discriminatedUnion("type", [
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
var SceneMapV5Schema = z104.discriminatedUnion("type", [
  CustomImageSceneMapV5Schema,
  CustomVideoSceneMapV5Schema
]);

// src/models/sheet.v8.schema.ts
import { z as z110 } from "zod/v3";

// src/models/sheet.v5.schema.ts
import { z as z109 } from "zod/v3";

// src/mixins/with-style.v3.schema.ts
import { z as z106 } from "zod/v3";

// src/mixins/with-style.v2.schema.ts
import { z as z105 } from "zod/v3";
var ObjectFitV6Schema = z105.enum([
  "cover",
  "contain",
  "fill",
  "none",
  "scale-down"
]);
var WidgetBackgroundV6Schema = z105.object({
  assetUid: AssetUidSchema,
  objectFit: ObjectFitV6Schema.optional()
});
var StyleV2Schema = z105.object({
  justifyContent: z105.string().optional(),
  alignItems: z105.string().optional(),
  flexDirection: z105.string().optional(),
  lineHeight: z105.number().optional(),
  fontFamilyId: z105.string().optional(),
  fontScale: z105.number().optional(),
  color: z105.string().optional(),
  paddingTop: z105.number().optional(),
  paddingRight: z105.number().optional(),
  paddingBottom: z105.number().optional(),
  paddingLeft: z105.number().optional(),
  // New in v2:
  borderWidth: z105.number().optional(),
  borderStyle: z105.string().optional(),
  borderColor: z105.string().optional(),
  borderRadius: z105.string().optional(),
  background: WidgetBackgroundV6Schema.optional()
}).nullable().optional();
var WithStyleV2Schema = z105.object({
  style: StyleV2Schema
});

// src/mixins/with-style.v3.schema.ts
var StyleV3Schema = StyleV2Schema.unwrap().unwrap().extend({
  rotation: z106.number().optional()
}).nullable().optional();
var WithStyleV3Schema = z106.object({
  style: StyleV3Schema
});

// src/models/sheet.v4.schema.ts
import { z as z108 } from "zod/v3";

// src/models/sheet.v3.schema.ts
import { z as z107 } from "zod/v3";
var SheetV3Schema = z107.object({ uid: SheetUidSchema }).merge(WithImagesUrlsV2Schema).extend({
  name: z107.string().optional(),
  widgetUids: z107.array(WidgetUidSchema).default([]),
  compatibleDatasetUid: DatasetUidSchema.optional()
});

// src/models/sheet.v4.schema.ts
var SheetV4Schema = SheetV3Schema.extend({
  styles: z108.record(z108.string(), StyleV2Schema).optional()
});

// src/models/sheet.v5.schema.ts
var SheetV5Schema = SheetV4Schema.extend({
  styles: z109.record(z109.string(), StyleV3Schema).optional()
});

// src/models/sheet.v6.schema.ts
var SheetV6Schema = SheetV5Schema.merge(WithImagesUrlsV3Schema);

// src/models/sheet.v7.schema.ts
var SheetV7Schema = SheetV6Schema.merge(WithCreditV1Schema);

// src/models/sheet.v8.schema.ts
var SheetV8Schema = SheetV7Schema.extend({
  height: z110.number().positive().optional()
});

// src/models/sheet.v9.schema.ts
var SheetV9Schema = SheetV8Schema.omit({ credit: true }).merge(
  WithArtistCreditV1Schema
);

// src/models/tag.v2.schema.ts
import { z as z111 } from "zod/v3";
var TagV2Schema = z111.object({ uid: TagUidSchema }).merge(WithNameV1Schema).extend({
  categoryUid: TagCategoryUidSchema.optional(),
  useAsFolder: z111.boolean().default(false)
});

// src/models/tag.v3.schema.ts
var TagV3Schema = TagV2Schema.merge(WithIconV1Schema);

// src/models/tag-category.v2.schema.ts
var TagCategoryV2Schema = TagCategoryV1Schema.merge(WithIconV1Schema);

// src/models/theme.v25.schema.ts
import { z as z115 } from "zod/v3";

// src/mixins/with-style.v6.schema.ts
import { z as z114 } from "zod/v3";

// src/mixins/with-style.v5.schema.ts
import { z as z113 } from "zod/v3";

// src/mixins/with-style.v4.schema.ts
import { z as z112 } from "zod/v3";
var StyleV4Schema = StyleV3Schema.unwrap().unwrap().extend({
  fontWeight: z112.string().optional(),
  fontStyle: z112.string().optional()
}).nullable().optional();
var WithStyleV4Schema = z112.object({
  style: StyleV4Schema
});

// src/mixins/with-style.v5.schema.ts
var StyleV5Schema = StyleV4Schema.unwrap().unwrap().extend({
  marginTop: z113.number().optional(),
  marginRight: z113.number().optional(),
  marginBottom: z113.number().optional(),
  marginLeft: z113.number().optional(),
  backgroundColor: z113.string().optional(),
  textDecoration: z113.string().optional(),
  backgroundRepeat: z113.boolean().optional()
}).nullable().optional();
var WithStyleV5Schema = z113.object({
  style: StyleV5Schema
});

// src/mixins/with-style.v6.schema.ts
var SideV6Schema = z114.number();
var SidesV6Schema = z114.union([
  SideV6Schema,
  z114.array(SideV6Schema).refine((sides) => sides.length === 2 || sides.length === 4, {
    message: "two values for vertical and horizontal, or four clockwise"
  })
]);
var StyleV6Schema = StyleV5Schema.unwrap().unwrap().extend({
  margin: SidesV6Schema.optional(),
  padding: SidesV6Schema.optional(),
  borderWidth: SidesV6Schema.optional()
}).nullable().optional();
var WithStyleV6Schema = z114.object({
  style: StyleV6Schema
});

// src/models/theme.v25.schema.ts
var ThemeStyleV25Schema = StyleV6Schema.unwrap().unwrap();
var ThemeTagStyleV25Schema = z115.object({
  tagUid: TagUidSchema,
  style: ThemeStyleV25Schema
});
var ThemeV25Schema = z115.object({
  slug: z115.string().optional(),
  elements: z115.record(z115.string(), ThemeStyleV25Schema).default({}),
  tagStyles: z115.array(ThemeTagStyleV25Schema).default([])
});

// src/models/widget.v19.schema.ts
import { z as z127 } from "zod/v3";

// src/models/widget.v18.schema.ts
import { z as z126 } from "zod/v3";

// src/models/widget.v17.schema.ts
import { z as z125 } from "zod/v3";

// src/models/widget.v16.schema.ts
import { z as z124 } from "zod/v3";

// src/models/widget.v15.schema.ts
import { z as z123 } from "zod/v3";

// src/models/widget.v6.schema.ts
import { z as z118 } from "zod/v3";

// src/models/widget.v5.schema.ts
import { z as z117 } from "zod/v3";

// src/models/entity-image-format.v5.schema.ts
import { z as z116 } from "zod/v3";
var ENTITY_IMAGE_RENDITIONS = [
  "original",
  "thumbnail",
  "square",
  "closeup"
];
var EntityImageFormatV5Schema = z116.enum(ENTITY_IMAGE_RENDITIONS);

// src/models/widget.v5.schema.ts
var EntityImageObjectFitV5Schema = z117.enum([
  "contain",
  "cover",
  "fill",
  "none",
  "scale-down"
]);
var WidgetEntityImageV5Schema = WidgetBaseV1Schema.extend({
  type: z117.literal("entityImage"),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional()
});
var WidgetV5Schema = z117.discriminatedUnion("type", [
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
var WidgetV6Schema = z118.discriminatedUnion("type", [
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
import { z as z119 } from "zod/v3";
var WidgetWheelV7Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).extend({
  type: z119.literal("wheel"),
  readingPosition: z119.string().optional(),
  labelOrientation: z119.string().optional(),
  radius: z119.number().optional()
});
var WidgetV7Schema = z119.discriminatedUnion("type", [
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
import { z as z120 } from "zod/v3";
var WithWidgetActionsV8Schema = z120.object({
  actionsVariablesUids: z120.array(VariableUidSchema).optional()
});
var WidgetActionRollV8Schema = WidgetBaseV1Schema.merge(
  WithStyleV3Schema
).merge(WithWidgetActionsV8Schema).extend({
  type: z120.literal("actionRoll")
});
var WidgetV8Schema = z120.discriminatedUnion("type", [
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
import { z as z121 } from "zod/v3";
var WidgetActionRollV9Schema = WidgetActionRollV8Schema.merge(WithCreditV1Schema);
var WidgetV9Schema = z121.discriminatedUnion("type", [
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
import { z as z122 } from "zod/v3";
var WidgetEntityGridV14Schema = WidgetBaseV1Schema.extend({
  type: z122.literal("entityGrid"),
  gapX: z122.number().optional(),
  gapY: z122.number().optional(),
  imageWidth: z122.number().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV14Schema = z122.discriminatedUnion("type", [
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
var PipsLayoutV15Schema = z123.enum(["wrap", "path"]);
var WidgetPipsV15Schema = WidgetPipsV6Schema.extend({
  layout: PipsLayoutV15Schema.optional(),
  curve: z123.number().optional(),
  startAngle: z123.number().optional(),
  closed: z123.boolean().optional()
}).merge(WithStyleV6Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV15Schema = z123.discriminatedUnion("type", [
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
var WidgetV16Schema = z124.discriminatedUnion("type", [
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
var WidgetLaneV17Schema = z125.object({
  index: z125.number().int().nonnegative(),
  weight: z125.number(),
  audience: z125.string().optional(),
  grow: z125.number().positive().optional()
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
var WidgetV17Schema = z125.discriminatedUnion("type", [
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
var WidgetSlotV18Schema = z126.object({
  kind: z126.string(),
  weight: z126.number(),
  laneUid: AttributesSetLaneUidSchema.optional(),
  place: z126.string().optional(),
  visibility: z126.string().optional(),
  audience: z126.string().optional()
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
var WidgetV18Schema = z126.discriminatedUnion("type", [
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
  icon: z127.string().optional()
});
var WidgetV19Schema = z127.discriminatedUnion("type", [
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
import { z as z131 } from "zod/v3";

// src/models/dialect.v2.schema.ts
import { z as z128 } from "zod/v3";
var DialectFontV2Schema = z128.object({
  fontFamily: z128.string(),
  fontUrl: z128.string().url()
});
var DialectV2Schema = z128.object({
  uid: DialectUidSchema,
  name: z128.string(),
  font: DialectFontV2Schema,
  order: z128.number().optional(),
  spokenByEntitiesUids: z128.array(EntityUidSchema).default([])
});

// src/models/entity.v2.schema.ts
import { z as z129 } from "zod/v3";
var EntityBaseV2Schema = z129.object({
  uid: EntityUidSchema,
  displayName: z129.string().optional(),
  description: z129.string().optional(),
  tagsUid: z129.array(TagUidSchema).default([]),
  sheetOverrides: z129.record(DatasetUidSchema, SheetUidSchema).optional()
}).merge(WithNameV1Schema).merge(WithImagesUrlsV2Schema).merge(WithArchiveV2Schema).merge(WithPagesV2Schema).merge(WithDataV1Schema).merge(WithAssetsV1Schema);
var CharacterEntityV2Schema = EntityBaseV2Schema.extend({
  type: z129.literal("character")
});
var CreatureEntityV2Schema = EntityBaseV2Schema.extend({
  type: z129.literal("creature")
});
var GroupEntityV2Schema = EntityBaseV2Schema.extend({
  type: z129.literal("group"),
  ranks: z129.array(GroupRankV1Schema).default([]),
  charactersUids: z129.array(EntityUidSchema).default([])
});
var PlaceEntityV2Schema = EntityBaseV2Schema.merge(
  WithScenesV2Schema
).extend({ type: z129.literal("place") });
var ItemEntityV2Schema = EntityBaseV2Schema.extend({
  type: z129.literal("item")
});
var NoteEntityV2Schema = EntityBaseV2Schema.extend({
  type: z129.literal("note")
});
var AbilityEntityV2Schema = EntityBaseV2Schema.extend({
  type: z129.literal("ability")
});
var StoryEntityV2Schema = EntityBaseV2Schema.extend({
  type: z129.literal("story")
});
var EventEntityV2Schema = EntityBaseV2Schema.extend({
  type: z129.literal("event")
});
var EntityV2Schema = z129.discriminatedUnion("type", [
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
import { z as z130 } from "zod/v3";
var RandomTableRowV2Schema = z130.object({
  uid: RandomTableRowUidSchema,
  range: z130.number().default(1),
  content: z130.string(),
  randomTableUid: RandomTableUidSchema.optional()
});
var RandomTableV2Schema = z130.object({
  uid: RandomTableUidSchema,
  title: z130.string(),
  rows: z130.array(RandomTableRowV2Schema).default([])
});

// src/schemas/bypp.v4.schema.ts
var ParentAttributionV4Schema = z131.object({
  bundleName: z131.string().min(1),
  authorName: z131.string().min(1),
  license: CcLicenseV3Schema,
  sourceUrl: z131.string().url().optional()
});
var BeyondPaperV4Schema = z131.object({
  // Format metadata
  version: z131.literal(4),
  format: z131.literal("bypp"),
  // Bundle metadata
  name: z131.string(),
  exportedAt: z131.string(),
  bundleVersion: z131.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z131.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z131.array(z131.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z131.array(DialectV2Schema).default([]),
  entities: z131.array(EntityV2Schema).default([]),
  pages: z131.array(PageV1Schema).default([]),
  chunks: z131.array(ChunkV2Schema).default([]),
  datasets: z131.array(DatasetV2Schema).default([]),
  variables: z131.array(VariableV2Schema).default([]),
  widgets: z131.array(WidgetV1Schema).default([]),
  sheets: z131.array(SheetV3Schema).default([]),
  dataTables: z131.array(DataTableV3Schema).default([]),
  randomTables: z131.array(RandomTableV2Schema).default([]),
  tags: z131.array(TagV2Schema).default([]),
  tagCategories: z131.array(TagCategoryV1Schema).default([]),
  scenes: z131.array(SceneV2Schema).default([]),
  sceneMaps: z131.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z131.array(SceneBackgroundV2Schema).default([]),
  assets: z131.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v42.schema.ts
var BeyondPaperV42Schema = z132.object({
  // Format metadata
  version: z132.literal(42),
  format: z132.literal("bypp"),
  // Bundle metadata
  name: z132.string(),
  exportedAt: z132.string(),
  bundleVersion: z132.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z132.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z132.array(z132.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z132.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z132.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z132.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z132.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z132.array(EntitySubtypeV30Schema).default([]),
  entities: z132.array(EntityV13Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z132.array(EntitySpawnV3Schema).default([]),
  pages: z132.array(PageV1Schema).default([]),
  chunks: z132.array(ChunkV12Schema).default([]),
  datasets: z132.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z132.array(AttributesSetV40Schema).default([]),
  variables: z132.array(VariableV18Schema).default([]),
  widgets: z132.array(WidgetV19Schema).default([]),
  sheets: z132.array(SheetV9Schema).default([]),
  dataTables: z132.array(DataTableV4Schema).default([]),
  randomTables: z132.array(RandomTableV7Schema).default([]),
  tags: z132.array(TagV3Schema).default([]),
  tagCategories: z132.array(TagCategoryV2Schema).default([]),
  scenes: z132.array(SceneV2Schema).default([]),
  sceneMaps: z132.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z132.array(SceneBackgroundV5Schema).default([]),
  assets: z132.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v1.schema.ts
import { z as z133 } from "zod/v3";
var BeyondPaperV1Schema = z133.object({
  // Format metadata
  version: z133.literal(1),
  format: z133.literal("bypp"),
  // Bundle metadata
  name: z133.string(),
  exportedAt: z133.string(),
  bundleVersion: z133.string(),
  // Content
  dialects: z133.array(DialectV1Schema),
  entities: z133.array(EntityV1Schema),
  pages: z133.array(PageV1Schema),
  chunks: z133.array(ChunkV1Schema),
  datasets: z133.array(DatasetV1Schema),
  variables: z133.array(VariableV1Schema),
  widgets: z133.array(WidgetV1Schema),
  randomTables: z133.array(RandomTableV1Schema),
  tags: z133.array(TagV1Schema),
  tagCategories: z133.array(TagCategoryV1Schema),
  scenes: z133.array(SceneV1Schema),
  sceneMaps: z133.array(SceneMapV1Schema),
  sceneBackgrounds: z133.array(SceneBackgroundV1Schema),
  assets: z133.array(AssetV1Schema)
});

// src/schemas/bypp.v2.schema.ts
import { z as z134 } from "zod/v3";
var BeyondPaperV2Schema = z134.object({
  // Format metadata
  version: z134.literal(2),
  format: z134.literal("bypp"),
  // Bundle metadata
  name: z134.string(),
  exportedAt: z134.string(),
  bundleVersion: z134.string(),
  // Content
  dialects: z134.array(DialectV1Schema),
  entities: z134.array(EntityV1Schema),
  pages: z134.array(PageV1Schema),
  chunks: z134.array(ChunkV1Schema),
  datasets: z134.array(DatasetV1Schema),
  variables: z134.array(VariableV2Schema),
  widgets: z134.array(WidgetV1Schema),
  sheets: z134.array(SheetV2Schema),
  dataTables: z134.array(DataTableV2Schema),
  randomTables: z134.array(RandomTableV1Schema),
  tags: z134.array(TagV1Schema),
  tagCategories: z134.array(TagCategoryV1Schema),
  scenes: z134.array(SceneV1Schema),
  sceneMaps: z134.array(SceneMapV1Schema),
  sceneBackgrounds: z134.array(SceneBackgroundV1Schema),
  assets: z134.array(AssetV1Schema)
});

// src/schemas/bypp.v5.schema.ts
import { z as z135 } from "zod/v3";
var BeyondPaperV5Schema = z135.object({
  // Format metadata
  version: z135.literal(5),
  format: z135.literal("bypp"),
  // Bundle metadata
  name: z135.string(),
  exportedAt: z135.string(),
  bundleVersion: z135.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z135.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z135.array(z135.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z135.array(DialectV2Schema).default([]),
  entities: z135.array(EntityV2Schema).default([]),
  pages: z135.array(PageV1Schema).default([]),
  chunks: z135.array(ChunkV2Schema).default([]),
  datasets: z135.array(DatasetV2Schema).default([]),
  variables: z135.array(VariableV5Schema).default([]),
  widgets: z135.array(WidgetV5Schema).default([]),
  sheets: z135.array(SheetV3Schema).default([]),
  dataTables: z135.array(DataTableV3Schema).default([]),
  randomTables: z135.array(RandomTableV2Schema).default([]),
  tags: z135.array(TagV2Schema).default([]),
  tagCategories: z135.array(TagCategoryV1Schema).default([]),
  scenes: z135.array(SceneV2Schema).default([]),
  sceneMaps: z135.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z135.array(SceneBackgroundV2Schema).default([]),
  assets: z135.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v6.schema.ts
import { z as z136 } from "zod/v3";
var BeyondPaperV6Schema = z136.object({
  // Format metadata
  version: z136.literal(6),
  format: z136.literal("bypp"),
  // Bundle metadata
  name: z136.string(),
  exportedAt: z136.string(),
  bundleVersion: z136.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z136.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z136.array(z136.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z136.array(DialectV2Schema).default([]),
  entities: z136.array(EntityV2Schema).default([]),
  pages: z136.array(PageV1Schema).default([]),
  chunks: z136.array(ChunkV2Schema).default([]),
  datasets: z136.array(DatasetV2Schema).default([]),
  variables: z136.array(VariableV6Schema).default([]),
  widgets: z136.array(WidgetV5Schema).default([]),
  sheets: z136.array(SheetV3Schema).default([]),
  dataTables: z136.array(DataTableV3Schema).default([]),
  randomTables: z136.array(RandomTableV2Schema).default([]),
  tags: z136.array(TagV2Schema).default([]),
  tagCategories: z136.array(TagCategoryV1Schema).default([]),
  scenes: z136.array(SceneV2Schema).default([]),
  sceneMaps: z136.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z136.array(SceneBackgroundV2Schema).default([]),
  assets: z136.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v7.schema.ts
import { z as z137 } from "zod/v3";
var BeyondPaperV7Schema = z137.object({
  // Format metadata
  version: z137.literal(7),
  format: z137.literal("bypp"),
  // Bundle metadata
  name: z137.string(),
  exportedAt: z137.string(),
  bundleVersion: z137.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z137.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z137.array(z137.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z137.array(DialectV2Schema).default([]),
  entities: z137.array(EntityV2Schema).default([]),
  pages: z137.array(PageV1Schema).default([]),
  chunks: z137.array(ChunkV2Schema).default([]),
  datasets: z137.array(DatasetV2Schema).default([]),
  variables: z137.array(VariableV6Schema).default([]),
  widgets: z137.array(WidgetV5Schema).default([]),
  sheets: z137.array(SheetV3Schema).default([]),
  dataTables: z137.array(DataTableV3Schema).default([]),
  randomTables: z137.array(RandomTableV7Schema).default([]),
  tags: z137.array(TagV2Schema).default([]),
  tagCategories: z137.array(TagCategoryV1Schema).default([]),
  scenes: z137.array(SceneV2Schema).default([]),
  sceneMaps: z137.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z137.array(SceneBackgroundV2Schema).default([]),
  assets: z137.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v8.schema.ts
import { z as z138 } from "zod/v3";
var BeyondPaperV8Schema = z138.object({
  // Format metadata
  version: z138.literal(8),
  format: z138.literal("bypp"),
  // Bundle metadata
  name: z138.string(),
  exportedAt: z138.string(),
  bundleVersion: z138.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z138.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z138.array(z138.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z138.array(DialectV2Schema).default([]),
  entities: z138.array(EntityV2Schema).default([]),
  pages: z138.array(PageV1Schema).default([]),
  chunks: z138.array(ChunkV2Schema).default([]),
  datasets: z138.array(DatasetV2Schema).default([]),
  variables: z138.array(VariableV6Schema).default([]),
  widgets: z138.array(WidgetV6Schema).default([]),
  sheets: z138.array(SheetV4Schema).default([]),
  dataTables: z138.array(DataTableV3Schema).default([]),
  randomTables: z138.array(RandomTableV7Schema).default([]),
  tags: z138.array(TagV2Schema).default([]),
  tagCategories: z138.array(TagCategoryV1Schema).default([]),
  scenes: z138.array(SceneV2Schema).default([]),
  sceneMaps: z138.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z138.array(SceneBackgroundV2Schema).default([]),
  assets: z138.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v9.schema.ts
import { z as z139 } from "zod/v3";
var BeyondPaperV9Schema = z139.object({
  // Format metadata
  version: z139.literal(9),
  format: z139.literal("bypp"),
  // Bundle metadata
  name: z139.string(),
  exportedAt: z139.string(),
  bundleVersion: z139.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z139.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z139.array(z139.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z139.array(DialectV2Schema).default([]),
  entities: z139.array(EntityV2Schema).default([]),
  pages: z139.array(PageV1Schema).default([]),
  chunks: z139.array(ChunkV2Schema).default([]),
  datasets: z139.array(DatasetV2Schema).default([]),
  variables: z139.array(VariableV7Schema).default([]),
  widgets: z139.array(WidgetV7Schema).default([]),
  sheets: z139.array(SheetV5Schema).default([]),
  dataTables: z139.array(DataTableV3Schema).default([]),
  randomTables: z139.array(RandomTableV7Schema).default([]),
  tags: z139.array(TagV2Schema).default([]),
  tagCategories: z139.array(TagCategoryV1Schema).default([]),
  scenes: z139.array(SceneV2Schema).default([]),
  sceneMaps: z139.array(SceneMapV2Schema).default([]),
  sceneBackgrounds: z139.array(SceneBackgroundV2Schema).default([]),
  assets: z139.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v10.schema.ts
import { z as z140 } from "zod/v3";
var BeyondPaperV10Schema = z140.object({
  // Format metadata
  version: z140.literal(10),
  format: z140.literal("bypp"),
  // Bundle metadata
  name: z140.string(),
  exportedAt: z140.string(),
  bundleVersion: z140.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z140.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z140.array(z140.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z140.array(DialectV2Schema).default([]),
  entities: z140.array(EntityV3Schema).default([]),
  pages: z140.array(PageV1Schema).default([]),
  chunks: z140.array(ChunkV2Schema).default([]),
  datasets: z140.array(DatasetV2Schema).default([]),
  variables: z140.array(VariableV7Schema).default([]),
  widgets: z140.array(WidgetV7Schema).default([]),
  sheets: z140.array(SheetV6Schema).default([]),
  dataTables: z140.array(DataTableV3Schema).default([]),
  randomTables: z140.array(RandomTableV7Schema).default([]),
  tags: z140.array(TagV2Schema).default([]),
  tagCategories: z140.array(TagCategoryV1Schema).default([]),
  scenes: z140.array(SceneV2Schema).default([]),
  sceneMaps: z140.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z140.array(SceneBackgroundV3Schema).default([]),
  assets: z140.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v11.schema.ts
import { z as z141 } from "zod/v3";
var BeyondPaperV11Schema = z141.object({
  // Format metadata
  version: z141.literal(11),
  format: z141.literal("bypp"),
  // Bundle metadata
  name: z141.string(),
  exportedAt: z141.string(),
  bundleVersion: z141.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z141.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z141.array(z141.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z141.array(DialectV2Schema).default([]),
  entities: z141.array(EntityV3Schema).default([]),
  pages: z141.array(PageV1Schema).default([]),
  chunks: z141.array(ChunkV11Schema).default([]),
  datasets: z141.array(DatasetV2Schema).default([]),
  variables: z141.array(VariableV7Schema).default([]),
  widgets: z141.array(WidgetV7Schema).default([]),
  sheets: z141.array(SheetV6Schema).default([]),
  dataTables: z141.array(DataTableV3Schema).default([]),
  randomTables: z141.array(RandomTableV7Schema).default([]),
  tags: z141.array(TagV2Schema).default([]),
  tagCategories: z141.array(TagCategoryV1Schema).default([]),
  scenes: z141.array(SceneV2Schema).default([]),
  sceneMaps: z141.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z141.array(SceneBackgroundV3Schema).default([]),
  assets: z141.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v12.schema.ts
import { z as z142 } from "zod/v3";
var BeyondPaperV12Schema = z142.object({
  // Format metadata
  version: z142.literal(12),
  format: z142.literal("bypp"),
  // Bundle metadata
  name: z142.string(),
  exportedAt: z142.string(),
  bundleVersion: z142.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z142.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z142.array(z142.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z142.array(DialectV2Schema).default([]),
  entities: z142.array(EntityV3Schema).default([]),
  pages: z142.array(PageV1Schema).default([]),
  chunks: z142.array(ChunkV11Schema).default([]),
  datasets: z142.array(DatasetV2Schema).default([]),
  variables: z142.array(VariableV7Schema).default([]),
  widgets: z142.array(WidgetV8Schema).default([]),
  sheets: z142.array(SheetV6Schema).default([]),
  dataTables: z142.array(DataTableV3Schema).default([]),
  randomTables: z142.array(RandomTableV7Schema).default([]),
  tags: z142.array(TagV2Schema).default([]),
  tagCategories: z142.array(TagCategoryV1Schema).default([]),
  scenes: z142.array(SceneV2Schema).default([]),
  sceneMaps: z142.array(SceneMapV3Schema).default([]),
  sceneBackgrounds: z142.array(SceneBackgroundV3Schema).default([]),
  assets: z142.array(AssetV2Schema).default([])
});

// src/schemas/bypp.v13.schema.ts
import { z as z143 } from "zod/v3";
var BeyondPaperV13Schema = z143.object({
  // Format metadata
  version: z143.literal(13),
  format: z143.literal("bypp"),
  // Bundle metadata
  name: z143.string(),
  exportedAt: z143.string(),
  bundleVersion: z143.string(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z143.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z143.array(z143.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z143.array(DialectV2Schema).default([]),
  entities: z143.array(EntityV4Schema).default([]),
  pages: z143.array(PageV1Schema).default([]),
  chunks: z143.array(ChunkV11Schema).default([]),
  datasets: z143.array(DatasetV2Schema).default([]),
  variables: z143.array(VariableV7Schema).default([]),
  widgets: z143.array(WidgetV9Schema).default([]),
  sheets: z143.array(SheetV7Schema).default([]),
  dataTables: z143.array(DataTableV3Schema).default([]),
  randomTables: z143.array(RandomTableV7Schema).default([]),
  tags: z143.array(TagV2Schema).default([]),
  tagCategories: z143.array(TagCategoryV1Schema).default([]),
  scenes: z143.array(SceneV2Schema).default([]),
  sceneMaps: z143.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z143.array(SceneBackgroundV4Schema).default([]),
  assets: z143.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v14.schema.ts
import { z as z144 } from "zod/v3";

// src/models/bundle-image.v14.schema.ts
var BundleImageV14Schema = WithImagesUrlsV3Schema.merge(WithCreditV1Schema);

// src/schemas/bypp.v14.schema.ts
var BeyondPaperV14Schema = z144.object({
  // Format metadata
  version: z144.literal(14),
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
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z144.array(DialectV2Schema).default([]),
  entities: z144.array(EntityV4Schema).default([]),
  pages: z144.array(PageV1Schema).default([]),
  chunks: z144.array(ChunkV11Schema).default([]),
  datasets: z144.array(DatasetV2Schema).default([]),
  variables: z144.array(VariableV7Schema).default([]),
  widgets: z144.array(WidgetV9Schema).default([]),
  sheets: z144.array(SheetV7Schema).default([]),
  dataTables: z144.array(DataTableV3Schema).default([]),
  randomTables: z144.array(RandomTableV7Schema).default([]),
  tags: z144.array(TagV2Schema).default([]),
  tagCategories: z144.array(TagCategoryV1Schema).default([]),
  scenes: z144.array(SceneV2Schema).default([]),
  sceneMaps: z144.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z144.array(SceneBackgroundV4Schema).default([]),
  assets: z144.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v15.schema.ts
import { z as z145 } from "zod/v3";
var BeyondPaperV15Schema = z145.object({
  // Format metadata
  version: z145.literal(15),
  format: z145.literal("bypp"),
  // Bundle metadata
  name: z145.string(),
  exportedAt: z145.string(),
  bundleVersion: z145.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z145.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z145.array(z145.string().url()).optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z145.array(DialectV3Schema).default([]),
  entities: z145.array(EntityV4Schema).default([]),
  pages: z145.array(PageV1Schema).default([]),
  chunks: z145.array(ChunkV11Schema).default([]),
  datasets: z145.array(DatasetV2Schema).default([]),
  variables: z145.array(VariableV7Schema).default([]),
  widgets: z145.array(WidgetV9Schema).default([]),
  sheets: z145.array(SheetV7Schema).default([]),
  dataTables: z145.array(DataTableV3Schema).default([]),
  randomTables: z145.array(RandomTableV7Schema).default([]),
  tags: z145.array(TagV2Schema).default([]),
  tagCategories: z145.array(TagCategoryV1Schema).default([]),
  scenes: z145.array(SceneV2Schema).default([]),
  sceneMaps: z145.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z145.array(SceneBackgroundV4Schema).default([]),
  assets: z145.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v16.schema.ts
import { z as z146 } from "zod/v3";
var BeyondPaperV16Schema = z146.object({
  // Format metadata
  version: z146.literal(16),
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
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z146.array(DialectV3Schema).default([]),
  entities: z146.array(EntityV4Schema).default([]),
  pages: z146.array(PageV1Schema).default([]),
  chunks: z146.array(ChunkV11Schema).default([]),
  datasets: z146.array(DatasetV2Schema).default([]),
  variables: z146.array(VariableV8Schema).default([]),
  widgets: z146.array(WidgetV9Schema).default([]),
  sheets: z146.array(SheetV7Schema).default([]),
  dataTables: z146.array(DataTableV3Schema).default([]),
  randomTables: z146.array(RandomTableV7Schema).default([]),
  tags: z146.array(TagV2Schema).default([]),
  tagCategories: z146.array(TagCategoryV1Schema).default([]),
  scenes: z146.array(SceneV2Schema).default([]),
  sceneMaps: z146.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z146.array(SceneBackgroundV4Schema).default([]),
  assets: z146.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v17.schema.ts
import { z as z147 } from "zod/v3";
var BeyondPaperV17Schema = z147.object({
  // Format metadata
  version: z147.literal(17),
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
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z147.array(DialectV3Schema).default([]),
  entities: z147.array(EntityV4Schema).default([]),
  pages: z147.array(PageV1Schema).default([]),
  chunks: z147.array(ChunkV11Schema).default([]),
  datasets: z147.array(DatasetV2Schema).default([]),
  variables: z147.array(VariableV8Schema).default([]),
  widgets: z147.array(WidgetV9Schema).default([]),
  sheets: z147.array(SheetV7Schema).default([]),
  dataTables: z147.array(DataTableV3Schema).default([]),
  randomTables: z147.array(RandomTableV7Schema).default([]),
  tags: z147.array(TagV3Schema).default([]),
  tagCategories: z147.array(TagCategoryV2Schema).default([]),
  scenes: z147.array(SceneV2Schema).default([]),
  sceneMaps: z147.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z147.array(SceneBackgroundV4Schema).default([]),
  assets: z147.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v18.schema.ts
import { z as z148 } from "zod/v3";
var BeyondPaperV18Schema = z148.object({
  // Format metadata
  version: z148.literal(18),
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
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z148.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z148.array(DialectV3Schema).default([]),
  entities: z148.array(EntityV4Schema).default([]),
  pages: z148.array(PageV1Schema).default([]),
  chunks: z148.array(ChunkV11Schema).default([]),
  datasets: z148.array(DatasetV2Schema).default([]),
  variables: z148.array(VariableV8Schema).default([]),
  widgets: z148.array(WidgetV9Schema).default([]),
  sheets: z148.array(SheetV7Schema).default([]),
  dataTables: z148.array(DataTableV3Schema).default([]),
  randomTables: z148.array(RandomTableV7Schema).default([]),
  tags: z148.array(TagV3Schema).default([]),
  tagCategories: z148.array(TagCategoryV2Schema).default([]),
  scenes: z148.array(SceneV2Schema).default([]),
  sceneMaps: z148.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z148.array(SceneBackgroundV4Schema).default([]),
  assets: z148.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v19.schema.ts
import { z as z150 } from "zod/v3";

// src/models/widget.v10.schema.ts
import { z as z149 } from "zod/v3";
var WidgetEntityGridV10Schema = WidgetBaseV1Schema.extend({
  type: z149.literal("entityGrid"),
  gapX: z149.number().optional(),
  gapY: z149.number().optional(),
  listOptionStyle: z149.string().optional(),
  formatSlug: EntityImageFormatV5Schema.optional(),
  objectFit: EntityImageObjectFitV5Schema.optional(),
  imageWidth: z149.number().optional(),
  imageHeight: z149.number().optional()
}).merge(WithStyleV3Schema).merge(WithWidgetActionsV8Schema).merge(WithCreditV1Schema);
var WidgetV10Schema = z149.discriminatedUnion("type", [
  ...WidgetV9Schema.options,
  WidgetEntityGridV10Schema
]);

// src/schemas/bypp.v19.schema.ts
var BeyondPaperV19Schema = z150.object({
  // Format metadata
  version: z150.literal(19),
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
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z150.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z150.array(DialectV3Schema).default([]),
  entities: z150.array(EntityV4Schema).default([]),
  pages: z150.array(PageV1Schema).default([]),
  chunks: z150.array(ChunkV11Schema).default([]),
  datasets: z150.array(DatasetV2Schema).default([]),
  variables: z150.array(VariableV9Schema).default([]),
  widgets: z150.array(WidgetV10Schema).default([]),
  sheets: z150.array(SheetV7Schema).default([]),
  dataTables: z150.array(DataTableV3Schema).default([]),
  randomTables: z150.array(RandomTableV7Schema).default([]),
  tags: z150.array(TagV3Schema).default([]),
  tagCategories: z150.array(TagCategoryV2Schema).default([]),
  scenes: z150.array(SceneV2Schema).default([]),
  sceneMaps: z150.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z150.array(SceneBackgroundV4Schema).default([]),
  assets: z150.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v20.schema.ts
import { z as z153 } from "zod/v3";

// src/models/entity.v5.schema.ts
import { z as z152 } from "zod/v3";

// src/models/entity-action.v1.schema.ts
import { z as z151 } from "zod/v3";
var EntityActionV1Schema = z151.object({
  uid: EntityActionUidSchema,
  label: TranslatableTextV2Schema,
  visual: ActionVisualV1Schema.optional(),
  hue: z151.number().nullable().optional(),
  type: z151.literal("roll"),
  diceFormula: z151.string().optional()
});

// src/models/entity.v5.schema.ts
var EntityBaseV5Schema = EntityBaseV4Schema.extend({
  actions: z152.array(EntityActionV1Schema).default([])
});
var CharacterEntityV5Schema = EntityBaseV5Schema.extend({
  type: z152.literal("character")
});
var CreatureEntityV5Schema = EntityBaseV5Schema.extend({
  type: z152.literal("creature")
});
var GroupEntityV5Schema = EntityBaseV5Schema.extend({
  type: z152.literal("group"),
  ranks: z152.array(GroupRankV1Schema).default([]),
  charactersUids: z152.array(EntityUidSchema).default([])
});
var PlaceEntityV5Schema = EntityBaseV5Schema.merge(
  WithScenesV2Schema
).extend({ type: z152.literal("place") });
var ItemEntityV5Schema = EntityBaseV5Schema.extend({
  type: z152.literal("item")
});
var NoteEntityV5Schema = EntityBaseV5Schema.extend({
  type: z152.literal("note")
});
var AbilityEntityV5Schema = EntityBaseV5Schema.extend({
  type: z152.literal("ability")
});
var StoryEntityV5Schema = EntityBaseV5Schema.extend({
  type: z152.literal("story")
});
var EventEntityV5Schema = EntityBaseV5Schema.extend({
  type: z152.literal("event")
});
var EntityV5Schema = z152.discriminatedUnion("type", [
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
var BeyondPaperV20Schema = z153.object({
  // Format metadata
  version: z153.literal(20),
  format: z153.literal("bypp"),
  // Bundle metadata
  name: z153.string(),
  exportedAt: z153.string(),
  bundleVersion: z153.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z153.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z153.array(z153.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z153.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z153.array(DialectV3Schema).default([]),
  entities: z153.array(EntityV5Schema).default([]),
  pages: z153.array(PageV1Schema).default([]),
  chunks: z153.array(ChunkV11Schema).default([]),
  datasets: z153.array(DatasetV2Schema).default([]),
  variables: z153.array(VariableV9Schema).default([]),
  widgets: z153.array(WidgetV10Schema).default([]),
  sheets: z153.array(SheetV7Schema).default([]),
  dataTables: z153.array(DataTableV3Schema).default([]),
  randomTables: z153.array(RandomTableV7Schema).default([]),
  tags: z153.array(TagV3Schema).default([]),
  tagCategories: z153.array(TagCategoryV2Schema).default([]),
  scenes: z153.array(SceneV2Schema).default([]),
  sceneMaps: z153.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z153.array(SceneBackgroundV4Schema).default([]),
  assets: z153.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v21.schema.ts
import { z as z154 } from "zod/v3";
var BeyondPaperV21Schema = z154.object({
  // Format metadata
  version: z154.literal(21),
  format: z154.literal("bypp"),
  // Bundle metadata
  name: z154.string(),
  exportedAt: z154.string(),
  bundleVersion: z154.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z154.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z154.array(z154.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z154.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z154.array(DialectV3Schema).default([]),
  entities: z154.array(EntityV5Schema).default([]),
  pages: z154.array(PageV1Schema).default([]),
  chunks: z154.array(ChunkV12Schema).default([]),
  datasets: z154.array(DatasetV2Schema).default([]),
  variables: z154.array(VariableV9Schema).default([]),
  widgets: z154.array(WidgetV10Schema).default([]),
  sheets: z154.array(SheetV7Schema).default([]),
  dataTables: z154.array(DataTableV3Schema).default([]),
  randomTables: z154.array(RandomTableV7Schema).default([]),
  tags: z154.array(TagV3Schema).default([]),
  tagCategories: z154.array(TagCategoryV2Schema).default([]),
  scenes: z154.array(SceneV2Schema).default([]),
  sceneMaps: z154.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z154.array(SceneBackgroundV4Schema).default([]),
  assets: z154.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v22.schema.ts
import { z as z156 } from "zod/v3";

// src/models/widget.v11.schema.ts
import { z as z155 } from "zod/v3";
var WidgetV11Schema = z155.discriminatedUnion("type", [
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
var BeyondPaperV22Schema = z156.object({
  // Format metadata
  version: z156.literal(22),
  format: z156.literal("bypp"),
  // Bundle metadata
  name: z156.string(),
  exportedAt: z156.string(),
  bundleVersion: z156.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z156.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z156.array(z156.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z156.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z156.array(DialectV3Schema).default([]),
  entities: z156.array(EntityV5Schema).default([]),
  pages: z156.array(PageV1Schema).default([]),
  chunks: z156.array(ChunkV12Schema).default([]),
  datasets: z156.array(DatasetV2Schema).default([]),
  variables: z156.array(VariableV9Schema).default([]),
  widgets: z156.array(WidgetV11Schema).default([]),
  sheets: z156.array(SheetV7Schema).default([]),
  dataTables: z156.array(DataTableV3Schema).default([]),
  randomTables: z156.array(RandomTableV7Schema).default([]),
  tags: z156.array(TagV3Schema).default([]),
  tagCategories: z156.array(TagCategoryV2Schema).default([]),
  scenes: z156.array(SceneV2Schema).default([]),
  sceneMaps: z156.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z156.array(SceneBackgroundV4Schema).default([]),
  assets: z156.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v23.schema.ts
import { z as z158 } from "zod/v3";

// src/models/widget.v12.schema.ts
import { z as z157 } from "zod/v3";
var WidgetV12Schema = z157.discriminatedUnion("type", [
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
var BeyondPaperV23Schema = z158.object({
  // Format metadata
  version: z158.literal(23),
  format: z158.literal("bypp"),
  // Bundle metadata
  name: z158.string(),
  exportedAt: z158.string(),
  bundleVersion: z158.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z158.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z158.array(z158.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z158.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z158.array(DialectV3Schema).default([]),
  entities: z158.array(EntityV5Schema).default([]),
  pages: z158.array(PageV1Schema).default([]),
  chunks: z158.array(ChunkV12Schema).default([]),
  datasets: z158.array(DatasetV2Schema).default([]),
  variables: z158.array(VariableV9Schema).default([]),
  widgets: z158.array(WidgetV12Schema).default([]),
  sheets: z158.array(SheetV7Schema).default([]),
  dataTables: z158.array(DataTableV3Schema).default([]),
  randomTables: z158.array(RandomTableV7Schema).default([]),
  tags: z158.array(TagV3Schema).default([]),
  tagCategories: z158.array(TagCategoryV2Schema).default([]),
  scenes: z158.array(SceneV2Schema).default([]),
  sceneMaps: z158.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z158.array(SceneBackgroundV4Schema).default([]),
  assets: z158.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v24.schema.ts
import { z as z160 } from "zod/v3";

// src/models/widget.v13.schema.ts
import { z as z159 } from "zod/v3";
var WidgetV13Schema = z159.discriminatedUnion("type", [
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
var BeyondPaperV24Schema = z160.object({
  // Format metadata
  version: z160.literal(24),
  format: z160.literal("bypp"),
  // Bundle metadata
  name: z160.string(),
  exportedAt: z160.string(),
  bundleVersion: z160.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z160.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z160.array(z160.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z160.array(RequirementV1Schema).default([]),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z160.array(DialectV3Schema).default([]),
  entities: z160.array(EntityV5Schema).default([]),
  pages: z160.array(PageV1Schema).default([]),
  chunks: z160.array(ChunkV12Schema).default([]),
  datasets: z160.array(DatasetV2Schema).default([]),
  variables: z160.array(VariableV9Schema).default([]),
  widgets: z160.array(WidgetV13Schema).default([]),
  sheets: z160.array(SheetV7Schema).default([]),
  dataTables: z160.array(DataTableV3Schema).default([]),
  randomTables: z160.array(RandomTableV7Schema).default([]),
  tags: z160.array(TagV3Schema).default([]),
  tagCategories: z160.array(TagCategoryV2Schema).default([]),
  scenes: z160.array(SceneV2Schema).default([]),
  sceneMaps: z160.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z160.array(SceneBackgroundV4Schema).default([]),
  assets: z160.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v25.schema.ts
import { z as z161 } from "zod/v3";
var BeyondPaperV25Schema = z161.object({
  // Format metadata
  version: z161.literal(25),
  format: z161.literal("bypp"),
  // Bundle metadata
  name: z161.string(),
  exportedAt: z161.string(),
  bundleVersion: z161.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z161.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z161.array(z161.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z161.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25: a document that says nothing here is
  // painted by whatever surrounds it, which is what they all were.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z161.array(DialectV3Schema).default([]),
  entities: z161.array(EntityV5Schema).default([]),
  pages: z161.array(PageV1Schema).default([]),
  chunks: z161.array(ChunkV12Schema).default([]),
  datasets: z161.array(DatasetV2Schema).default([]),
  variables: z161.array(VariableV9Schema).default([]),
  widgets: z161.array(WidgetV13Schema).default([]),
  sheets: z161.array(SheetV7Schema).default([]),
  dataTables: z161.array(DataTableV3Schema).default([]),
  randomTables: z161.array(RandomTableV7Schema).default([]),
  tags: z161.array(TagV3Schema).default([]),
  tagCategories: z161.array(TagCategoryV2Schema).default([]),
  scenes: z161.array(SceneV2Schema).default([]),
  sceneMaps: z161.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z161.array(SceneBackgroundV4Schema).default([]),
  assets: z161.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v26.schema.ts
import { z as z162 } from "zod/v3";
var BeyondPaperV26Schema = z162.object({
  // Format metadata
  version: z162.literal(26),
  format: z162.literal("bypp"),
  // Bundle metadata
  name: z162.string(),
  exportedAt: z162.string(),
  bundleVersion: z162.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z162.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z162.array(z162.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z162.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z162.array(DialectV3Schema).default([]),
  entities: z162.array(EntityV6Schema).default([]),
  pages: z162.array(PageV1Schema).default([]),
  chunks: z162.array(ChunkV12Schema).default([]),
  datasets: z162.array(DatasetV2Schema).default([]),
  variables: z162.array(VariableV10Schema).default([]),
  widgets: z162.array(WidgetV13Schema).default([]),
  sheets: z162.array(SheetV7Schema).default([]),
  dataTables: z162.array(DataTableV3Schema).default([]),
  randomTables: z162.array(RandomTableV7Schema).default([]),
  tags: z162.array(TagV3Schema).default([]),
  tagCategories: z162.array(TagCategoryV2Schema).default([]),
  scenes: z162.array(SceneV2Schema).default([]),
  sceneMaps: z162.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z162.array(SceneBackgroundV4Schema).default([]),
  assets: z162.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v27.schema.ts
import { z as z163 } from "zod/v3";
var BeyondPaperV27Schema = z163.object({
  // Format metadata
  version: z163.literal(27),
  format: z163.literal("bypp"),
  // Bundle metadata
  name: z163.string(),
  exportedAt: z163.string(),
  bundleVersion: z163.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV14Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z163.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z163.array(z163.string().url()).optional(),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z163.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z163.array(DialectV3Schema).default([]),
  entities: z163.array(EntityV6Schema).default([]),
  pages: z163.array(PageV1Schema).default([]),
  chunks: z163.array(ChunkV12Schema).default([]),
  datasets: z163.array(DatasetV2Schema).default([]),
  variables: z163.array(VariableV11Schema).default([]),
  widgets: z163.array(WidgetV13Schema).default([]),
  sheets: z163.array(SheetV7Schema).default([]),
  dataTables: z163.array(DataTableV4Schema).default([]),
  randomTables: z163.array(RandomTableV7Schema).default([]),
  tags: z163.array(TagV3Schema).default([]),
  tagCategories: z163.array(TagCategoryV2Schema).default([]),
  scenes: z163.array(SceneV2Schema).default([]),
  sceneMaps: z163.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z163.array(SceneBackgroundV4Schema).default([]),
  assets: z163.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v28.schema.ts
import { z as z165 } from "zod/v3";

// src/models/entity-spawn.v1.schema.ts
import { z as z164 } from "zod/v3";
var EntitySpawnV1Schema = z164.object({
  uid: EntitySpawnUidSchema,
  entityUid: EntityUidSchema,
  ownerUid: EntityUidSchema.optional(),
  label: z164.string().optional()
}).merge(WithDataV1Schema);

// src/schemas/bypp.v28.schema.ts
var BeyondPaperV28Schema = z165.object({
  // Format metadata
  version: z165.literal(28),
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
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z165.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z165.array(DialectV3Schema).default([]),
  entities: z165.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z165.array(EntitySpawnV1Schema).default([]),
  pages: z165.array(PageV1Schema).default([]),
  chunks: z165.array(ChunkV12Schema).default([]),
  datasets: z165.array(DatasetV2Schema).default([]),
  variables: z165.array(VariableV12Schema).default([]),
  widgets: z165.array(WidgetV13Schema).default([]),
  sheets: z165.array(SheetV7Schema).default([]),
  dataTables: z165.array(DataTableV4Schema).default([]),
  randomTables: z165.array(RandomTableV7Schema).default([]),
  tags: z165.array(TagV3Schema).default([]),
  tagCategories: z165.array(TagCategoryV2Schema).default([]),
  scenes: z165.array(SceneV2Schema).default([]),
  sceneMaps: z165.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z165.array(SceneBackgroundV4Schema).default([]),
  assets: z165.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v29.schema.ts
import { z as z166 } from "zod/v3";
var BeyondPaperV29Schema = z166.object({
  // Format metadata
  version: z166.literal(29),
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
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z166.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z166.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z166.array(DialectV3Schema).default([]),
  entities: z166.array(EntityV6Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z166.array(EntitySpawnV1Schema).default([]),
  pages: z166.array(PageV1Schema).default([]),
  chunks: z166.array(ChunkV12Schema).default([]),
  datasets: z166.array(DatasetV2Schema).default([]),
  variables: z166.array(VariableV12Schema).default([]),
  widgets: z166.array(WidgetV13Schema).default([]),
  sheets: z166.array(SheetV7Schema).default([]),
  dataTables: z166.array(DataTableV4Schema).default([]),
  randomTables: z166.array(RandomTableV7Schema).default([]),
  tags: z166.array(TagV3Schema).default([]),
  tagCategories: z166.array(TagCategoryV2Schema).default([]),
  scenes: z166.array(SceneV2Schema).default([]),
  sceneMaps: z166.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z166.array(SceneBackgroundV4Schema).default([]),
  assets: z166.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v30.schema.ts
import { z as z167 } from "zod/v3";
var BeyondPaperV30Schema = z167.object({
  // Format metadata
  version: z167.literal(30),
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
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z167.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z167.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z167.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z167.array(EntitySubtypeV30Schema).default([]),
  entities: z167.array(EntityV7Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v1.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z167.array(EntitySpawnV1Schema).default([]),
  pages: z167.array(PageV1Schema).default([]),
  chunks: z167.array(ChunkV12Schema).default([]),
  datasets: z167.array(DatasetV3Schema).default([]),
  variables: z167.array(VariableV12Schema).default([]),
  widgets: z167.array(WidgetV13Schema).default([]),
  sheets: z167.array(SheetV7Schema).default([]),
  dataTables: z167.array(DataTableV4Schema).default([]),
  randomTables: z167.array(RandomTableV7Schema).default([]),
  tags: z167.array(TagV3Schema).default([]),
  tagCategories: z167.array(TagCategoryV2Schema).default([]),
  scenes: z167.array(SceneV2Schema).default([]),
  sceneMaps: z167.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z167.array(SceneBackgroundV4Schema).default([]),
  assets: z167.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v31.schema.ts
import { z as z168 } from "zod/v3";
var BeyondPaperV31Schema = z168.object({
  // Format metadata
  version: z168.literal(31),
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
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z168.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z168.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z168.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z168.array(EntitySubtypeV30Schema).default([]),
  entities: z168.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z168.array(EntitySpawnV2Schema).default([]),
  pages: z168.array(PageV1Schema).default([]),
  chunks: z168.array(ChunkV12Schema).default([]),
  datasets: z168.array(DatasetV4Schema).default([]),
  variables: z168.array(VariableV13Schema).default([]),
  widgets: z168.array(WidgetV14Schema).default([]),
  sheets: z168.array(SheetV8Schema).default([]),
  dataTables: z168.array(DataTableV4Schema).default([]),
  randomTables: z168.array(RandomTableV7Schema).default([]),
  tags: z168.array(TagV3Schema).default([]),
  tagCategories: z168.array(TagCategoryV2Schema).default([]),
  scenes: z168.array(SceneV2Schema).default([]),
  sceneMaps: z168.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z168.array(SceneBackgroundV4Schema).default([]),
  assets: z168.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v32.schema.ts
import { z as z169 } from "zod/v3";
var BeyondPaperV32Schema = z169.object({
  // Format metadata
  version: z169.literal(32),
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
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z169.array(BundleCreditV29Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z169.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z169.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z169.array(EntitySubtypeV30Schema).default([]),
  entities: z169.array(EntityV8Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z169.array(EntitySpawnV2Schema).default([]),
  pages: z169.array(PageV1Schema).default([]),
  chunks: z169.array(ChunkV12Schema).default([]),
  datasets: z169.array(DatasetV4Schema).default([]),
  variables: z169.array(VariableV13Schema).default([]),
  widgets: z169.array(WidgetV15Schema).default([]),
  sheets: z169.array(SheetV8Schema).default([]),
  dataTables: z169.array(DataTableV4Schema).default([]),
  randomTables: z169.array(RandomTableV7Schema).default([]),
  tags: z169.array(TagV3Schema).default([]),
  tagCategories: z169.array(TagCategoryV2Schema).default([]),
  scenes: z169.array(SceneV2Schema).default([]),
  sceneMaps: z169.array(SceneMapV4Schema).default([]),
  sceneBackgrounds: z169.array(SceneBackgroundV4Schema).default([]),
  assets: z169.array(AssetV3Schema).default([])
});

// src/schemas/bypp.v33.schema.ts
import { z as z170 } from "zod/v3";
var BeyondPaperV33Schema = z170.object({
  // Format metadata
  version: z170.literal(33),
  format: z170.literal("bypp"),
  // Bundle metadata
  name: z170.string(),
  exportedAt: z170.string(),
  bundleVersion: z170.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z170.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z170.array(z170.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z170.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z170.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z170.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z170.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z170.array(EntitySubtypeV30Schema).default([]),
  entities: z170.array(EntityV9Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z170.array(EntitySpawnV2Schema).default([]),
  pages: z170.array(PageV1Schema).default([]),
  chunks: z170.array(ChunkV12Schema).default([]),
  datasets: z170.array(DatasetV4Schema).default([]),
  variables: z170.array(VariableV13Schema).default([]),
  widgets: z170.array(WidgetV16Schema).default([]),
  sheets: z170.array(SheetV9Schema).default([]),
  dataTables: z170.array(DataTableV4Schema).default([]),
  randomTables: z170.array(RandomTableV7Schema).default([]),
  tags: z170.array(TagV3Schema).default([]),
  tagCategories: z170.array(TagCategoryV2Schema).default([]),
  scenes: z170.array(SceneV2Schema).default([]),
  sceneMaps: z170.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z170.array(SceneBackgroundV5Schema).default([]),
  assets: z170.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v34.schema.ts
import { z as z171 } from "zod/v3";
var BeyondPaperV34Schema = z171.object({
  // Format metadata
  version: z171.literal(34),
  format: z171.literal("bypp"),
  // Bundle metadata
  name: z171.string(),
  exportedAt: z171.string(),
  bundleVersion: z171.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z171.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z171.array(z171.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z171.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z171.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z171.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z171.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z171.array(EntitySubtypeV30Schema).default([]),
  entities: z171.array(EntityV10Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v2.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z171.array(EntitySpawnV2Schema).default([]),
  pages: z171.array(PageV1Schema).default([]),
  chunks: z171.array(ChunkV12Schema).default([]),
  datasets: z171.array(DatasetV4Schema).default([]),
  variables: z171.array(VariableV13Schema).default([]),
  widgets: z171.array(WidgetV16Schema).default([]),
  sheets: z171.array(SheetV9Schema).default([]),
  dataTables: z171.array(DataTableV4Schema).default([]),
  randomTables: z171.array(RandomTableV7Schema).default([]),
  tags: z171.array(TagV3Schema).default([]),
  tagCategories: z171.array(TagCategoryV2Schema).default([]),
  scenes: z171.array(SceneV2Schema).default([]),
  sceneMaps: z171.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z171.array(SceneBackgroundV5Schema).default([]),
  assets: z171.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v35.schema.ts
import { z as z172 } from "zod/v3";
var BeyondPaperV35Schema = z172.object({
  // Format metadata
  version: z172.literal(35),
  format: z172.literal("bypp"),
  // Bundle metadata
  name: z172.string(),
  exportedAt: z172.string(),
  bundleVersion: z172.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z172.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z172.array(z172.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z172.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z172.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z172.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z172.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z172.array(EntitySubtypeV30Schema).default([]),
  entities: z172.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z172.array(EntitySpawnV3Schema).default([]),
  pages: z172.array(PageV1Schema).default([]),
  chunks: z172.array(ChunkV12Schema).default([]),
  datasets: z172.array(DatasetV4Schema).default([]),
  variables: z172.array(VariableV13Schema).default([]),
  widgets: z172.array(WidgetV16Schema).default([]),
  sheets: z172.array(SheetV9Schema).default([]),
  dataTables: z172.array(DataTableV4Schema).default([]),
  randomTables: z172.array(RandomTableV7Schema).default([]),
  tags: z172.array(TagV3Schema).default([]),
  tagCategories: z172.array(TagCategoryV2Schema).default([]),
  scenes: z172.array(SceneV2Schema).default([]),
  sceneMaps: z172.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z172.array(SceneBackgroundV5Schema).default([]),
  assets: z172.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v36.schema.ts
import { z as z173 } from "zod/v3";
var BeyondPaperV36Schema = z173.object({
  // Format metadata
  version: z173.literal(36),
  format: z173.literal("bypp"),
  // Bundle metadata
  name: z173.string(),
  exportedAt: z173.string(),
  bundleVersion: z173.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z173.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z173.array(z173.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z173.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z173.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z173.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z173.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z173.array(EntitySubtypeV30Schema).default([]),
  entities: z173.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z173.array(EntitySpawnV3Schema).default([]),
  pages: z173.array(PageV1Schema).default([]),
  chunks: z173.array(ChunkV12Schema).default([]),
  datasets: z173.array(DatasetV5Schema).default([]),
  variables: z173.array(VariableV14Schema).default([]),
  widgets: z173.array(WidgetV17Schema).default([]),
  sheets: z173.array(SheetV9Schema).default([]),
  dataTables: z173.array(DataTableV4Schema).default([]),
  randomTables: z173.array(RandomTableV7Schema).default([]),
  tags: z173.array(TagV3Schema).default([]),
  tagCategories: z173.array(TagCategoryV2Schema).default([]),
  scenes: z173.array(SceneV2Schema).default([]),
  sceneMaps: z173.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z173.array(SceneBackgroundV5Schema).default([]),
  assets: z173.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v37.schema.ts
import { z as z174 } from "zod/v3";
var BeyondPaperV37Schema = z174.object({
  // Format metadata
  version: z174.literal(37),
  format: z174.literal("bypp"),
  // Bundle metadata
  name: z174.string(),
  exportedAt: z174.string(),
  bundleVersion: z174.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z174.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z174.array(z174.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z174.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z174.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z174.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z174.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z174.array(EntitySubtypeV30Schema).default([]),
  entities: z174.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z174.array(EntitySpawnV3Schema).default([]),
  pages: z174.array(PageV1Schema).default([]),
  chunks: z174.array(ChunkV12Schema).default([]),
  datasets: z174.array(DatasetV6Schema).default([]),
  variables: z174.array(VariableV15Schema).default([]),
  widgets: z174.array(WidgetV17Schema).default([]),
  sheets: z174.array(SheetV9Schema).default([]),
  dataTables: z174.array(DataTableV4Schema).default([]),
  randomTables: z174.array(RandomTableV7Schema).default([]),
  tags: z174.array(TagV3Schema).default([]),
  tagCategories: z174.array(TagCategoryV2Schema).default([]),
  scenes: z174.array(SceneV2Schema).default([]),
  sceneMaps: z174.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z174.array(SceneBackgroundV5Schema).default([]),
  assets: z174.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v38.schema.ts
import { z as z175 } from "zod/v3";
var BeyondPaperV38Schema = z175.object({
  // Format metadata
  version: z175.literal(38),
  format: z175.literal("bypp"),
  // Bundle metadata
  name: z175.string(),
  exportedAt: z175.string(),
  bundleVersion: z175.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z175.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z175.array(z175.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z175.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z175.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z175.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z175.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z175.array(EntitySubtypeV30Schema).default([]),
  entities: z175.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z175.array(EntitySpawnV3Schema).default([]),
  pages: z175.array(PageV1Schema).default([]),
  chunks: z175.array(ChunkV12Schema).default([]),
  datasets: z175.array(DatasetV7Schema).default([]),
  variables: z175.array(VariableV16Schema).default([]),
  widgets: z175.array(WidgetV17Schema).default([]),
  sheets: z175.array(SheetV9Schema).default([]),
  dataTables: z175.array(DataTableV4Schema).default([]),
  randomTables: z175.array(RandomTableV7Schema).default([]),
  tags: z175.array(TagV3Schema).default([]),
  tagCategories: z175.array(TagCategoryV2Schema).default([]),
  scenes: z175.array(SceneV2Schema).default([]),
  sceneMaps: z175.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z175.array(SceneBackgroundV5Schema).default([]),
  assets: z175.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v39.schema.ts
import { z as z176 } from "zod/v3";
var BeyondPaperV39Schema = z176.object({
  // Format metadata
  version: z176.literal(39),
  format: z176.literal("bypp"),
  // Bundle metadata
  name: z176.string(),
  exportedAt: z176.string(),
  bundleVersion: z176.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z176.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z176.array(z176.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z176.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z176.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z176.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z176.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z176.array(EntitySubtypeV30Schema).default([]),
  entities: z176.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z176.array(EntitySpawnV3Schema).default([]),
  pages: z176.array(PageV1Schema).default([]),
  chunks: z176.array(ChunkV12Schema).default([]),
  datasets: z176.array(DatasetV7Schema).default([]),
  variables: z176.array(VariableV16Schema).default([]),
  widgets: z176.array(WidgetV17Schema).default([]),
  sheets: z176.array(SheetV9Schema).default([]),
  dataTables: z176.array(DataTableV4Schema).default([]),
  randomTables: z176.array(RandomTableV7Schema).default([]),
  tags: z176.array(TagV3Schema).default([]),
  tagCategories: z176.array(TagCategoryV2Schema).default([]),
  scenes: z176.array(SceneV2Schema).default([]),
  sceneMaps: z176.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z176.array(SceneBackgroundV5Schema).default([]),
  assets: z176.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v40.schema.ts
import { z as z177 } from "zod/v3";
var BeyondPaperV40Schema = z177.object({
  // Format metadata
  version: z177.literal(40),
  format: z177.literal("bypp"),
  // Bundle metadata
  name: z177.string(),
  exportedAt: z177.string(),
  bundleVersion: z177.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z177.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z177.array(z177.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z177.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z177.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z177.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z177.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z177.array(EntitySubtypeV30Schema).default([]),
  entities: z177.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z177.array(EntitySpawnV3Schema).default([]),
  pages: z177.array(PageV1Schema).default([]),
  chunks: z177.array(ChunkV12Schema).default([]),
  datasets: z177.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z177.array(AttributesSetV40Schema).default([]),
  variables: z177.array(VariableV16Schema).default([]),
  widgets: z177.array(WidgetV18Schema).default([]),
  sheets: z177.array(SheetV9Schema).default([]),
  dataTables: z177.array(DataTableV4Schema).default([]),
  randomTables: z177.array(RandomTableV7Schema).default([]),
  tags: z177.array(TagV3Schema).default([]),
  tagCategories: z177.array(TagCategoryV2Schema).default([]),
  scenes: z177.array(SceneV2Schema).default([]),
  sceneMaps: z177.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z177.array(SceneBackgroundV5Schema).default([]),
  assets: z177.array(AssetV4Schema).default([])
});

// src/schemas/bypp.v41.schema.ts
import { z as z178 } from "zod/v3";
var BeyondPaperV41Schema = z178.object({
  // Format metadata
  version: z178.literal(41),
  format: z178.literal("bypp"),
  // Bundle metadata
  name: z178.string(),
  exportedAt: z178.string(),
  bundleVersion: z178.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),
  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z178.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z178.array(z178.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z178.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z178.array(ArtistV33Schema).default([]),
  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z178.array(RequirementV1Schema).default([]),
  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),
  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z178.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z178.array(EntitySubtypeV30Schema).default([]),
  entities: z178.array(EntityV12Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z178.array(EntitySpawnV3Schema).default([]),
  pages: z178.array(PageV1Schema).default([]),
  chunks: z178.array(ChunkV12Schema).default([]),
  datasets: z178.array(DatasetV8Schema).default([]),
  // What it shows in play, apart from its datasets (see
  // `attributes-set.v40.schema`). Absent from every document before v40.
  attributesSets: z178.array(AttributesSetV40Schema).default([]),
  variables: z178.array(VariableV17Schema).default([]),
  widgets: z178.array(WidgetV19Schema).default([]),
  sheets: z178.array(SheetV9Schema).default([]),
  dataTables: z178.array(DataTableV4Schema).default([]),
  randomTables: z178.array(RandomTableV7Schema).default([]),
  tags: z178.array(TagV3Schema).default([]),
  tagCategories: z178.array(TagCategoryV2Schema).default([]),
  scenes: z178.array(SceneV2Schema).default([]),
  sceneMaps: z178.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z178.array(SceneBackgroundV5Schema).default([]),
  assets: z178.array(AssetV4Schema).default([])
});

// src/models/system-variable.v31.schema.ts
import { z as z179 } from "zod/v3";
var SystemVariableUidV31Schema = z179.enum([
  "system-name",
  "system-description",
  "system-image",
  "system-inventory",
  "system-quantity",
  "system-weight"
]);

// src/v40.ts
var BYPP_FORMAT_VERSION2 = 40;
export {
  ActionRollV26Schema as ActionRollSchema,
  ActionSectionsV26Schema as ActionSectionsSchema,
  ArtistCreditV1Schema as ArtistCreditSchema,
  ArtistV33Schema as ArtistSchema,
  AssetV4Schema as AssetSchema,
  AttributesSetLaneV40Schema as AttributesSetLaneSchema,
  AttributesSetV40Schema as AttributesSetSchema,
  BYPP_FORMAT_VERSION2 as BYPP_FORMAT_VERSION,
  BeyondPaperV40Schema as BeyondPaperSchema,
  BundleCreditV29Schema as BundleCreditSchema,
  BundleImageV15Schema as BundleImageSchema,
  ByppFileUrlV1Schema as ByppFileUrlSchema,
  CategoryByDatasetV16Schema as CategoryByDatasetSchema,
  CharacterEntityV12Schema as CharacterEntitySchema,
  ChoiceOptionV27Schema as ChoiceOptionSchema,
  ChoiceVariableV16Schema as ChoiceVariableSchema,
  ChunkMarkdownV12Schema as ChunkMarkdownSchema,
  ChunkV12Schema as ChunkSchema,
  CreditV1Schema as CreditSchema,
  DataTableV4Schema as DataTableSchema,
  DatasetCategoryV7Schema as DatasetCategorySchema,
  DatasetConditionV6Schema as DatasetConditionSchema,
  DatasetV8Schema as DatasetSchema,
  DialectV3Schema as DialectSchema,
  EntityActionV3Schema as EntityActionSchema,
  EntityModeV35Schema as EntityModeSchema,
  EntityV12Schema as EntitySchema,
  EntityShortcutRowV31Schema as EntityShortcutRowSchema,
  EntityShortcutV31Schema as EntityShortcutSchema,
  EntitySpawnRefVariableV16Schema as EntitySpawnRefVariableSchema,
  EntitySpawnV3Schema as EntitySpawnSchema,
  EntitySubtypeV30Schema as EntitySubtypeSchema,
  FormulaGameDisplayV14Schema as FormulaGameDisplaySchema,
  GameDisplayPortraitV14Schema as GameDisplayPortraitSchema,
  GameDisplayShapeV14Schema as GameDisplayShapeSchema,
  ItemKindV31Schema as ItemKindSchema,
  ListOptionV35Schema as ListOptionSchema,
  ModeListUpdateV35Schema as ModeListUpdateSchema,
  NumberGameDisplayV14Schema as NumberGameDisplaySchema,
  NumberVariableV16Schema as NumberVariableSchema,
  PageV1Schema as PageSchema,
  PipsLayoutV15Schema as PipsLayoutSchema,
  RandomTableV7Schema as RandomTableSchema,
  RequirementV1Schema as RequirementSchema,
  RequirementSourceV1Schema as RequirementSourceSchema,
  RollVariableV16Schema as RollVariableSchema,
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
  SystemVariableUidV31Schema as SystemVariableUidSchema,
  TagCategoryV2Schema as TagCategorySchema,
  TagV3Schema as TagSchema,
  ThemeV25Schema as ThemeSchema,
  ThemeStyleV25Schema as ThemeStyleSchema,
  ThemeTagStyleV25Schema as ThemeTagStyleSchema,
  VariableV16Schema as VariableSchema,
  VariableUpdateV26Schema as VariableUpdateSchema,
  WidgetPipsV18Schema as WidgetPipsSchema,
  WidgetV18Schema as WidgetSchema,
  WidgetSlotV18Schema as WidgetSlotSchema,
  WithArtistCreditV1Schema as WithArtistCreditSchema,
  WithIconV1Schema as WithIconSchema
};
//# sourceMappingURL=v40.js.map