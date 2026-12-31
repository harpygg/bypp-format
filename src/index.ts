// Version
export { BYPP_FORMAT_VERSION, BYPP_FORMAT_EXT } from "./version";

// The reference icon REGISTRY is deliberately not re-exported here. It
// validates nothing and moves independently of the format, so it lives off the
// schema surface entirely: `bypp-format/icons`, or `bypp-format/icons.json`
// for a consumer that isn't running JavaScript. See `./icons`.

// Root schema — always points to the current shipped version
export { BeyondPaperSchema, type BeyondPaper } from "./bypp.schema";

// Per-version manifests (frozen once shipped). New versions get added here.
export {
  BeyondPaperV1Schema,
  type BeyondPaperV1,
} from "./schemas/bypp.v1.schema";
export {
  BeyondPaperV2Schema,
  type BeyondPaperV2,
} from "./schemas/bypp.v2.schema";
export {
  BeyondPaperV3Schema,
  CcLicenseV3Schema,
  AttributionV3Schema,
  ParentAttributionV3Schema,
  type BeyondPaperV3,
  type CcLicenseV3,
  type AttributionV3,
  type ParentAttributionV3,
} from "./schemas/bypp.v3.schema";
export {
  BeyondPaperV4Schema,
  ParentAttributionV4Schema,
  type BeyondPaperV4,
  type ParentAttributionV4,
} from "./schemas/bypp.v4.schema";
export {
  BeyondPaperV5Schema,
  type BeyondPaperV5,
} from "./schemas/bypp.v5.schema";
export {
  BeyondPaperV6Schema,
  type BeyondPaperV6,
} from "./schemas/bypp.v6.schema";
export {
  BeyondPaperV7Schema,
  type BeyondPaperV7,
} from "./schemas/bypp.v7.schema";
export {
  BeyondPaperV8Schema,
  type BeyondPaperV8,
} from "./schemas/bypp.v8.schema";
export {
  BeyondPaperV9Schema,
  type BeyondPaperV9,
} from "./schemas/bypp.v9.schema";
export {
  BeyondPaperV10Schema,
  type BeyondPaperV10,
} from "./schemas/bypp.v10.schema";
export {
  BeyondPaperV11Schema,
  type BeyondPaperV11,
} from "./schemas/bypp.v11.schema";
export {
  BeyondPaperV12Schema,
  type BeyondPaperV12,
} from "./schemas/bypp.v12.schema";
export {
  BeyondPaperV13Schema,
  type BeyondPaperV13,
} from "./schemas/bypp.v13.schema";
export {
  BeyondPaperV14Schema,
  type BeyondPaperV14,
} from "./schemas/bypp.v14.schema";
export {
  BeyondPaperV15Schema,
  type BeyondPaperV15,
} from "./schemas/bypp.v15.schema";
export {
  BeyondPaperV16Schema,
  type BeyondPaperV16,
} from "./schemas/bypp.v16.schema";
export {
  BeyondPaperV17Schema,
  type BeyondPaperV17,
} from "./schemas/bypp.v17.schema";
export {
  BeyondPaperV18Schema,
  type BeyondPaperV18,
} from "./schemas/bypp.v18.schema";
export {
  BeyondPaperV19Schema,
  type BeyondPaperV19,
} from "./schemas/bypp.v19.schema";
export {
  BeyondPaperV20Schema,
  type BeyondPaperV20,
} from "./schemas/bypp.v20.schema";
export {
  BeyondPaperV21Schema,
  type BeyondPaperV21,
} from "./schemas/bypp.v21.schema";
export {
  BeyondPaperV22Schema,
  type BeyondPaperV22,
} from "./schemas/bypp.v22.schema";
export {
  BeyondPaperV23Schema,
  type BeyondPaperV23,
} from "./schemas/bypp.v23.schema";
export {
  BeyondPaperV24Schema,
  type BeyondPaperV24,
} from "./schemas/bypp.v24.schema";
export {
  BeyondPaperV25Schema,
  type BeyondPaperV25,
} from "./schemas/bypp.v25.schema";
export {
  BeyondPaperV26Schema,
  type BeyondPaperV26,
} from "./schemas/bypp.v26.schema";
export {
  BeyondPaperV27Schema,
  type BeyondPaperV27,
} from "./schemas/bypp.v27.schema";
export {
  BeyondPaperV28Schema,
  type BeyondPaperV28,
} from "./schemas/bypp.v28.schema";
export {
  BeyondPaperV29Schema,
  type BeyondPaperV29,
} from "./schemas/bypp.v29.schema";
export {
  BeyondPaperV30Schema,
  type BeyondPaperV30,
} from "./schemas/bypp.v30.schema";
export {
  BeyondPaperV31Schema,
  type BeyondPaperV31,
} from "./schemas/bypp.v31.schema";
export {
  BeyondPaperV32Schema,
  type BeyondPaperV32,
} from "./schemas/bypp.v32.schema";
export {
  BeyondPaperV33Schema,
  type BeyondPaperV33,
} from "./schemas/bypp.v33.schema";
export {
  BeyondPaperV34Schema,
  type BeyondPaperV34,
} from "./schemas/bypp.v34.schema";
export {
  BeyondPaperV35Schema,
  type BeyondPaperV35,
} from "./schemas/bypp.v35.schema";
export {
  BeyondPaperV36Schema,
  type BeyondPaperV36,
} from "./schemas/bypp.v36.schema";
export {
  BeyondPaperV37Schema,
  type BeyondPaperV37,
} from "./schemas/bypp.v37.schema";
export {
  BeyondPaperV38Schema,
  type BeyondPaperV38,
} from "./schemas/bypp.v38.schema";
export {
  BeyondPaperV39Schema,
  type BeyondPaperV39,
} from "./schemas/bypp.v39.schema";
export {
  BeyondPaperV40Schema,
  type BeyondPaperV40,
} from "./schemas/bypp.v40.schema";
export {
  BeyondPaperV41Schema,
  type BeyondPaperV41,
} from "./schemas/bypp.v41.schema";
export {
  BeyondPaperV42Schema,
  type BeyondPaperV42,
} from "./schemas/bypp.v42.schema";
export {
  BeyondPaperV43Schema,
  type BeyondPaperV43,
} from "./schemas/bypp.v43.schema";
export {
  BeyondPaperV44Schema,
  type BeyondPaperV44,
} from "./schemas/bypp.v44.schema";
export {
  BeyondPaperV45Schema,
  type BeyondPaperV45,
} from "./schemas/bypp.v45.schema";
export {
  BeyondPaperV46Schema,
  type BeyondPaperV46,
} from "./schemas/bypp.v46.schema";
export {
  BeyondPaperV47Schema,
  type BeyondPaperV47,
} from "./schemas/bypp.v47.schema";
export {
  BeyondPaperV48Schema,
  type BeyondPaperV48,
} from "./schemas/bypp.v48.schema";
export {
  BeyondPaperV49Schema,
  type BeyondPaperV49,
} from "./schemas/bypp.v49.schema";
export {
  BeyondPaperV50Schema,
  type BeyondPaperV50,
} from "./schemas/bypp.v50.schema";
export {
  BeyondPaperV51Schema,
  type BeyondPaperV51,
} from "./schemas/bypp.v51.schema";

// v18: what a document reads but does not carry.
export {
  RequirementV1Schema,
  RequirementSourceV1Schema,
  ByppFileUrlV1Schema,
  type RequirementV1,
  type RequirementSourceV1,
} from "./models/requirement.v1.schema";
export {
  RequirementV1Schema as RequirementSchema,
  RequirementSourceV1Schema as RequirementSourceSchema,
  ByppFileUrlV1Schema as ByppFileUrlSchema,
  type RequirementV1 as Requirement,
  type RequirementSourceV1 as RequirementSource,
} from "./models/requirement.v1.schema";

// Current aliases for license / attribution types. License and base
// attribution shapes haven't changed in v4 — they stay rooted in v3.
// `ParentAttribution` got renamed in v4 (artifactName → bundleName) so
// the alias now points to v4.
export {
  CcLicenseV3Schema as CcLicenseSchema,
  AttributionV3Schema as AttributionSchema,
  type CcLicenseV3 as CcLicense,
  type AttributionV3 as Attribution,
} from "./schemas/bypp.v3.schema";
export {
  ParentAttributionV4Schema as ParentAttributionSchema,
  type ParentAttributionV4 as ParentAttribution,
} from "./schemas/bypp.v4.schema";

// Migrations
export {
  migrate,
  MIGRATIONS,
  DOWN_MIGRATIONS,
  SCHEMA_BY_VERSION,
  type Migrator,
} from "./migrations";

// Branded UID types
export type {
  EntityUid,
  PageUid,
  ChunkUid,
  DatasetUid,
  VariableUid,
  WidgetUid,
  RandomTableUid,
  RandomTableRowUid,
  TagUid,
  TagCategoryUid,
  SceneUid,
  SceneMapUid,
  SceneBackgroundUid,
  AssetUid,
  DialectUid,
  SheetUid,
  VariableChoiceUid,
  DataTableUid,
  DataTableRowUid,
  DataTableColumnUid,
  EntitySpawnUid,
  EntitySubtypeUid,
  EntityModeUid,
} from "./uid";

// Branded UID Zod schemas (runtime validators)
export {
  EntityUidSchema,
  PageUidSchema,
  ChunkUidSchema,
  DatasetUidSchema,
  VariableUidSchema,
  WidgetUidSchema,
  RandomTableUidSchema,
  RandomTableRowUidSchema,
  TagUidSchema,
  TagCategoryUidSchema,
  SceneUidSchema,
  SceneMapUidSchema,
  SceneBackgroundUidSchema,
  AssetUidSchema,
  DialectUidSchema,
  SheetUidSchema,
  VariableChoiceUidSchema,
  DataTableUidSchema,
  DataTableRowUidSchema,
  DataTableColumnUidSchema,
  EntitySpawnUidSchema,
  EntitySubtypeUidSchema,
  EntityModeUidSchema,
} from "./uid";

// ─── Versioned sub-schemas ──────────────────────────────────────────
// Migration authors and any consumer that needs to validate against a
// specific version's shape import these directly. The "current" aliases
// further down re-export the latest of each as `XSchema` / `type X`.

// Mixins (v1)
export { WithArchiveV1Schema } from "./mixins/with-archive.v1.schema";
export { WithAreaV1Schema } from "./mixins/with-area.v1.schema";
export { WithAssetsV1Schema } from "./mixins/with-assets.v1.schema";
export { WithAudioUrlsV1Schema } from "./mixins/with-audio-urls.v1.schema";
export {
  WithDataV1Schema,
  VariableDataValueV1Schema,
  VariablesDataRecordV1Schema,
} from "./mixins/with-data.v1.schema";
export { WithImagesUrlsV1Schema } from "./mixins/with-images-urls.v1.schema";
export { WithNameV1Schema } from "./mixins/with-name.v1.schema";
export { WithPagesV1Schema } from "./mixins/with-pages.v1.schema";
export { WithPositionV1Schema } from "./mixins/with-position.v1.schema";
export { WithScenesV1Schema } from "./mixins/with-scenes.v1.schema";
export {
  WithStyleV1Schema,
  StyleV1Schema,
} from "./mixins/with-style.v1.schema";
export {
  WithStyleV2Schema,
  StyleV2Schema,
  WidgetBackgroundV6Schema,
  ObjectFitV6Schema,
  type StyleV2,
  type WidgetBackgroundV6,
  type ObjectFitV6,
} from "./mixins/with-style.v2.schema";
export {
  WithStyleV3Schema,
  StyleV3Schema,
  type StyleV3,
} from "./mixins/with-style.v3.schema";
export {
  WithStyleV4Schema,
  StyleV4Schema,
  type StyleV4,
} from "./mixins/with-style.v4.schema";
export {
  WithStyleV5Schema,
  StyleV5Schema,
  type StyleV5,
} from "./mixins/with-style.v5.schema";
export {
  WithStyleV6Schema,
  StyleV6Schema,
  SidesV6Schema,
  type StyleV6,
  type SidesV6,
} from "./mixins/with-style.v6.schema";
export {
  WithVideoUrlsV1Schema,
  ImageDimensionsV1Schema,
  type ImageDimensionsV1,
} from "./mixins/with-video-urls.v1.schema";
export {
  WithCreditV1Schema,
  CreditV1Schema,
  type WithCreditV1,
  type CreditV1,
} from "./mixins/with-credit.v1.schema";
export {
  WithIconV1Schema,
  type WithIconV1,
} from "./mixins/with-icon.v1.schema";

// Mixins (v2)
export {
  TranslatableTextV2Schema,
  type TranslatableTextV2,
} from "./mixins/translatable-text.v2.schema";
export { WithLocalizedNameV2Schema } from "./mixins/with-localized-name.v2.schema";
export { WithArchiveV2Schema } from "./mixins/with-archive.v2.schema";
export { WithPagesV2Schema } from "./mixins/with-pages.v2.schema";
export { WithScenesV2Schema } from "./mixins/with-scenes.v2.schema";
export { WithImagesUrlsV2Schema } from "./mixins/with-images-urls.v2.schema";
export { WithVideoUrlsV2Schema } from "./mixins/with-video-urls.v2.schema";

// Mixins (v3)
export { WithImagesUrlsV3Schema } from "./mixins/with-images-urls.v3.schema";
export {
  WithAudioUrlsV2Schema,
  KNOWN_AUDIO_EXTS,
  type KnownAudioExt,
} from "./mixins/with-audio-urls.v2.schema";

// Models (v1)
export {
  AssetV1Schema,
  AssetBaseV1Schema,
  ImageAssetV1Schema,
  VideoAssetV1Schema,
  AudioAssetV1Schema,
  AudioExternalAssetV1Schema,
  EntityAssetV1Schema,
  type AssetV1,
  type AssetBaseV1,
  type ImageAssetV1,
  type VideoAssetV1,
  type AudioAssetV1,
  type AudioExternalAssetV1,
  type EntityAssetV1,
} from "./models/asset.v1.schema";

export {
  ChunkV1Schema,
  ChunkBaseV1Schema,
  ChunkTextV1Schema,
  ChunkTextProxyV1Schema,
  ChunkGalleryV1Schema,
  ChunkRandomV1Schema,
  ChunkBlockStyleV1Schema,
  ChunkHeadingModeV1Schema,
  ChunkHeadingLevelV1Schema,
  type ChunkV1,
  type ChunkBaseV1,
  type ChunkTextV1,
  type ChunkTextProxyV1,
  type ChunkGalleryV1,
  type ChunkRandomV1,
  type ChunkBlockStyleV1,
  type ChunkHeadingModeV1,
  type ChunkHeadingLevelV1,
} from "./models/chunk.v1.schema";

export {
  DatasetV1Schema,
  DatasetTargetV1Schema,
  type DatasetV1,
} from "./models/dataset.v1.schema";

export {
  DialectV1Schema,
  DialectFontV1Schema,
  type DialectV1,
  type DialectFontV1,
} from "./models/dialect.v1.schema";

export {
  EntityV1Schema,
  EntityBaseV1Schema,
  CharacterEntityV1Schema,
  CreatureEntityV1Schema,
  GroupEntityV1Schema,
  PlaceEntityV1Schema,
  ItemEntityV1Schema,
  NoteEntityV1Schema,
  AbilityEntityV1Schema,
  StoryEntityV1Schema,
  EventEntityV1Schema,
  GroupRankV1Schema,
  GroupRankCharacterV1Schema,
  EntityTypeV1Schema,
  type EntityV1,
  type EntityTypeV1,
  type EntityBaseV1,
  type CharacterEntityV1,
  type CreatureEntityV1,
  type GroupEntityV1,
  type PlaceEntityV1,
  type GroupRankV1,
  type GroupRankCharacterV1,
} from "./models/entity.v1.schema";

export {
  PageV1Schema,
  PageStandardV1Schema,
  PageEntityV1Schema,
  type PageV1,
  type PageStandardV1,
  type PageEntityV1,
} from "./models/page.v1.schema";

export {
  RandomTableV1Schema,
  RandomTableRowV1Schema,
  type RandomTableV1,
  type RandomTableRowV1,
} from "./models/random-table.v1.schema";

export {
  SceneV1Schema,
  SceneGameModeV1Schema,
  type SceneV1,
  type SceneGameModeV1,
} from "./models/scene.v1.schema";

export {
  SceneBackgroundV1Schema,
  SceneBackgroundBaseV1Schema,
  CustomImageSceneBackgroundV1Schema,
  CustomVideoSceneBackgroundV1Schema,
  type SceneBackgroundV1,
  type SceneBackgroundBaseV1,
  type CustomImageSceneBackgroundV1,
  type CustomVideoSceneBackgroundV1,
} from "./models/scene-background.v1.schema";

export {
  SceneMapV1Schema,
  SceneMapBaseV1Schema,
  CustomImageSceneMapV1Schema,
  CustomVideoSceneMapV1Schema,
  Dd2VttSceneMapV1Schema,
  GridDataV1Schema,
  type SceneMapV1,
  type SceneMapBaseV1,
  type CustomImageSceneMapV1,
  type CustomVideoSceneMapV1,
  type Dd2VttSceneMapV1,
  type GridDataV1,
} from "./models/scene-map.v1.schema";

export { TagV1Schema, type TagV1 } from "./models/tag.v1.schema";

export {
  TagCategoryV1Schema,
  type TagCategoryV1,
} from "./models/tag-category.v1.schema";

export {
  VariableV1Schema,
  VariableBaseV1Schema,
  NumberVariableV1Schema,
  TextVariableV1Schema,
  BooleanVariableV1Schema,
  ChoiceVariableV1Schema,
  FormulaVariableV1Schema,
  RollVariableV1Schema,
  ChoiceOptionV1Schema,
  ActionVisualV1Schema,
  IconCompoV1Schema,
  IconCompoSlotConfigV1Schema,
  type VariableV1,
  type VariableBaseV1,
  type NumberVariableV1,
  type TextVariableV1,
  type BooleanVariableV1,
  type ChoiceVariableV1,
  type FormulaVariableV1,
  type RollVariableV1,
  type ChoiceOptionV1,
  type ActionVisualV1,
  type IconCompoV1,
  type IconCompoSlotConfigV1,
} from "./models/variable.v1.schema";

export {
  WidgetV1Schema,
  WidgetBaseV1Schema,
  WidgetEmptyV1Schema,
  WidgetBigNumberV1Schema,
  WidgetPlainTextV1Schema,
  WidgetToggleV1Schema,
  WidgetBulletListV1Schema,
  WidgetInlineListV1Schema,
  WidgetPipsV1Schema,
  WidgetBarV1Schema,
  BarOrientationV1Schema,
  type WidgetV1,
  type WidgetBaseV1,
  type WidgetEmptyV1,
  type WidgetBigNumberV1,
  type WidgetPlainTextV1,
  type WidgetToggleV1,
  type WidgetBulletListV1,
  type WidgetInlineListV1,
  type WidgetPipsV1,
  type WidgetBarV1,
  type BarOrientationV1,
} from "./models/widget.v1.schema";

// Models (v5) — entity image renditions (single source of truth for the
// `entityImage` widget's `formatSlug`).
export {
  ENTITY_IMAGE_RENDITIONS,
  EntityImageFormatV5Schema,
  type EntityImageFormatV5,
} from "./models/entity-image-format.v5.schema";

// Models (v5) — widget union extended with the `entityImage` variant.
export {
  WidgetV5Schema,
  WidgetEntityImageV5Schema,
  EntityImageObjectFitV5Schema,
  type WidgetV5,
  type WidgetEntityImageV5,
  type EntityImageObjectFitV5,
} from "./models/widget.v5.schema";

// Models (v2)
export {
  VariableV2Schema,
  DataTableRefVariableV2Schema,
  DataTableLookupVariableV2Schema,
  type VariableV2,
  type DataTableRefVariableV2,
  type DataTableLookupVariableV2,
} from "./models/variable.v2.schema";

// Models (v5) — variable union extended with the `image` variant.
export {
  VariableV5Schema,
  ImageVariableV5Schema,
  type VariableV5,
  type ImageVariableV5,
} from "./models/variable.v5.schema";

// Models (v6) — variable union extended with `dataTableDirectLookup`.
export {
  VariableV6Schema,
  DataTableDirectLookupVariableV6Schema,
  type VariableV6,
  type DataTableDirectLookupVariableV6,
} from "./models/variable.v6.schema";

// Models (v8) — every variable variant re-declared with the optional `icon`
// merged in. The union changed with them.
export {
  VariableBaseV8Schema,
  NumberVariableV8Schema,
  TextVariableV8Schema,
  BooleanVariableV8Schema,
  ChoiceVariableV8Schema,
  FormulaVariableV8Schema,
  RollVariableV8Schema,
  ImageVariableV8Schema,
  DataTableRefVariableV8Schema,
  DataTableLookupVariableV8Schema,
  DataTableDirectLookupVariableV8Schema,
  type VariableBaseV8,
  type NumberVariableV8,
  type TextVariableV8,
  type BooleanVariableV8,
  type ChoiceVariableV8,
  type FormulaVariableV8,
  type RollVariableV8,
  type ImageVariableV8,
  type DataTableRefVariableV8,
  type DataTableLookupVariableV8,
  type DataTableDirectLookupVariableV8,
} from "./models/variable.v8.schema";

// Models (v9) — variable union extended with `entityRef` and `entityLookup`:
// one entity pointing at others, and a value read across those links.
export {
  VariableV9Schema,
  EntityRefVariableV9Schema,
  EntityLookupVariableV9Schema,
  type VariableV9,
  type EntityRefVariableV9,
  type EntityLookupVariableV9,
} from "./models/variable.v9.schema";

// Models (v10) — the `roll` variant gains what to do after its dice: the
// attributes it sets and the message it posts.
export {
  VariableV10Schema,
  RollVariableV10Schema,
  ActionSectionsV26Schema,
  ActionRollV26Schema,
  VariableUpdateV26Schema,
  type VariableV10,
  type RollVariableV10,
  type ActionSectionsV26,
  type ActionRollV26,
  type VariableUpdateV26,
} from "./models/variable.v10.schema";

// Models (v11) — a variable's `label` and a choice option's `label` become
// locale-keyed; the option shape is shared with the data-table choice column.
export {
  VariableV11Schema,
  VariableLabelV27Schema,
  ChoiceOptionV27Schema,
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
  type VariableV11,
  type ChoiceOptionV27,
  type NumberVariableV11,
  type TextVariableV11,
  type BooleanVariableV11,
  type ChoiceVariableV11,
  type FormulaVariableV11,
  type RollVariableV11,
  type DataTableRefVariableV11,
  type DataTableLookupVariableV11,
  type ImageVariableV11,
  type DataTableDirectLookupVariableV11,
  type EntityRefVariableV11,
  type EntityLookupVariableV11,
} from "./models/variable.v11.schema";

// Models (v12) — `entitySpawnRef`, the variable holding entity spawns.
export {
  VariableV12Schema,
  EntitySpawnRefVariableV12Schema,
  type VariableV12,
  type EntitySpawnRefVariableV12,
} from "./models/variable.v12.schema";

export {
  EntitySpawnV1Schema,
  type EntitySpawnV1,
} from "./models/entity-spawn.v1.schema";

// Models (v31) — a number's `maxVariable`; a spawn borne by a spawn, and its
// modes; an entity's modes, item kind and synonyms; the reserved variables.
export {
  VariableV13Schema,
  NumberVariableV13Schema,
  type VariableV13,
  type NumberVariableV13,
} from "./models/variable.v13.schema";
export {
  EntitySpawnV2Schema,
  SpawnOwnerV2Schema,
  type EntitySpawnV2,
  type SpawnOwnerV2,
} from "./models/entity-spawn.v2.schema";
export {
  EntityModeV31Schema,
  StackOrderEntryV31Schema,
  type EntityModeV31,
  type StackOrderEntryV31,
} from "./models/entity-mode.v31.schema";
export {
  EntityShortcutV31Schema,
  EntityShortcutRowV31Schema,
  ShortcutActionFromV31Schema,
  type EntityShortcutV31,
  type EntityShortcutRowV31,
  type ShortcutActionFromV31,
} from "./models/entity-shortcut.v31.schema";
export {
  SystemVariableUidV31Schema,
  type SystemVariableUidV31,
} from "./models/system-variable.v31.schema";
export {
  EntityV8Schema,
  EntityBaseV8Schema,
  ItemKindV31Schema,
  CharacterEntityV8Schema,
  CreatureEntityV8Schema,
  GroupEntityV8Schema,
  PlaceEntityV8Schema,
  ItemEntityV8Schema,
  NoteEntityV8Schema,
  AbilityEntityV8Schema,
  StoryEntityV8Schema,
  EventEntityV8Schema,
  type EntityV8,
  type EntityBaseV8,
  type ItemKindV31,
  type CharacterEntityV8,
  type CreatureEntityV8,
  type GroupEntityV8,
  type PlaceEntityV8,
} from "./models/entity.v8.schema";
export {
  EntityActionV3Schema,
  type EntityActionV3,
} from "./models/entity-action.v3.schema";
export { DatasetV4Schema, type DatasetV4 } from "./models/dataset.v4.schema";
export { SheetV8Schema, type SheetV8 } from "./models/sheet.v8.schema";
export {
  WidgetV14Schema,
  WidgetEntityGridV14Schema,
  type WidgetV14,
  type WidgetEntityGridV14,
} from "./models/widget.v14.schema";

// Models (v32) — pips along a curve.
export {
  WidgetV15Schema,
  WidgetPipsV15Schema,
  PipsLayoutV15Schema,
  type WidgetV15,
  type WidgetPipsV15,
  type PipsLayoutV15,
} from "./models/widget.v15.schema";

export {
  DataTableV4Schema,
  DataTableColumnV4Schema,
  DataTableColumnChoiceV4Schema,
  type DataTableV4,
  type DataTableColumnV4,
  type DataTableColumnChoiceV4,
} from "./models/data-table.v4.schema";

export { SheetV2Schema, type SheetV2 } from "./models/sheet.v2.schema";

export {
  DataTableV2Schema,
  DataTableColumnV2Schema,
  DataTableColumnNumberV2Schema,
  DataTableColumnTextV2Schema,
  DataTableColumnBooleanV2Schema,
  DataTableColumnChoiceV2Schema,
  DataTableColumnIconV2Schema,
  DataTableColumnTranslatableTextV2Schema,
  DataTableColumnDataTableRefV2Schema,
  DataTableColumnDataTableLookupV2Schema,
  DataTableRowV2Schema,
  DataTableCellValueV2Schema,
  type DataTableV2,
  type DataTableColumnV2,
  type DataTableColumnNumberV2,
  type DataTableColumnTextV2,
  type DataTableColumnBooleanV2,
  type DataTableColumnChoiceV2,
  type DataTableColumnIconV2,
  type DataTableColumnTranslatableTextV2,
  type DataTableColumnDataTableRefV2,
  type DataTableColumnDataTableLookupV2,
  type DataTableRowV2,
  type DataTableCellValueV2,
} from "./models/data-table.v2.schema";

export {
  EntityV2Schema,
  EntityBaseV2Schema,
  CharacterEntityV2Schema,
  CreatureEntityV2Schema,
  GroupEntityV2Schema,
  PlaceEntityV2Schema,
  ItemEntityV2Schema,
  NoteEntityV2Schema,
  AbilityEntityV2Schema,
  StoryEntityV2Schema,
  EventEntityV2Schema,
  EntityTypeV2Schema,
  type EntityV2,
  type EntityTypeV2,
  type EntityBaseV2,
  type CharacterEntityV2,
  type CreatureEntityV2,
  type GroupEntityV2,
  type PlaceEntityV2,
} from "./models/entity.v2.schema";

export {
  ChunkV2Schema,
  ChunkBaseV2Schema,
  ChunkTextV2Schema,
  ChunkTextProxyV2Schema,
  ChunkGalleryV2Schema,
  ChunkRandomV2Schema,
  type ChunkV2,
  type ChunkBaseV2,
  type ChunkTextV2,
  type ChunkTextProxyV2,
  type ChunkGalleryV2,
  type ChunkRandomV2,
} from "./models/chunk.v2.schema";

export {
  ChunkV11Schema,
  ChunkTextV11Schema,
  type ChunkV11,
  type ChunkTextV11,
} from "./models/chunk.v11.schema";
export {
  ChunkV12Schema,
  ChunkMarkdownV12Schema,
  type ChunkV12,
  type ChunkMarkdownV12,
} from "./models/chunk.v12.schema";

export {
  DatasetV2Schema,
  DatasetTargetV2Schema,
  type DatasetV2,
} from "./models/dataset.v2.schema";

export { DatasetV3Schema, type DatasetV3 } from "./models/dataset.v3.schema";

export {
  DialectV2Schema,
  DialectFontV2Schema,
  type DialectV2,
  type DialectFontV2,
} from "./models/dialect.v2.schema";

export { DialectV3Schema, type DialectV3 } from "./models/dialect.v3.schema";

export {
  RandomTableV2Schema,
  RandomTableRowV2Schema,
  type RandomTableV2,
  type RandomTableRowV2,
} from "./models/random-table.v2.schema";

export {
  RandomTableV7Schema,
  RandomTableRowV7Schema,
  type RandomTableV7,
  type RandomTableRowV7,
} from "./models/random-table.v7.schema";

export { TagV2Schema, type TagV2 } from "./models/tag.v2.schema";
export { TagV3Schema, type TagV3 } from "./models/tag.v3.schema";
export {
  TagCategoryV2Schema,
  type TagCategoryV2,
} from "./models/tag-category.v2.schema";

export { SceneV2Schema, type SceneV2 } from "./models/scene.v2.schema";

export {
  SceneBackgroundV2Schema,
  SceneBackgroundBaseV2Schema,
  CustomImageSceneBackgroundV2Schema,
  CustomVideoSceneBackgroundV2Schema,
  type SceneBackgroundV2,
  type SceneBackgroundBaseV2,
  type CustomImageSceneBackgroundV2,
  type CustomVideoSceneBackgroundV2,
} from "./models/scene-background.v2.schema";

export {
  SceneMapV2Schema,
  SceneMapBaseV2Schema,
  CustomImageSceneMapV2Schema,
  CustomVideoSceneMapV2Schema,
  KNOWN_VTT_SOURCE_FORMATS,
  type SceneMapV2,
  type SceneMapBaseV2,
  type CustomImageSceneMapV2,
  type CustomVideoSceneMapV2,
  type KnownVttSourceFormat,
} from "./models/scene-map.v2.schema";

export {
  AssetV2Schema,
  AssetBaseV2Schema,
  ImageAssetV2Schema,
  VideoAssetV2Schema,
  AudioAssetV2Schema,
  AudioExternalAssetV2Schema,
  EntityAssetV2Schema,
  KNOWN_EXTERNAL_AUDIO_PROVIDERS,
  type AssetV2,
  type AssetBaseV2,
  type ImageAssetV2,
  type VideoAssetV2,
  type AudioAssetV2,
  type AudioExternalAssetV2,
  type EntityAssetV2,
  type KnownExternalAudioProvider,
} from "./models/asset.v2.schema";

// Models (v3)
export { SheetV3Schema, type SheetV3 } from "./models/sheet.v3.schema";

export {
  DataTableV3Schema,
  DataTableRowV3Schema,
  type DataTableV3,
  type DataTableRowV3,
} from "./models/data-table.v3.schema";

// Models (v10 image `dimensions`) — image-bearing models forked to carry the
// original image's pixel dimensions (see `with-images-urls.v3.schema`).
export { SheetV6Schema, type SheetV6 } from "./models/sheet.v6.schema";

export {
  EntityV3Schema,
  EntityBaseV3Schema,
  CharacterEntityV3Schema,
  CreatureEntityV3Schema,
  GroupEntityV3Schema,
  PlaceEntityV3Schema,
  ItemEntityV3Schema,
  NoteEntityV3Schema,
  AbilityEntityV3Schema,
  StoryEntityV3Schema,
  EventEntityV3Schema,
  EntityTypeV3Schema,
  type EntityV3,
  type EntityBaseV3,
  type CharacterEntityV3,
  type CreatureEntityV3,
  type GroupEntityV3,
  type PlaceEntityV3,
  type EntityTypeV3,
} from "./models/entity.v3.schema";

export {
  SceneMapV3Schema,
  CustomImageSceneMapV3Schema,
  CustomVideoSceneMapV3Schema,
  type SceneMapV3,
  type CustomImageSceneMapV3,
  type CustomVideoSceneMapV3,
} from "./models/scene-map.v3.schema";

export {
  SceneBackgroundV3Schema,
  CustomImageSceneBackgroundV3Schema,
  CustomVideoSceneBackgroundV3Schema,
  type SceneBackgroundV3,
  type CustomImageSceneBackgroundV3,
  type CustomVideoSceneBackgroundV3,
} from "./models/scene-background.v3.schema";

// Model (v14) — the bundle's own cover image.
export {
  BundleImageV14Schema,
  type BundleImageV14,
} from "./models/bundle-image.v14.schema";

// Model (v29) — everyone else who worked on the bundle.
export {
  BundleCreditV29Schema,
  type BundleCreditV29,
} from "./models/bundle-credit.v29.schema";

// Models (v13 per-file `credit`) — every media-bearing model forked to carry
// an optional `credit` block (see `with-credit.v1.schema`).
export {
  AssetV3Schema,
  AssetBaseV3Schema,
  ImageAssetV3Schema,
  VideoAssetV3Schema,
  AudioAssetV3Schema,
  AudioExternalAssetV3Schema,
  EntityAssetV3Schema,
  type AssetV3,
  type AssetBaseV3,
  type ImageAssetV3,
  type VideoAssetV3,
  type AudioAssetV3,
  type AudioExternalAssetV3,
  type EntityAssetV3,
} from "./models/asset.v3.schema";

export {
  EntityV4Schema,
  EntityBaseV4Schema,
  CharacterEntityV4Schema,
  CreatureEntityV4Schema,
  GroupEntityV4Schema,
  PlaceEntityV4Schema,
  ItemEntityV4Schema,
  NoteEntityV4Schema,
  AbilityEntityV4Schema,
  StoryEntityV4Schema,
  EventEntityV4Schema,
  EntityTypeV4Schema,
  type EntityV4,
  type EntityBaseV4,
  type CharacterEntityV4,
  type CreatureEntityV4,
  type GroupEntityV4,
  type PlaceEntityV4,
  type EntityTypeV4,
} from "./models/entity.v4.schema";

export {
  EntityV5Schema,
  EntityBaseV5Schema,
  CharacterEntityV5Schema,
  CreatureEntityV5Schema,
  GroupEntityV5Schema,
  PlaceEntityV5Schema,
  ItemEntityV5Schema,
  NoteEntityV5Schema,
  AbilityEntityV5Schema,
  StoryEntityV5Schema,
  EventEntityV5Schema,
  EntityTypeV5Schema,
  type EntityV5,
  type EntityBaseV5,
  type CharacterEntityV5,
  type CreatureEntityV5,
  type GroupEntityV5,
  type PlaceEntityV5,
  type EntityTypeV5,
} from "./models/entity.v5.schema";

export {
  EntityActionV1Schema,
  type EntityActionV1,
} from "./models/entity-action.v1.schema";

export {
  EntityV6Schema,
  EntityBaseV6Schema,
  CharacterEntityV6Schema,
  CreatureEntityV6Schema,
  GroupEntityV6Schema,
  PlaceEntityV6Schema,
  ItemEntityV6Schema,
  NoteEntityV6Schema,
  AbilityEntityV6Schema,
  StoryEntityV6Schema,
  EventEntityV6Schema,
  EntityTypeV6Schema,
  type EntityV6,
  type EntityBaseV6,
  type CharacterEntityV6,
  type CreatureEntityV6,
  type GroupEntityV6,
  type PlaceEntityV6,
  type EntityTypeV6,
} from "./models/entity.v6.schema";

export {
  EntityV7Schema,
  EntityBaseV7Schema,
  CharacterEntityV7Schema,
  CreatureEntityV7Schema,
  GroupEntityV7Schema,
  PlaceEntityV7Schema,
  ItemEntityV7Schema,
  NoteEntityV7Schema,
  AbilityEntityV7Schema,
  StoryEntityV7Schema,
  EventEntityV7Schema,
  type EntityV7,
  type EntityBaseV7,
  type CharacterEntityV7,
  type CreatureEntityV7,
  type GroupEntityV7,
  type PlaceEntityV7,
} from "./models/entity.v7.schema";

// Model (v30) — shelves on the entity types.
export {
  EntitySubtypeV30Schema,
  type EntitySubtypeV30,
} from "./models/entity-subtype.v30.schema";

export {
  EntityActionV2Schema,
  type EntityActionV2,
} from "./models/entity-action.v2.schema";

export {
  SceneMapV4Schema,
  CustomImageSceneMapV4Schema,
  CustomVideoSceneMapV4Schema,
  type SceneMapV4,
  type CustomImageSceneMapV4,
  type CustomVideoSceneMapV4,
} from "./models/scene-map.v4.schema";

export {
  SceneBackgroundV4Schema,
  CustomImageSceneBackgroundV4Schema,
  CustomVideoSceneBackgroundV4Schema,
  type SceneBackgroundV4,
  type CustomImageSceneBackgroundV4,
  type CustomVideoSceneBackgroundV4,
} from "./models/scene-background.v4.schema";

// v33: media files credited by reference to an artist, listed once.
export { ArtistV33Schema, type ArtistV33 } from "./models/artist.v33.schema";
export {
  WithArtistCreditV1Schema,
  ArtistCreditV1Schema,
  type WithArtistCreditV1,
  type ArtistCreditV1,
} from "./mixins/with-artist-credit.v1.schema";
export {
  AssetV4Schema,
  AssetBaseV4Schema,
  ImageAssetV4Schema,
  VideoAssetV4Schema,
  AudioAssetV4Schema,
  AudioExternalAssetV4Schema,
  EntityAssetV4Schema,
  type AssetV4,
  type AssetBaseV4,
  type ImageAssetV4,
  type VideoAssetV4,
  type AudioAssetV4,
  type AudioExternalAssetV4,
  type EntityAssetV4,
} from "./models/asset.v4.schema";
export {
  EntityV9Schema,
  EntityBaseV9Schema,
  CharacterEntityV9Schema,
  CreatureEntityV9Schema,
  GroupEntityV9Schema,
  PlaceEntityV9Schema,
  ItemEntityV9Schema,
  NoteEntityV9Schema,
  AbilityEntityV9Schema,
  StoryEntityV9Schema,
  EventEntityV9Schema,
  type EntityV9,
  type EntityBaseV9,
  type CharacterEntityV9,
  type CreatureEntityV9,
  type GroupEntityV9,
  type PlaceEntityV9,
} from "./models/entity.v9.schema";

// v34: an entity's own icon and tint, for when it has no image.
export {
  EntityV10Schema,
  EntityBaseV10Schema,
  CharacterEntityV10Schema,
  CreatureEntityV10Schema,
  GroupEntityV10Schema,
  PlaceEntityV10Schema,
  ItemEntityV10Schema,
  NoteEntityV10Schema,
  AbilityEntityV10Schema,
  StoryEntityV10Schema,
  EventEntityV10Schema,
  type EntityV10,
  type EntityBaseV10,
  type CharacterEntityV10,
  type CreatureEntityV10,
  type GroupEntityV10,
  type PlaceEntityV10,
} from "./models/entity.v10.schema";

// v35: a mode's lines on list attributes, and what each spawn picked.
export {
  EntityV11Schema,
  EntityBaseV11Schema,
  CharacterEntityV11Schema,
  CreatureEntityV11Schema,
  GroupEntityV11Schema,
  PlaceEntityV11Schema,
  ItemEntityV11Schema,
  NoteEntityV11Schema,
  AbilityEntityV11Schema,
  StoryEntityV11Schema,
  EventEntityV11Schema,
  type EntityV11,
  type EntityBaseV11,
  type CharacterEntityV11,
  type CreatureEntityV11,
  type GroupEntityV11,
  type PlaceEntityV11,
} from "./models/entity.v11.schema";
// v39: a character's own modes checked on itself.
export {
  EntityV12Schema,
  CharacterEntityV12Schema,
  type EntityV12,
  type CharacterEntityV12,
} from "./models/entity.v12.schema";
export {
  EntityModeV35Schema,
  ModeListUpdateV35Schema,
  ListOptionV35Schema,
  type EntityModeV35,
  type ModeListUpdateV35,
  type ListOptionV35,
} from "./models/entity-mode.v35.schema";
export {
  EntitySpawnV3Schema,
  type EntitySpawnV3,
} from "./models/entity-spawn.v3.schema";
export { SheetV9Schema, type SheetV9 } from "./models/sheet.v9.schema";
export {
  WidgetV16Schema,
  WidgetPipsV16Schema,
  WidgetActionRollV16Schema,
  WidgetEntityGridV16Schema,
  type WidgetV16,
  type WidgetPipsV16,
  type WidgetActionRollV16,
  type WidgetEntityGridV16,
} from "./models/widget.v16.schema";

// v36: what shows in play — a dataset's lane widgets, a widget's lane, a
// number's and a spawn ref's game display.
export { DatasetV5Schema, type DatasetV5 } from "./models/dataset.v5.schema";
export {
  WidgetV17Schema,
  WidgetLaneV17Schema,
  WidgetPipsV17Schema,
  WidgetActionRollV17Schema,
  WidgetEntityGridV17Schema,
  type WidgetV17,
  type WidgetLaneV17,
  type WidgetPipsV17,
  type WidgetActionRollV17,
  type WidgetEntityGridV17,
} from "./models/widget.v17.schema";
// v40: what a bundle shows in play, its attributes sets; a widget's `slot`;
// a dataset without lanes.
export {
  AttributesSetV40Schema,
  AttributesSetLaneV40Schema,
  type AttributesSetV40,
  type AttributesSetLaneV40,
} from "./models/attributes-set.v40.schema";
export { DatasetV8Schema, type DatasetV8 } from "./models/dataset.v8.schema";
export {
  WidgetV18Schema,
  WidgetSlotV18Schema,
  WidgetPipsV18Schema,
  WidgetActionRollV18Schema,
  WidgetEntityGridV18Schema,
  type WidgetV18,
  type WidgetSlotV18,
  type WidgetPipsV18,
  type WidgetActionRollV18,
  type WidgetEntityGridV18,
} from "./models/widget.v18.schema";

// v41: a number and a formula without `gameDisplay`; a big number's icon.
export {
  VariableV17Schema,
  NumberVariableV17Schema,
  FormulaVariableV17Schema,
  type VariableV17,
  type NumberVariableV17,
  type FormulaVariableV17,
} from "./models/variable.v17.schema";
export {
  WidgetV19Schema,
  WidgetBigNumberV19Schema,
  type WidgetV19,
  type WidgetBigNumberV19,
} from "./models/widget.v19.schema";

// v46: a big number may hide its maximum.
export {
  WidgetV46Schema,
  WidgetBigNumberV46Schema,
  type WidgetV46,
  type WidgetBigNumberV46,
} from "./models/widget.v46.schema";

// v48: an action rolls a random table, a row has a key, a dataset ranks its
// variables.
export {
  ActionTableV48Schema,
  ActionZoneV48Schema,
  ActionOutcomeV48Schema,
  type ActionTableV48,
  type ActionZoneV48,
  type ActionOutcomeV48,
} from "./models/action-outcome.v48.schema";
export {
  VariableV21Schema,
  RollVariableV21Schema,
  ActionSectionsV48Schema,
  type VariableV21,
  type RollVariableV21,
  type ActionSectionsV48,
} from "./models/variable.v21.schema";
export {
  EntityActionV7Schema,
  type EntityActionV7,
} from "./models/entity-action.v7.schema";
export {
  EntityV18Schema,
  EntityBaseV18Schema,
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
  EventEntityV18Schema,
  type EntityV18,
  type EntityBaseV18,
  type CharacterEntityV18,
  type CreatureEntityV18,
  type GroupEntityV18,
  type PlaceEntityV18,
  type ItemEntityV18,
  type NoteEntityV18,
  type AbilityEntityV18,
  type AspectEntityV18,
  type VehicleEntityV18,
  type StoryEntityV18,
  type EventEntityV18,
} from "./models/entity.v18.schema";
export {
  RandomTableV48Schema,
  RandomTableRowV48Schema,
  type RandomTableV48,
  type RandomTableRowV48,
} from "./models/random-table.v48.schema";
export { DatasetV9Schema, type DatasetV9 } from "./models/dataset.v9.schema";

// v47: a countable item may be a currency, and an item a price.
export {
  CurrencyV47Schema,
  ItemKindV47Schema,
  type CurrencyV47,
  type ItemKindV47,
} from "./models/item-kind.v47.schema";
export {
  SystemVariableUidV47Schema,
  type SystemVariableUidV47,
} from "./models/system-variable.v47.schema";
export {
  EntityV17Schema,
  EntityBaseV17Schema,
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
  EventEntityV17Schema,
  type EntityV17,
  type EntityBaseV17,
  type CharacterEntityV17,
  type CreatureEntityV17,
  type GroupEntityV17,
  type PlaceEntityV17,
  type ItemEntityV17,
  type NoteEntityV17,
  type AbilityEntityV17,
  type AspectEntityV17,
  type VehicleEntityV17,
  type StoryEntityV17,
  type EventEntityV17,
} from "./models/entity.v17.schema";

// v51: an action says how many of an item it gives or takes.
export {
  ActionEntityListLineV51Schema,
  ActionZoneV51Schema,
  ActionOutcomeV51Schema,
  type ActionEntityListLineV51,
  type ActionZoneV51,
  type ActionOutcomeV51,
} from "./models/action-outcome.v51.schema";
export {
  VariableV23Schema,
  RollVariableV23Schema,
  ActionSectionsV51Schema,
  type VariableV23,
  type RollVariableV23,
  type ActionSectionsV51,
} from "./models/variable.v23.schema";
export {
  EntityActionV8Schema,
  type EntityActionV8,
} from "./models/entity-action.v8.schema";
export {
  EntityV19Schema,
  EntityBaseV19Schema,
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
  EventEntityV19Schema,
  type EntityV19,
  type EntityBaseV19,
  type CharacterEntityV19,
  type CreatureEntityV19,
  type GroupEntityV19,
  type PlaceEntityV19,
  type ItemEntityV19,
  type NoteEntityV19,
  type AbilityEntityV19,
  type AspectEntityV19,
  type VehicleEntityV19,
  type StoryEntityV19,
  type EventEntityV19,
} from "./models/entity.v19.schema";

// v50: a variable may be hidden from the abilities.
export {
  VariableV22Schema,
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
  EntitySpawnRefVariableV22Schema,
  type VariableV22,
  type NumberVariableV22,
  type TextVariableV22,
  type BooleanVariableV22,
  type ChoiceVariableV22,
  type FormulaVariableV22,
  type RollVariableV22,
  type DataTableRefVariableV22,
  type DataTableLookupVariableV22,
  type ImageVariableV22,
  type DataTableDirectLookupVariableV22,
  type EntityRefVariableV22,
  type EntityLookupVariableV22,
  type EntitySpawnRefVariableV22,
} from "./models/variable.v22.schema";

// v49: a page's data table filters its rows on a number.
export {
  ChunkV49Schema,
  ChunkDataTableV49Schema,
  DataTableConditionV49Schema,
  DataTableNumberConditionV49Schema,
  DataTableComparatorV49Schema,
  type ChunkV49,
  type ChunkDataTableV49,
  type DataTableConditionV49,
  type DataTableNumberConditionV49,
  type DataTableComparatorV49,
} from "./models/chunk.v49.schema";

// v46: a data table shown in a page.
export {
  ChunkV46Schema,
  ChunkDataTableV46Schema,
  DataTableConditionV46Schema,
  type ChunkV46,
  type ChunkDataTableV46,
  type DataTableConditionV46,
} from "./models/chunk.v46.schema";

// v45: an action branches on what it rolled.
export {
  ActionZoneV45Schema,
  ActionOutcomeV45Schema,
  ActionOutcomeKindV45Schema,
  ActionRequirementV45Schema,
  ActionRequirementComparatorV45Schema,
  type ActionZoneV45,
  type ActionOutcomeV45,
  type ActionOutcomeKindV45,
  type ActionRequirementV45,
  type ActionRequirementComparatorV45,
} from "./models/action-outcome.v45.schema";
export {
  VariableV20Schema,
  RollVariableV20Schema,
  ActionSectionsV45Schema,
  type VariableV20,
  type RollVariableV20,
  type ActionSectionsV45,
} from "./models/variable.v20.schema";
export {
  EntityActionV6Schema,
  type EntityActionV6,
} from "./models/entity-action.v6.schema";
export {
  EntityV16Schema,
  EntityBaseV16Schema,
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
  EventEntityV16Schema,
  type EntityV16,
  type EntityBaseV16,
  type CharacterEntityV16,
  type CreatureEntityV16,
  type GroupEntityV16,
  type PlaceEntityV16,
  type ItemEntityV16,
  type NoteEntityV16,
  type AbilityEntityV16,
  type AspectEntityV16,
  type VehicleEntityV16,
  type StoryEntityV16,
  type EventEntityV16,
} from "./models/entity.v16.schema";

// v44: an action asks before it rolls.
export {
  ActionPromptV44Schema,
  ActionPromptOptionV44Schema,
  ActionPromptOptionKeyV44Schema,
  type ActionPromptV44,
  type ActionPromptOptionV44,
} from "./models/action-prompt.v44.schema";
export {
  VariableV19Schema,
  RollVariableV19Schema,
  ActionSectionsV44Schema,
  type VariableV19,
  type RollVariableV19,
  type ActionSectionsV44,
} from "./models/variable.v19.schema";
export {
  EntityActionV5Schema,
  type EntityActionV5,
} from "./models/entity-action.v5.schema";
export {
  EntityV15Schema,
  EntityBaseV15Schema,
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
  EventEntityV15Schema,
  type EntityV15,
  type EntityBaseV15,
  type CharacterEntityV15,
  type CreatureEntityV15,
  type GroupEntityV15,
  type PlaceEntityV15,
  type ItemEntityV15,
  type NoteEntityV15,
  type AbilityEntityV15,
  type AspectEntityV15,
  type VehicleEntityV15,
  type StoryEntityV15,
  type EventEntityV15,
} from "./models/entity.v15.schema";

// v43: aspects, vehicles, and one of a kind.
export {
  EntityV14Schema,
  EntityTypeV14Schema,
  CreatureEntityV14Schema,
  ItemEntityV14Schema,
  AspectEntityV14Schema,
  VehicleEntityV14Schema,
  type EntityV14,
  type EntityTypeV14,
  type CreatureEntityV14,
  type ItemEntityV14,
  type AspectEntityV14,
  type VehicleEntityV14,
} from "./models/entity.v14.schema";
export {
  EntitySubtypeV43Schema,
  type EntitySubtypeV43,
} from "./models/entity-subtype.v43.schema";

// v42: an action gives options and entities.
export {
  VariableV18Schema,
  RollVariableV18Schema,
  ActionSectionsV42Schema,
  ActionListLineV42Schema,
  ActionEntityListLineV42Schema,
  type VariableV18,
  type RollVariableV18,
  type ActionSectionsV42,
  type ActionListLineV42,
  type ActionEntityListLineV42,
} from "./models/variable.v18.schema";
export {
  EntityActionV4Schema,
  type EntityActionV4,
} from "./models/entity-action.v4.schema";
export {
  EntityV13Schema,
  EntityBaseV13Schema,
  CharacterEntityV13Schema,
  CreatureEntityV13Schema,
  GroupEntityV13Schema,
  PlaceEntityV13Schema,
  ItemEntityV13Schema,
  NoteEntityV13Schema,
  AbilityEntityV13Schema,
  StoryEntityV13Schema,
  EventEntityV13Schema,
  type EntityV13,
  type EntityBaseV13,
  type CharacterEntityV13,
  type CreatureEntityV13,
  type GroupEntityV13,
  type PlaceEntityV13,
} from "./models/entity.v13.schema";
export {
  VariableV14Schema,
  NumberVariableV14Schema,
  EntitySpawnRefVariableV14Schema,
  NumberGameDisplayV14Schema,
  FormulaVariableV14Schema,
  FormulaGameDisplayV14Schema,
  SpawnRefGameDisplayV14Schema,
  GameDisplayShapeV14Schema,
  GameDisplayPortraitV14Schema,
  type VariableV14,
  type NumberVariableV14,
  type EntitySpawnRefVariableV14,
  type NumberGameDisplayV14,
  type FormulaVariableV14,
  type FormulaGameDisplayV14,
  type SpawnRefGameDisplayV14,
  type GameDisplayShapeV14,
  type GameDisplayPortraitV14,
} from "./models/variable.v14.schema";

// v37: a dataset's conditions, a number's refresh at each round.
export {
  DatasetV6Schema,
  DatasetConditionV6Schema,
  type DatasetV6,
  type DatasetConditionV6,
} from "./models/dataset.v6.schema";
export {
  VariableV15Schema,
  NumberVariableV15Schema,
  type VariableV15,
  type NumberVariableV15,
} from "./models/variable.v15.schema";

// v38: a dataset's categories; a variable ranked by dataset, its icon gone.
export {
  DatasetV7Schema,
  DatasetCategoryV7Schema,
  type DatasetV7,
  type DatasetCategoryV7,
} from "./models/dataset.v7.schema";
export {
  VariableV16Schema,
  CategoryByDatasetV16Schema,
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
  EntitySpawnRefVariableV16Schema,
  type VariableV16,
  type CategoryByDatasetV16,
  type NumberVariableV16,
  type TextVariableV16,
  type BooleanVariableV16,
  type ChoiceVariableV16,
  type FormulaVariableV16,
  type RollVariableV16,
  type DataTableRefVariableV16,
  type DataTableLookupVariableV16,
  type ImageVariableV16,
  type DataTableDirectLookupVariableV16,
  type EntityRefVariableV16,
  type EntityLookupVariableV16,
  type EntitySpawnRefVariableV16,
} from "./models/variable.v16.schema";
export {
  SceneMapV5Schema,
  CustomImageSceneMapV5Schema,
  CustomVideoSceneMapV5Schema,
  type SceneMapV5,
  type CustomImageSceneMapV5,
  type CustomVideoSceneMapV5,
} from "./models/scene-map.v5.schema";
export {
  SceneBackgroundV5Schema,
  CustomImageSceneBackgroundV5Schema,
  CustomVideoSceneBackgroundV5Schema,
  type SceneBackgroundV5,
  type CustomImageSceneBackgroundV5,
  type CustomVideoSceneBackgroundV5,
} from "./models/scene-background.v5.schema";
export {
  BundleImageV15Schema,
  type BundleImageV15,
} from "./models/bundle-image.v15.schema";

export { SheetV7Schema, type SheetV7 } from "./models/sheet.v7.schema";

export {
  WidgetV9Schema,
  WidgetActionRollV9Schema,
  type WidgetV9,
  type WidgetActionRollV9,
} from "./models/widget.v9.schema";

// Models (v10) — widget union extended with `entityGrid`, the tiles of the
// entities an `entityRef` points at.
export {
  WidgetV10Schema,
  WidgetEntityGridV10Schema,
  type WidgetV10,
  type WidgetEntityGridV10,
} from "./models/widget.v10.schema";

// Models (v11) — the v10 union carrying the v4 style, which adds
// `fontWeight` and `fontStyle`.
export { WidgetV11Schema, type WidgetV11 } from "./models/widget.v11.schema";

// Models (v12) — the v11 union carrying the v5 style, which adds margins, a
// background colour and a text decoration.
export { WidgetV12Schema, type WidgetV12 } from "./models/widget.v12.schema";

// Models (v13) — the v11 union carrying the v6 style, which writes a spacing
// per side in one field.
export { WidgetV13Schema, type WidgetV13 } from "./models/widget.v13.schema";

// Models (v25) — how a document wants its own prose to look: a style per
// element of the content, and a style per tag in the order they are laid.
export {
  ThemeV25Schema,
  ThemeTagStyleV25Schema,
  ThemeStyleV25Schema,
  type ThemeV25,
  type ThemeTagStyleV25,
  type ThemeStyleV25,
} from "./models/theme.v25.schema";

// ─── Current aliases ────────────────────────────────────────────────
// These re-export the latest version of each sub-schema as the plain
// `XSchema` / `type X` consumers expect when they don't care about a
// specific version. Updated whenever a fork bumps a sub-schema.

// Current asset aliases point at v3 — v3 adds the per-file `credit` on every
// variant.
export {
  AssetV4Schema as AssetSchema,
  AssetBaseV4Schema as AssetBaseSchema,
  ImageAssetV4Schema as ImageAssetSchema,
  VideoAssetV4Schema as VideoAssetSchema,
  AudioAssetV4Schema as AudioAssetSchema,
  AudioExternalAssetV4Schema as AudioExternalAssetSchema,
  EntityAssetV4Schema as EntityAssetSchema,
  type AssetV4 as Asset,
  type AssetBaseV4 as AssetBase,
  type ImageAssetV4 as ImageAsset,
  type VideoAssetV4 as VideoAsset,
  type AudioAssetV4 as AudioAsset,
  type AudioExternalAssetV4 as AudioExternalAsset,
  type EntityAssetV4 as EntityAsset,
} from "./models/asset.v4.schema";

export {
  ChunkV49Schema as ChunkSchema,
  ChunkDataTableV49Schema as ChunkDataTableSchema,
  DataTableConditionV49Schema as DataTableConditionSchema,
  DataTableNumberConditionV49Schema as DataTableNumberConditionSchema,
  DataTableComparatorV49Schema as DataTableComparatorSchema,
  type ChunkV49 as Chunk,
  type ChunkDataTableV49 as ChunkDataTable,
  type DataTableConditionV49 as DataTableCondition,
  type DataTableNumberConditionV49 as DataTableNumberCondition,
  type DataTableComparatorV49 as DataTableComparator,
} from "./models/chunk.v49.schema";
export {
  ChunkMarkdownV12Schema as ChunkMarkdownSchema,
  type ChunkMarkdownV12 as ChunkMarkdown,
} from "./models/chunk.v12.schema";
export {
  ChunkTextV11Schema as ChunkTextSchema,
  type ChunkTextV11 as ChunkText,
} from "./models/chunk.v11.schema";

export {
  ChunkBaseV2Schema as ChunkBaseSchema,
  ChunkGalleryV2Schema as ChunkGallerySchema,
  ChunkRandomV2Schema as ChunkRandomSchema,
  type ChunkBaseV2 as ChunkBase,
  type ChunkGalleryV2 as ChunkGallery,
  type ChunkRandomV2 as ChunkRandom,
} from "./models/chunk.v2.schema";

// Chunk style enums unchanged in v2 — keep current aliases on v1.
export {
  ChunkBlockStyleV1Schema as ChunkBlockStyleSchema,
  ChunkHeadingModeV1Schema as ChunkHeadingModeSchema,
  ChunkHeadingLevelV1Schema as ChunkHeadingLevelSchema,
  type ChunkBlockStyleV1 as ChunkBlockStyle,
  type ChunkHeadingModeV1 as ChunkHeadingMode,
  type ChunkHeadingLevelV1 as ChunkHeadingLevel,
} from "./models/chunk.v1.schema";

// Current dataset aliases point at v9 — v7 adds `categories`, v8 drops
// `laneWidgetUids`, v9 adds `variablesOrder`.
export {
  DatasetConditionV6Schema as DatasetConditionSchema,
  type DatasetConditionV6 as DatasetCondition,
} from "./models/dataset.v6.schema";
export { DatasetV9Schema as DatasetSchema, type DatasetV9 as Dataset } from "./models/dataset.v9.schema";
export {
  DatasetCategoryV7Schema as DatasetCategorySchema,
  type DatasetCategoryV7 as DatasetCategory,
} from "./models/dataset.v7.schema";
// What a bundle shows in play (v40).
export {
  AttributesSetV40Schema as AttributesSetSchema,
  AttributesSetLaneV40Schema as AttributesSetLaneSchema,
  type AttributesSetV40 as AttributesSet,
  type AttributesSetLaneV40 as AttributesSetLane,
} from "./models/attributes-set.v40.schema";
export { DatasetTargetV2Schema as DatasetTargetSchema } from "./models/dataset.v2.schema";

// v15 dropped the `font` object for a bare `fontFamily`, so there is no
// current `DialectFont` alias any more — `DialectFontV1`/`V2` stay exported
// above for readers pinned to those versions.
export {
  DialectV3Schema as DialectSchema,
  type DialectV3 as Dialect,
} from "./models/dialect.v3.schema";

// Current entity aliases point at v19 — an entity's own actions may say how
// many they give (v51) or roll a random table (v48); a countable item may be a currency (v47); an entity's own actions may ask before
// they roll (v44); aspects, vehicles and `unique` came in v43.
export {
  EntityV19Schema as EntitySchema,
  EntityBaseV19Schema as EntityBaseSchema,
  CharacterEntityV19Schema as CharacterEntitySchema,
  CreatureEntityV19Schema as CreatureEntitySchema,
  GroupEntityV19Schema as GroupEntitySchema,
  PlaceEntityV19Schema as PlaceEntitySchema,
  ItemEntityV19Schema as ItemEntitySchema,
  NoteEntityV19Schema as NoteEntitySchema,
  AbilityEntityV19Schema as AbilityEntitySchema,
  AspectEntityV19Schema as AspectEntitySchema,
  VehicleEntityV19Schema as VehicleEntitySchema,
  StoryEntityV19Schema as StoryEntitySchema,
  EventEntityV19Schema as EventEntitySchema,
  type EntityV19 as Entity,
  type EntityBaseV19 as EntityBase,
  type CharacterEntityV19 as CharacterEntity,
  type CreatureEntityV19 as CreatureEntity,
  type GroupEntityV19 as GroupEntity,
  type PlaceEntityV19 as PlaceEntity,
  type ItemEntityV19 as ItemEntity,
  type AspectEntityV19 as AspectEntity,
  type VehicleEntityV19 as VehicleEntity,
} from "./models/entity.v19.schema";
export {
  CurrencyV47Schema as CurrencySchema,
  ItemKindV47Schema as ItemKindSchema,
  type CurrencyV47 as Currency,
  type ItemKindV47 as ItemKind,
} from "./models/item-kind.v47.schema";
// The entity types gain `aspect` and `vehicle` in v43.
export {
  EntityTypeV14Schema as EntityTypeSchema,
  type EntityTypeV14 as EntityType,
} from "./models/entity.v14.schema";
export {
  EntitySubtypeV43Schema as EntitySubtypeSchema,
  type EntitySubtypeV43 as EntitySubtype,
} from "./models/entity-subtype.v43.schema";

export {
  EntityActionV8Schema as EntityActionSchema,
  type EntityActionV8 as EntityAction,
} from "./models/entity-action.v8.schema";
export {
  StackOrderEntryV31Schema as StackOrderEntrySchema,
  type StackOrderEntryV31 as StackOrderEntry,
} from "./models/entity-mode.v31.schema";
export {
  EntityModeV35Schema as EntityModeSchema,
  ModeListUpdateV35Schema as ModeListUpdateSchema,
  ListOptionV35Schema as ListOptionSchema,
  type EntityModeV35 as EntityMode,
  type ModeListUpdateV35 as ModeListUpdate,
  type ListOptionV35 as ListOption,
} from "./models/entity-mode.v35.schema";
export {
  EntityShortcutV31Schema as EntityShortcutSchema,
  EntityShortcutRowV31Schema as EntityShortcutRowSchema,
  ShortcutActionFromV31Schema as ShortcutActionFromSchema,
  type EntityShortcutV31 as EntityShortcut,
  type EntityShortcutRowV31 as EntityShortcutRow,
  type ShortcutActionFromV31 as ShortcutActionFrom,
} from "./models/entity-shortcut.v31.schema";
export {
  SystemVariableUidV47Schema as SystemVariableUidSchema,
  type SystemVariableUidV47 as SystemVariableUid,
} from "./models/system-variable.v47.schema";

// Group rank shapes unchanged in v2 — alias still points at v1.
export {
  GroupRankV1Schema as GroupRankSchema,
  GroupRankCharacterV1Schema as GroupRankCharacterSchema,
  type GroupRankV1 as GroupRank,
  type GroupRankCharacterV1 as GroupRankCharacter,
} from "./models/entity.v1.schema";

export {
  PageV1Schema as PageSchema,
  PageStandardV1Schema as PageStandardSchema,
  PageEntityV1Schema as PageEntitySchema,
  type PageV1 as Page,
  type PageStandardV1 as PageStandard,
  type PageEntityV1 as PageEntity,
} from "./models/page.v1.schema";

export {
  RandomTableV48Schema as RandomTableSchema,
  RandomTableRowV48Schema as RandomTableRowSchema,
  type RandomTableV48 as RandomTable,
  type RandomTableRowV48 as RandomTableRow,
} from "./models/random-table.v48.schema";

export {
  SceneV2Schema as SceneSchema,
  type SceneV2 as Scene,
} from "./models/scene.v2.schema";

// Current scene-background aliases point at v4 — v4 adds the per-file
// `credit` on BOTH the image and the video variant.
export {
  SceneBackgroundV5Schema as SceneBackgroundSchema,
  CustomImageSceneBackgroundV5Schema as CustomImageSceneBackgroundSchema,
  CustomVideoSceneBackgroundV5Schema as CustomVideoSceneBackgroundSchema,
  type SceneBackgroundV5 as SceneBackground,
  type CustomImageSceneBackgroundV5 as CustomImageSceneBackground,
  type CustomVideoSceneBackgroundV5 as CustomVideoSceneBackground,
} from "./models/scene-background.v5.schema";

// SceneBackground base is unchanged in v3/v4 (both the image mixin and the
// credit mixin live on the variants, not the base) — alias stays on v2.
export {
  SceneBackgroundBaseV2Schema as SceneBackgroundBaseSchema,
  type SceneBackgroundBaseV2 as SceneBackgroundBase,
} from "./models/scene-background.v2.schema";

// Current scene-map aliases point at v4 — v4 adds the per-file `credit` on
// BOTH the image and the video variant.
export {
  SceneMapV5Schema as SceneMapSchema,
  CustomImageSceneMapV5Schema as CustomImageSceneMapSchema,
  CustomVideoSceneMapV5Schema as CustomVideoSceneMapSchema,
  type SceneMapV5 as SceneMap,
  type CustomImageSceneMapV5 as CustomImageSceneMap,
  type CustomVideoSceneMapV5 as CustomVideoSceneMap,
} from "./models/scene-map.v5.schema";

// SceneMap base is unchanged in v3/v4 (both the image mixin and the credit
// mixin live on the variants, not the base) — alias stays on v2.
export {
  SceneMapBaseV2Schema as SceneMapBaseSchema,
  type SceneMapBaseV2 as SceneMapBase,
} from "./models/scene-map.v2.schema";

// Grid data shape unchanged in v2 — alias kept on v1.
export {
  GridDataV1Schema as GridDataSchema,
  type GridDataV1 as GridData,
} from "./models/scene-map.v1.schema";

// Current tag aliases point at v17: a tag and a category can name an icon.
export {
  TagV3Schema as TagSchema,
  type TagV3 as Tag,
} from "./models/tag.v3.schema";

export {
  TagCategoryV2Schema as TagCategorySchema,
  type TagCategoryV2 as TagCategory,
} from "./models/tag-category.v2.schema";

// Current variable aliases point at v8 — v16 merged the icon mixin into
// every variant, so the base, the union and all ten variants forked at once.
// (v7's `min`/`max`/`step` on the `number` variant and v6's
// `dataTableDirectLookup` are carried forward by that fork, not undone.)
// v36: a number, a formula and an entity spawn ref carry `gameDisplay`.
// v37: a number carries `refresh`.
// v38: every variant loses `icon` and carries `categoryByDataset`.
// v41: a number and a formula lose `gameDisplay`.
// v42: a roll gains `lists` and `entityLists`.
// v44: a roll gains `prompts`.
// v45: a roll gains `zone`, its outcomes.
// v48: a zone gains `table`.
// v50: every variant gains `isHiddenFromAbilities`.
// v51: a roll's lines on entities gain `quantity`.
export {
  VariableV23Schema as VariableSchema,
  RollVariableV23Schema as RollVariableSchema,
  type VariableV23 as Variable,
  type RollVariableV23 as RollVariable,
} from "./models/variable.v23.schema";
export {
  NumberVariableV22Schema as NumberVariableSchema,
  TextVariableV22Schema as TextVariableSchema,
  BooleanVariableV22Schema as BooleanVariableSchema,
  ChoiceVariableV22Schema as ChoiceVariableSchema,
  FormulaVariableV22Schema as FormulaVariableSchema,
  DataTableRefVariableV22Schema as DataTableRefVariableSchema,
  DataTableLookupVariableV22Schema as DataTableLookupVariableSchema,
  ImageVariableV22Schema as ImageVariableSchema,
  DataTableDirectLookupVariableV22Schema as DataTableDirectLookupVariableSchema,
  EntityRefVariableV22Schema as EntityRefVariableSchema,
  EntityLookupVariableV22Schema as EntityLookupVariableSchema,
  EntitySpawnRefVariableV22Schema as EntitySpawnRefVariableSchema,
  type NumberVariableV22 as NumberVariable,
  type TextVariableV22 as TextVariable,
  type BooleanVariableV22 as BooleanVariable,
  type ChoiceVariableV22 as ChoiceVariable,
  type FormulaVariableV22 as FormulaVariable,
  type DataTableRefVariableV22 as DataTableRefVariable,
  type DataTableLookupVariableV22 as DataTableLookupVariable,
  type ImageVariableV22 as ImageVariable,
  type DataTableDirectLookupVariableV22 as DataTableDirectLookupVariable,
  type EntityRefVariableV22 as EntityRefVariable,
  type EntityLookupVariableV22 as EntityLookupVariable,
  type EntitySpawnRefVariableV22 as EntitySpawnRefVariable,
} from "./models/variable.v22.schema";
export {
  CategoryByDatasetV16Schema as CategoryByDatasetSchema,
  type CategoryByDatasetV16 as CategoryByDataset,
} from "./models/variable.v16.schema";
export {
  SpawnRefGameDisplayV14Schema as SpawnRefGameDisplaySchema,
  type SpawnRefGameDisplayV14 as SpawnRefGameDisplay,
} from "./models/variable.v14.schema";
export {
  SpawnOwnerV2Schema as SpawnOwnerSchema,
  type SpawnOwnerV2 as SpawnOwner,
} from "./models/entity-spawn.v2.schema";
export {
  EntitySpawnV3Schema as EntitySpawnSchema,
  type EntitySpawnV3 as EntitySpawn,
} from "./models/entity-spawn.v3.schema";
export {
  ChoiceOptionV27Schema as ChoiceOptionSchema,
  type ChoiceOptionV27 as ChoiceOption,
} from "./models/variable.v11.schema";
export {
  ActionSectionsV51Schema as ActionSectionsSchema,
  type ActionSectionsV51 as ActionSections,
} from "./models/variable.v23.schema";
export {
  ActionEntityListLineV51Schema as ActionEntityListLineSchema,
  ActionZoneV51Schema as ActionZoneSchema,
  ActionOutcomeV51Schema as ActionOutcomeSchema,
  type ActionEntityListLineV51 as ActionEntityListLine,
  type ActionZoneV51 as ActionZone,
  type ActionOutcomeV51 as ActionOutcome,
} from "./models/action-outcome.v51.schema";
export {
  ActionTableV48Schema as ActionTableSchema,
  type ActionTableV48 as ActionTable,
} from "./models/action-outcome.v48.schema";
export {
  ActionOutcomeKindV45Schema as ActionOutcomeKindSchema,
  ActionRequirementV45Schema as ActionRequirementSchema,
  ActionRequirementComparatorV45Schema as ActionRequirementComparatorSchema,
  type ActionOutcomeKindV45 as ActionOutcomeKind,
  type ActionRequirementV45 as ActionRequirement,
  type ActionRequirementComparatorV45 as ActionRequirementComparator,
} from "./models/action-outcome.v45.schema";
export {
  ActionPromptV44Schema as ActionPromptSchema,
  ActionPromptOptionV44Schema as ActionPromptOptionSchema,
  type ActionPromptV44 as ActionPrompt,
  type ActionPromptOptionV44 as ActionPromptOption,
} from "./models/action-prompt.v44.schema";
export {
  ActionListLineV42Schema as ActionListLineSchema,
  type ActionListLineV42 as ActionListLine,
} from "./models/variable.v18.schema";
export {
  ActionRollV26Schema as ActionRollSchema,
  VariableUpdateV26Schema as VariableUpdateSchema,
  type ActionRollV26 as ActionRoll,
  type VariableUpdateV26 as VariableUpdate,
} from "./models/variable.v10.schema";
export {
  VariableV8Schema,
  type VariableV8,
  VariableBaseV8Schema as VariableBaseSchema,
  type VariableBaseV8 as VariableBase,
} from "./models/variable.v8.schema";

// The `number` variant's value domain, introduced in v7 and carried into the
// v8 variant unchanged — exported under its own name for migration authors.
export {
  NumberVariableV2Schema,
  type NumberVariableV2,
  VariableV7Schema,
  type VariableV7,
} from "./models/variable.v7.schema";

// Shapes NESTED inside a variant rather than merged into it: the visual of a
// `roll`. v16 touched the variants, not these, so their current aliases stay
// rooted in v1. The choice option moved to v27 (see above).
export {
  ActionVisualV1Schema as ActionVisualSchema,
  IconCompoV1Schema as IconCompoSchema,
  IconCompoSlotConfigV1Schema as IconCompoSlotConfigSchema,
  type ActionVisualV1 as ActionVisual,
  type IconCompoV1 as IconCompo,
  type IconCompoSlotConfigV1 as IconCompoSlotConfig,
} from "./models/variable.v1.schema";

export {
  WidgetBaseV1Schema as WidgetBaseSchema,
  WidgetEmptyV1Schema as WidgetEmptySchema,
  WidgetPlainTextV1Schema as WidgetPlainTextSchema,
  WidgetToggleV1Schema as WidgetToggleSchema,
  WidgetBulletListV1Schema as WidgetBulletListSchema,
  WidgetInlineListV1Schema as WidgetInlineListSchema,
  WidgetBarV1Schema as WidgetBarSchema,
  BarOrientationV1Schema as BarOrientationSchema,
  type WidgetBaseV1 as WidgetBase,
  type WidgetEmptyV1 as WidgetEmpty,
  type WidgetPlainTextV1 as WidgetPlainText,
  type WidgetToggleV1 as WidgetToggle,
  type WidgetBulletListV1 as WidgetBulletList,
  type WidgetInlineListV1 as WidgetInlineList,
  type WidgetBarV1 as WidgetBar,
  type BarOrientationV1 as BarOrientation,
} from "./models/widget.v1.schema";

// The `wheel` variant is unchanged since v7 — its alias stays on v7.
export {
  WidgetV7Schema,
  type WidgetV7,
  WidgetWheelV7Schema as WidgetWheelSchema,
  type WidgetWheelV7 as WidgetWheel,
} from "./models/widget.v7.schema";

// v8 added the `actionRoll` variant and `actionsVariablesUids` on every
// variant. The actions mixin is unchanged in v9, so its alias stays on v8.
export {
  WidgetV8Schema,
  type WidgetV8,
  WidgetActionRollV8Schema,
  type WidgetActionRollV8,
  WithWidgetActionsV8Schema,
  type WithWidgetActionsV8,
  WithWidgetActionsV8Schema as WithWidgetActionsSchema,
  type WithWidgetActionsV8 as WithWidgetActions,
} from "./models/widget.v8.schema";
// Current widget aliases point at v15 — v15 lets pips follow a curve. The
// entity grid (v14), action roll (v9) and entity-image (v6) variant aliases
// stay where they were last forked.
export {
  PipsLayoutV15Schema as PipsLayoutSchema,
  type PipsLayoutV15 as PipsLayout,
} from "./models/widget.v15.schema";
// v18 shows a widget in play by its `slot`, an attributes set's; `lane` is
// gone.
export {
  WidgetSlotV18Schema as WidgetSlotSchema,
  WidgetPipsV18Schema as WidgetPipsSchema,
  type WidgetSlotV18 as WidgetSlot,
  type WidgetPipsV18 as WidgetPips,
} from "./models/widget.v18.schema";
// v19 (v41): a big number's icon.
export {
  WidgetV46Schema as WidgetSchema,
  WidgetBigNumberV46Schema as WidgetBigNumberSchema,
  type WidgetV46 as Widget,
  type WidgetBigNumberV46 as WidgetBigNumber,
} from "./models/widget.v46.schema";
export {
  WidgetEntityGridV14Schema as WidgetEntityGridSchema,
  type WidgetEntityGridV14 as WidgetEntityGrid,
} from "./models/widget.v14.schema";
export {
  WidgetActionRollV9Schema as WidgetActionRollSchema,
  type WidgetActionRollV9 as WidgetActionRoll,
} from "./models/widget.v9.schema";
export {
  WidgetEntityImageV6Schema as WidgetEntityImageSchema,
  type WidgetEntityImageV6 as WidgetEntityImage,
} from "./models/widget.v6.schema";

// The entity-image `objectFit` enum is unchanged since v5 — kept on v5.
export {
  EntityImageObjectFitV5Schema as EntityImageObjectFitSchema,
  type EntityImageObjectFitV5 as EntityImageObjectFit,
} from "./models/widget.v5.schema";

// Current alias for the entity image rendition enum.
export {
  EntityImageFormatV5Schema as EntityImageFormatSchema,
  type EntityImageFormatV5 as EntityImageFormat,
} from "./models/entity-image-format.v5.schema";

// Raw v5 sheet re-export kept for migration authors.
export { SheetV5Schema, type SheetV5 } from "./models/sheet.v5.schema";

// Current sheet aliases point at v8 — v8 adds `height`. The raw v6 sheet
// (which added the original image's `dimensions`) stays exported above for
// migration authors.
export {
  SheetV9Schema as SheetSchema,
  type SheetV9 as Sheet,
} from "./models/sheet.v9.schema";

export {
  DataTableV4Schema as DataTableSchema,
  DataTableColumnV4Schema as DataTableColumnSchema,
  DataTableColumnChoiceV4Schema as DataTableColumnChoiceSchema,
  type DataTableV4 as DataTable,
  type DataTableColumnV4 as DataTableColumn,
  type DataTableColumnChoiceV4 as DataTableColumnChoice,
} from "./models/data-table.v4.schema";

export {
  DataTableRowV3Schema as DataTableRowSchema,
  type DataTableRowV3 as DataTableRow,
} from "./models/data-table.v3.schema";

// Column-level shapes unchanged from v2.
export {
  DataTableColumnNumberV2Schema as DataTableColumnNumberSchema,
  DataTableColumnTextV2Schema as DataTableColumnTextSchema,
  DataTableColumnBooleanV2Schema as DataTableColumnBooleanSchema,
  DataTableColumnIconV2Schema as DataTableColumnIconSchema,
  DataTableColumnTranslatableTextV2Schema as DataTableColumnTranslatableTextSchema,
  DataTableColumnDataTableRefV2Schema as DataTableColumnDataTableRefSchema,
  DataTableColumnDataTableLookupV2Schema as DataTableColumnDataTableLookupSchema,
  DataTableCellValueV2Schema as DataTableCellValueSchema,
  type DataTableColumnNumberV2 as DataTableColumnNumber,
  type DataTableColumnTextV2 as DataTableColumnText,
  type DataTableColumnBooleanV2 as DataTableColumnBoolean,
  type DataTableColumnIconV2 as DataTableColumnIcon,
  type DataTableColumnTranslatableTextV2 as DataTableColumnTranslatableText,
  type DataTableColumnDataTableRefV2 as DataTableColumnDataTableRef,
  type DataTableColumnDataTableLookupV2 as DataTableColumnDataTableLookup,
  type DataTableCellValueV2 as DataTableCellValue,
} from "./models/data-table.v2.schema";

// Action visual (used by RollVariable)
export { IconCompoSlotConfigV1Schema as ActionVisualIconCompoSlotConfigSchema } from "./models/variable.v1.schema";

// Mixin current aliases
export {
  TranslatableTextV2Schema as TranslatableTextSchema,
  type TranslatableTextV2 as TranslatableText,
} from "./mixins/translatable-text.v2.schema";

export { WithImagesUrlsV2Schema as WithImagesUrlsSchema } from "./mixins/with-images-urls.v2.schema";
export { WithAudioUrlsV2Schema as WithAudioUrlsSchema } from "./mixins/with-audio-urls.v2.schema";
export { WithVideoUrlsV2Schema as WithVideoUrlsSchema } from "./mixins/with-video-urls.v2.schema";
// `ImageDimensions` shape unchanged in v2 — alias kept on v1.
export {
  ImageDimensionsV1Schema as ImageDimensionsSchema,
  type ImageDimensionsV1 as ImageDimensions,
} from "./mixins/with-video-urls.v1.schema";
export { WithArchiveV2Schema as WithArchiveSchema } from "./mixins/with-archive.v2.schema";
export { WithPagesV2Schema as WithPagesSchema } from "./mixins/with-pages.v2.schema";
export { WithScenesV2Schema as WithScenesSchema } from "./mixins/with-scenes.v2.schema";
export {
  WithDataV1Schema as WithDataSchema,
  VariableDataValueV1Schema as VariableDataValueSchema,
  VariablesDataRecordV1Schema as VariablesDataRecordSchema,
} from "./mixins/with-data.v1.schema";
export { WithAssetsV1Schema as WithAssetsSchema } from "./mixins/with-assets.v1.schema";
export { WithAreaV1Schema as WithAreaSchema } from "./mixins/with-area.v1.schema";
export { WithPositionV1Schema as WithPositionSchema } from "./mixins/with-position.v1.schema";
export {
  WidgetBackgroundV6Schema as WidgetBackgroundSchema,
  ObjectFitV6Schema as ObjectFitSchema,
  type WidgetBackgroundV6 as WidgetBackground,
  type ObjectFitV6 as ObjectFit,
} from "./mixins/with-style.v2.schema";
// Current style aliases point at v6 — v6 writes a spacing per side in one
// field, in the CSS shorthand.
export {
  WithStyleV6Schema as WithStyleSchema,
  StyleV6Schema as StyleSchema,
  SidesV6Schema as SidesSchema,
  type StyleV6 as Style,
  type SidesV6 as Sides,
} from "./mixins/with-style.v6.schema";
export {
  WithCreditV1Schema as WithCreditSchema,
  CreditV1Schema as CreditSchema,
  type CreditV1 as Credit,
} from "./mixins/with-credit.v1.schema";
export {
  BundleImageV15Schema as BundleImageSchema,
  type BundleImageV15 as BundleImage,
} from "./models/bundle-image.v15.schema";
export {
  ArtistV33Schema as ArtistSchema,
  type ArtistV33 as Artist,
} from "./models/artist.v33.schema";
export {
  WithArtistCreditV1Schema as WithArtistCreditSchema,
  ArtistCreditV1Schema as ArtistCreditSchema,
  type ArtistCreditV1 as ArtistCredit,
} from "./mixins/with-artist-credit.v1.schema";
export {
  BundleCreditV29Schema as BundleCreditSchema,
  type BundleCreditV29 as BundleCredit,
} from "./models/bundle-credit.v29.schema";
// Current theme aliases point at v25 — the version that introduced it.
export {
  ThemeV25Schema as ThemeSchema,
  ThemeTagStyleV25Schema as ThemeTagStyleSchema,
  ThemeStyleV25Schema as ThemeStyleSchema,
  type ThemeV25 as Theme,
  type ThemeTagStyleV25 as ThemeTagStyle,
  type ThemeStyleV25 as ThemeStyle,
} from "./models/theme.v25.schema";
export { WithNameV1Schema as WithNameSchema } from "./mixins/with-name.v1.schema";
export { WithLocalizedNameV2Schema as WithLocalizedNameSchema } from "./mixins/with-localized-name.v2.schema";

// ─── Bypp-prefixed type aliases ─────────────────────────────────────
// For consumers (like Harpy) that have their own types with the same
// names and want to avoid `import { Entity as ByppEntity }` aliasing.

export type { EntityV19 as ByppEntity } from "./models/entity.v19.schema";
export type { EntityModeV35 as ByppEntityMode } from "./models/entity-mode.v35.schema";
export type { ModeListUpdateV35 as ByppModeListUpdate } from "./models/entity-mode.v35.schema";
export type { StackOrderEntryV31 as ByppStackOrderEntry } from "./models/entity-mode.v31.schema";
export type { ItemKindV47 as ByppItemKind } from "./models/item-kind.v47.schema";
export type { CurrencyV47 as ByppCurrency } from "./models/item-kind.v47.schema";
export type { EntityShortcutRowV31 as ByppEntityShortcutRow } from "./models/entity-shortcut.v31.schema";
export type { EntitySubtypeV43 as ByppEntitySubtype } from "./models/entity-subtype.v43.schema";
export type { EntityBaseV6 as ByppEntityBase } from "./models/entity.v6.schema";
export type { EntityActionV8 as ByppEntityAction } from "./models/entity-action.v8.schema";
export type { ActionListLineV42 as ByppActionListLine } from "./models/variable.v18.schema";
export type { ActionEntityListLineV51 as ByppActionEntityListLine } from "./models/action-outcome.v51.schema";
export type { EntitySpawnV3 as ByppEntitySpawn } from "./models/entity-spawn.v3.schema";
export type { VariableUpdateV26 as ByppVariableUpdate } from "./models/variable.v10.schema";
export type { CharacterEntityV4 as ByppCharacterEntity } from "./models/entity.v4.schema";
export type { CreatureEntityV4 as ByppCreatureEntity } from "./models/entity.v4.schema";
export type { GroupEntityV4 as ByppGroupEntity } from "./models/entity.v4.schema";
export type { PlaceEntityV4 as ByppPlaceEntity } from "./models/entity.v4.schema";
export type { GroupRankV1 as ByppGroupRank } from "./models/entity.v1.schema";
export type { GroupRankCharacterV1 as ByppGroupRankCharacter } from "./models/entity.v1.schema";
export type { PageV1 as ByppPage } from "./models/page.v1.schema";
export type { PageStandardV1 as ByppPageStandard } from "./models/page.v1.schema";
export type { PageEntityV1 as ByppPageEntity } from "./models/page.v1.schema";
export type { ChunkV49 as ByppChunk } from "./models/chunk.v49.schema";
export type { ChunkDataTableV49 as ByppChunkDataTable } from "./models/chunk.v49.schema";
export type { DataTableConditionV49 as ByppDataTableCondition } from "./models/chunk.v49.schema";
export type { DataTableNumberConditionV49 as ByppDataTableNumberCondition } from "./models/chunk.v49.schema";
export type { DataTableComparatorV49 as ByppDataTableComparator } from "./models/chunk.v49.schema";
export type { ChunkMarkdownV12 as ByppChunkMarkdown } from "./models/chunk.v12.schema";
export type { ChunkBaseV2 as ByppChunkBase } from "./models/chunk.v2.schema";
export type { ChunkTextV11 as ByppChunkText } from "./models/chunk.v11.schema";
export type { ChunkGalleryV2 as ByppChunkGallery } from "./models/chunk.v2.schema";
export type { ChunkRandomV2 as ByppChunkRandom } from "./models/chunk.v2.schema";
export type { DatasetV9 as ByppDataset } from "./models/dataset.v9.schema";
export type { AttributesSetV40 as ByppAttributesSet } from "./models/attributes-set.v40.schema";
export type { DatasetCategoryV7 as ByppDatasetCategory } from "./models/dataset.v7.schema";
export type { DatasetConditionV6 as ByppDatasetCondition } from "./models/dataset.v6.schema";
export type { VariableV23 as ByppVariable } from "./models/variable.v23.schema";
export type { ActionTableV48 as ByppActionTable } from "./models/action-outcome.v48.schema";
export type { ActionZoneV51 as ByppActionZone } from "./models/action-outcome.v51.schema";
export type { ActionOutcomeV51 as ByppActionOutcome } from "./models/action-outcome.v51.schema";
export type { ActionPromptV44 as ByppActionPrompt } from "./models/action-prompt.v44.schema";
export type { NumberVariableV22 as ByppNumberVariable } from "./models/variable.v22.schema";
export type { EntitySpawnRefVariableV22 as ByppEntitySpawnRefVariable } from "./models/variable.v22.schema";
export type { SpawnRefGameDisplayV14 as ByppSpawnRefGameDisplay } from "./models/variable.v14.schema";
export type { VariableBaseV8 as ByppVariableBase } from "./models/variable.v8.schema";
export type { WidgetV46 as ByppWidget } from "./models/widget.v46.schema";
export type { WidgetSlotV18 as ByppWidgetSlot } from "./models/widget.v18.schema";
export type { WidgetBaseV1 as ByppWidgetBase } from "./models/widget.v1.schema";
export type { RandomTableV48 as ByppRandomTable } from "./models/random-table.v48.schema";
export type { RandomTableRowV48 as ByppRandomTableRow } from "./models/random-table.v48.schema";
export type { TagV3 as ByppTag } from "./models/tag.v3.schema";
export type { TagCategoryV2 as ByppTagCategory } from "./models/tag-category.v2.schema";
export type { SceneV2 as ByppScene } from "./models/scene.v2.schema";
export type { SceneMapV5 as ByppSceneMap } from "./models/scene-map.v5.schema";
export type { SceneMapBaseV2 as ByppSceneMapBase } from "./models/scene-map.v2.schema";
export type { SceneBackgroundV5 as ByppSceneBackground } from "./models/scene-background.v5.schema";
export type { SceneBackgroundBaseV2 as ByppSceneBackgroundBase } from "./models/scene-background.v2.schema";
export type { AssetV4 as ByppAsset } from "./models/asset.v4.schema";
export type { AssetBaseV4 as ByppAssetBase } from "./models/asset.v4.schema";
export type { DialectV3 as ByppDialect } from "./models/dialect.v3.schema";
export type { SheetV9 as ByppSheet } from "./models/sheet.v9.schema";
export type { DataTableV4 as ByppDataTable } from "./models/data-table.v4.schema";
export type { DataTableColumnV4 as ByppDataTableColumn } from "./models/data-table.v4.schema";
export type { DataTableRowV2 as ByppDataTableRow } from "./models/data-table.v2.schema";
export type { DataTableRefVariableV22 as ByppDataTableRefVariable } from "./models/variable.v22.schema";
export type { DataTableLookupVariableV22 as ByppDataTableLookupVariable } from "./models/variable.v22.schema";
export type { CreditV1 as ByppCredit } from "./mixins/with-credit.v1.schema";
export type { BundleImageV15 as ByppBundleImage } from "./models/bundle-image.v15.schema";
export type { ArtistV33 as ByppArtist } from "./models/artist.v33.schema";
export type { ArtistCreditV1 as ByppArtistCredit } from "./mixins/with-artist-credit.v1.schema";
export type { BundleCreditV29 as ByppBundleCredit } from "./models/bundle-credit.v29.schema";
export type { RequirementV1 as ByppRequirement } from "./models/requirement.v1.schema";
export type { RequirementSourceV1 as ByppRequirementSource } from "./models/requirement.v1.schema";
