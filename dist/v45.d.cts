export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-BlaGs4B2.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v45.schema-CqjkTI1O.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.cjs';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-CDD4I7Ac.cjs';
export { C as Credit, a as CreditSchema } from './with-credit.v1.schema-D1l0L-xc.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.cjs';
export { A as ActionRoll, a as ActionRollSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-46SPhmW2.cjs';
export { C as ChoiceOption, c as ChoiceOptionSchema, b as DataTableColumn, o as DataTableSchema } from './data-table.v4.schema-Cfu9Hrl5.cjs';
export { h as EntityShortcut, E as EntityShortcutRow, i as EntityShortcutRowSchema, j as EntityShortcutSchema, I as ItemKind, r as ItemKindSchema, t as ShortcutActionFrom, u as ShortcutActionFromSchema, v as SpawnOwner, w as SpawnOwnerSchema, S as StackOrderEntry, x as StackOrderEntrySchema, z as SystemVariableUid, B as SystemVariableUidSchema } from './entity.v8.schema-DXh3EQsH.cjs';
export { P as PipsLayout, a as PipsLayoutSchema } from './widget.v15.schema-Dvc2Nq4Z.cjs';
export { b as Chunk, C as ChunkMarkdown, a as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-DlZx2Trd.cjs';
export { a as DialectSchema } from './dialect.v3.schema-YmzgmJkH.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-PQnlh-h5.cjs';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-BTY_NaMj.cjs';
export { A as Artist, a as ArtistCredit, b as ArtistCreditSchema, c as ArtistSchema, d as Asset, g as AssetSchema, B as BundleImage, l as BundleImageSchema, S as SceneBackground, x as SceneBackgroundSchema, m as SceneMap, y as SceneMapSchema, n as Sheet, z as SheetSchema, W as WithArtistCreditSchema } from './bundle-image.v15.schema-DIizzuas.cjs';
export { E as EntityMode, b as EntityModeSchema, a as EntitySpawn, c as EntitySpawnSchema, L as ListOption, d as ListOptionSchema, M as ModeListUpdate, e as ModeListUpdateSchema } from './entity-spawn.v3.schema-DnBoBkuX.cjs';
export { A as AttributesSet, a as AttributesSetLane, b as AttributesSetLaneSchema, c as AttributesSetSchema, D as Dataset, d as DatasetSchema, e as WidgetActionRoll, g as WidgetEntityGrid, i as WidgetPips, j as WidgetPipsSchema, W as WidgetSlot, k as WidgetSlotSchema } from './widget.v18.schema-DLzl2i23.cjs';
export { N as NumberVariable, b as NumberVariableSchema } from './variable.v17.schema-Dwb9YxO8.cjs';
export { b as Widget, W as WidgetBigNumber, a as WidgetBigNumberSchema, c as WidgetSchema } from './widget.v19.schema-DwFiasDi.cjs';
export { b as ActionOutcome, e as ActionOutcomeSchema, f as ActionRequirement, i as ActionRequirementSchema, j as ActionSections, k as ActionSectionsSchema, l as ActionZone, m as ActionZoneSchema, n as AspectEntity, o as AspectEntitySchema, C as CharacterEntity, q as CharacterEntitySchema, E as Entity, p as EntityAction, t as EntityActionSchema, w as EntitySchema, I as ItemEntity, B as ItemEntitySchema, R as RollVariable, H as RollVariableSchema, V as Variable, L as VariableSchema, M as VehicleEntity, O as VehicleEntitySchema } from './entity.v16.schema-qKetJLSr.cjs';
export { A as ActionPrompt, a as ActionPromptOption, c as ActionPromptOptionSchema, d as ActionPromptSchema } from './action-prompt.v44.schema-BQS8YZWc.cjs';
export { E as EntitySubtype, c as EntitySubtypeSchema, d as EntityType, e as EntityTypeSchema } from './entity-subtype.v43.schema-C2smrhKN.cjs';
export { A as ActionEntityListLine, a as ActionEntityListLineSchema, b as ActionListLine, c as ActionListLineSchema } from './variable.v18.schema-DTnQ76LU.cjs';
export { S as SpawnRefGameDisplay, k as SpawnRefGameDisplaySchema } from './variable.v14.schema-4F49_MA0.cjs';
export { D as DatasetCondition, a as DatasetConditionSchema } from './dataset.v6.schema-HCSLSCQ8.cjs';
export { C as CategoryByDataset, d as CategoryByDatasetSchema, e as ChoiceVariable, f as ChoiceVariableSchema, c as DatasetCategory, k as DatasetCategorySchema, n as EntityLookupVariable, p as EntityRefVariable, E as EntitySpawnRefVariable, r as EntitySpawnRefVariableSchema } from './variable.v16.schema-CHj82KqN.cjs';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-py6Tnf4r.cjs';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v45**, imported as `bypp-format/v45`.
 *
 * It re-exports every v45 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v45
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v45` keeps compiling against v45 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v45` → `bypp-format/v46`) deliberately.
 *
 * The v45 headline is an action that branches on what it rolled: `zone`.
 *
 * This file MUST NOT be modified once shipped — add `v46.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 45;

export { BYPP_FORMAT_VERSION };
