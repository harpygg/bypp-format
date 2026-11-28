/**
 * Frozen entry point for bypp format **v37**, imported as `bypp-format/v37`.
 *
 * It re-exports every v37 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v37
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v37` keeps compiling against v37 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v36` → `bypp-format/v37`) deliberately.
 *
 * The v37 headline is that a sheet's conditions travel (`datasets[].onlyIf`),
 * and so does what a number does at each round of play
 * (`variables[].refresh`).
 *
 * This file MUST NOT be modified once shipped — add `v38.ts` for the next one.
 */

export {
  // Manifest
  BeyondPaperV37Schema as BeyondPaperSchema,
  type BeyondPaperV37 as BeyondPaper,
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
  WidgetV17Schema as WidgetSchema,
  WidgetLaneV17Schema as WidgetLaneSchema,
  WidgetPipsV17Schema as WidgetPipsSchema,
  PipsLayoutV15Schema as PipsLayoutSchema,
  SheetV9Schema as SheetSchema,
  StyleV6Schema as StyleSchema,
  SidesV6Schema as SidesSchema,
  TagV3Schema as TagSchema,
  TagCategoryV2Schema as TagCategorySchema,
  VariableV15Schema as VariableSchema,
  NumberVariableV15Schema as NumberVariableSchema,
  NumberGameDisplayV14Schema as NumberGameDisplaySchema,
  FormulaGameDisplayV14Schema as FormulaGameDisplaySchema,
  GameDisplayShapeV14Schema as GameDisplayShapeSchema,
  GameDisplayPortraitV14Schema as GameDisplayPortraitSchema,
  EntitySpawnRefVariableV14Schema as EntitySpawnRefVariableSchema,
  SpawnRefGameDisplayV14Schema as SpawnRefGameDisplaySchema,
  ChoiceVariableV11Schema as ChoiceVariableSchema,
  ChoiceOptionV27Schema as ChoiceOptionSchema,
  RollVariableV11Schema as RollVariableSchema,
  ActionSectionsV26Schema as ActionSectionsSchema,
  ActionRollV26Schema as ActionRollSchema,
  VariableUpdateV26Schema as VariableUpdateSchema,
  DialectV3Schema as DialectSchema,
  SceneV2Schema as SceneSchema,
  SceneMapV5Schema as SceneMapSchema,
  SceneBackgroundV5Schema as SceneBackgroundSchema,
  EntityV11Schema as EntitySchema,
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
  DatasetV6Schema as DatasetSchema,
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
  // The icon mixin — on a variable since v16, on a tag and a category since v17
  WithIconV1Schema as WithIconSchema,
  // Categories — types
  type WidgetV17 as Widget,
  type WidgetLaneV17 as WidgetLane,
  type WidgetPipsV17 as WidgetPips,
  type PipsLayoutV15 as PipsLayout,
  type WidgetActionRollV17 as WidgetActionRoll,
  type WidgetEntityGridV17 as WidgetEntityGrid,
  type SheetV9 as Sheet,
  type StyleV6 as Style,
  type SidesV6 as Sides,
  type TagV3 as Tag,
  type TagCategoryV2 as TagCategory,
  type VariableV15 as Variable,
  type NumberVariableV15 as NumberVariable,
  type NumberGameDisplayV14 as NumberGameDisplay,
  type FormulaGameDisplayV14 as FormulaGameDisplay,
  type GameDisplayShapeV14 as GameDisplayShape,
  type GameDisplayPortraitV14 as GameDisplayPortrait,
  type SpawnRefGameDisplayV14 as SpawnRefGameDisplay,
  type ChoiceVariableV11 as ChoiceVariable,
  type ChoiceOptionV27 as ChoiceOption,
  type RollVariableV11 as RollVariable,
  type ActionSectionsV26 as ActionSections,
  type ActionRollV26 as ActionRoll,
  type VariableUpdateV26 as VariableUpdate,
  type EntityRefVariableV11 as EntityRefVariable,
  type EntityLookupVariableV11 as EntityLookupVariable,
  type EntitySpawnRefVariableV14 as EntitySpawnRefVariable,
  type EntityV11 as Entity,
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
  type DatasetV6 as Dataset,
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
export const BYPP_FORMAT_VERSION = 37;
