/**
 * Frozen entry point for bypp format **v40**, imported as `bypp-format/v40`.
 *
 * It re-exports every v40 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v40
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v40` keeps compiling against v40 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v39` → `bypp-format/v40`) deliberately.
 *
 * The v40 headline is that a bundle shows in play through its attributes
 * sets (`attributesSets[]`), each widget placed by its `slot`; a dataset's
 * lanes are gone.
 *
 * This file MUST NOT be modified once shipped — add `v41.ts` for the next one.
 */

export {
  // Manifest
  BeyondPaperV40Schema as BeyondPaperSchema,
  type BeyondPaperV40 as BeyondPaper,
  // What a document reads but does not carry
  RequirementV1Schema as RequirementSchema,
  RequirementSourceV1Schema as RequirementSourceSchema,
  ByppFileUrlV1Schema as ByppFileUrlSchema,
  // The bundle's own cover
  BundleImageV15Schema as BundleImageSchema,
  type BundleImageV15 as BundleImage,
  // Who made the media files, once each
  ArtistV33Schema as ArtistSchema,
  type ArtistV33 as Artist,
  // Everyone else who worked on the bundle
  BundleCreditV29Schema as BundleCreditSchema,
  type BundleCreditV29 as BundleCredit,
  // How the document wants its own prose to look
  ThemeV25Schema as ThemeSchema,
  ThemeTagStyleV25Schema as ThemeTagStyleSchema,
  ThemeStyleV25Schema as ThemeStyleSchema,
  type ThemeV25 as Theme,
  type ThemeTagStyleV25 as ThemeTagStyle,
  type ThemeStyleV25 as ThemeStyle,
  // Categories — schemas
  WidgetV18Schema as WidgetSchema,
  WidgetSlotV18Schema as WidgetSlotSchema,
  WidgetPipsV18Schema as WidgetPipsSchema,
  PipsLayoutV15Schema as PipsLayoutSchema,
  SheetV9Schema as SheetSchema,
  StyleV6Schema as StyleSchema,
  SidesV6Schema as SidesSchema,
  TagV3Schema as TagSchema,
  TagCategoryV2Schema as TagCategorySchema,
  VariableV16Schema as VariableSchema,
  CategoryByDatasetV16Schema as CategoryByDatasetSchema,
  NumberVariableV16Schema as NumberVariableSchema,
  NumberGameDisplayV14Schema as NumberGameDisplaySchema,
  FormulaGameDisplayV14Schema as FormulaGameDisplaySchema,
  GameDisplayShapeV14Schema as GameDisplayShapeSchema,
  GameDisplayPortraitV14Schema as GameDisplayPortraitSchema,
  EntitySpawnRefVariableV16Schema as EntitySpawnRefVariableSchema,
  SpawnRefGameDisplayV14Schema as SpawnRefGameDisplaySchema,
  ChoiceVariableV16Schema as ChoiceVariableSchema,
  ChoiceOptionV27Schema as ChoiceOptionSchema,
  RollVariableV16Schema as RollVariableSchema,
  ActionSectionsV26Schema as ActionSectionsSchema,
  ActionRollV26Schema as ActionRollSchema,
  VariableUpdateV26Schema as VariableUpdateSchema,
  DialectV3Schema as DialectSchema,
  SceneV2Schema as SceneSchema,
  SceneMapV5Schema as SceneMapSchema,
  SceneBackgroundV5Schema as SceneBackgroundSchema,
  EntityV12Schema as EntitySchema,
  CharacterEntityV12Schema as CharacterEntitySchema,
  EntitySubtypeV30Schema as EntitySubtypeSchema,
  EntitySpawnV3Schema as EntitySpawnSchema,
  SpawnOwnerV2Schema as SpawnOwnerSchema,
  EntityModeV35Schema as EntityModeSchema,
  ModeListUpdateV35Schema as ModeListUpdateSchema,
  ListOptionV35Schema as ListOptionSchema,
  StackOrderEntryV31Schema as StackOrderEntrySchema,
  ItemKindV31Schema as ItemKindSchema,
  EntityShortcutV31Schema as EntityShortcutSchema,
  EntityShortcutRowV31Schema as EntityShortcutRowSchema,
  ShortcutActionFromV31Schema as ShortcutActionFromSchema,
  SystemVariableUidV31Schema as SystemVariableUidSchema,
  EntityActionV3Schema as EntityActionSchema,
  DatasetV8Schema as DatasetSchema,
  AttributesSetV40Schema as AttributesSetSchema,
  AttributesSetLaneV40Schema as AttributesSetLaneSchema,
  DatasetCategoryV7Schema as DatasetCategorySchema,
  DatasetConditionV6Schema as DatasetConditionSchema,
  PageV1Schema as PageSchema,
  AssetV4Schema as AssetSchema,
  RandomTableV7Schema as RandomTableSchema,
  ChunkV12Schema as ChunkSchema,
  ChunkMarkdownV12Schema as ChunkMarkdownSchema,
  DataTableV4Schema as DataTableSchema,
  // A credit written out (the bundle's own `credits[]`), and a file's credit
  // by reference to an artist
  CreditV1Schema as CreditSchema,
  ArtistCreditV1Schema as ArtistCreditSchema,
  WithArtistCreditV1Schema as WithArtistCreditSchema,
  // The icon mixin — on a tag and a category since v17 (on a variable from v16
  // to v37)
  WithIconV1Schema as WithIconSchema,
  // Categories — types
  type WidgetV18 as Widget,
  type WidgetSlotV18 as WidgetSlot,
  type WidgetPipsV18 as WidgetPips,
  type PipsLayoutV15 as PipsLayout,
  type WidgetActionRollV18 as WidgetActionRoll,
  type WidgetEntityGridV18 as WidgetEntityGrid,
  type SheetV9 as Sheet,
  type StyleV6 as Style,
  type SidesV6 as Sides,
  type TagV3 as Tag,
  type TagCategoryV2 as TagCategory,
  type VariableV16 as Variable,
  type CategoryByDatasetV16 as CategoryByDataset,
  type NumberVariableV16 as NumberVariable,
  type NumberGameDisplayV14 as NumberGameDisplay,
  type FormulaGameDisplayV14 as FormulaGameDisplay,
  type GameDisplayShapeV14 as GameDisplayShape,
  type GameDisplayPortraitV14 as GameDisplayPortrait,
  type SpawnRefGameDisplayV14 as SpawnRefGameDisplay,
  type ChoiceVariableV16 as ChoiceVariable,
  type ChoiceOptionV27 as ChoiceOption,
  type RollVariableV16 as RollVariable,
  type ActionSectionsV26 as ActionSections,
  type ActionRollV26 as ActionRoll,
  type VariableUpdateV26 as VariableUpdate,
  type EntityRefVariableV16 as EntityRefVariable,
  type EntityLookupVariableV16 as EntityLookupVariable,
  type EntitySpawnRefVariableV16 as EntitySpawnRefVariable,
  type EntityV12 as Entity,
  type CharacterEntityV12 as CharacterEntity,
  type EntitySubtypeV30 as EntitySubtype,
  type EntitySpawnV3 as EntitySpawn,
  type SpawnOwnerV2 as SpawnOwner,
  type EntityModeV35 as EntityMode,
  type ModeListUpdateV35 as ModeListUpdate,
  type ListOptionV35 as ListOption,
  type StackOrderEntryV31 as StackOrderEntry,
  type ItemKindV31 as ItemKind,
  type EntityShortcutV31 as EntityShortcut,
  type EntityShortcutRowV31 as EntityShortcutRow,
  type ShortcutActionFromV31 as ShortcutActionFrom,
  type SystemVariableUidV31 as SystemVariableUid,
  type EntityTypeV1 as EntityType,
  type EntityActionV3 as EntityAction,
  type DatasetV8 as Dataset,
  type AttributesSetV40 as AttributesSet,
  type AttributesSetLaneV40 as AttributesSetLane,
  type DatasetCategoryV7 as DatasetCategory,
  type DatasetConditionV6 as DatasetCondition,
  type PageV1 as Page,
  type AssetV4 as Asset,
  type ChunkV12 as Chunk,
  type ChunkMarkdownV12 as ChunkMarkdown,
  type DataTableColumnV4 as DataTableColumn,
  type SceneBackgroundV5 as SceneBackground,
  type SceneMapV5 as SceneMap,
  type GridDataV1 as GridData,
  type EntityImageFormatV5 as EntityImageFormat,
  type EntityImageObjectFitV5 as EntityImageObjectFit,
  type ObjectFitV6 as ObjectFit,
  type CreditV1 as Credit,
  type ArtistCreditV1 as ArtistCredit,
  type WithIconV1 as WithIcon,
  type RequirementV1 as Requirement,
  type RequirementSourceV1 as RequirementSource,
  type AttributionV3 as Attribution,
  type CcLicenseV3 as CcLicense,
  type ParentAttributionV4 as ParentAttribution,
} from "./index";

/** The format version this entry point targets. */
export const BYPP_FORMAT_VERSION = 40;
