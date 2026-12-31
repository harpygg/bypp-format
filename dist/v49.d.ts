export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v49.schema-CJNOrCbH.js';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.js';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-BXp0EmHw.js';
export { C as Credit, a as CreditSchema } from './with-credit.v1.schema-D1l0L-xc.js';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.js';
export { A as ActionRoll, a as ActionRollSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-DoSTJjXB.js';
export { C as ChoiceOption, c as ChoiceOptionSchema, b as DataTableColumn, o as DataTableSchema } from './data-table.v4.schema-C1N-WJ1c.js';
export { c as EntityShortcut, E as EntityShortcutRow, d as EntityShortcutRowSchema, e as EntityShortcutSchema, h as ShortcutActionFrom, i as ShortcutActionFromSchema, j as SpawnOwner, k as SpawnOwnerSchema, S as StackOrderEntry, l as StackOrderEntrySchema } from './entity-shortcut.v31.schema-HiCrwysV.js';
export { P as PipsLayout, a as PipsLayoutSchema } from './widget.v15.schema-CEDcKP6D.js';
export { C as ChunkMarkdown, a as ChunkMarkdownSchema } from './chunk.v12.schema-B2vhm35l.js';
export { a as DialectSchema } from './dialect.v3.schema-B7y-H992.js';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-BgmaLHID.js';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-BTY_NaMj.js';
export { A as Artist, a as ArtistCredit, b as ArtistCreditSchema, c as ArtistSchema, d as Asset, g as AssetSchema, B as BundleImage, l as BundleImageSchema, S as SceneBackground, x as SceneBackgroundSchema, m as SceneMap, y as SceneMapSchema, n as Sheet, z as SheetSchema, W as WithArtistCreditSchema } from './bundle-image.v15.schema-Bl8XSMCa.js';
export { E as EntityMode, b as EntityModeSchema, a as EntitySpawn, c as EntitySpawnSchema, L as ListOption, d as ListOptionSchema, M as ModeListUpdate, e as ModeListUpdateSchema } from './entity-spawn.v3.schema-CWUkuOK3.js';
export { A as AttributesSet, a as AttributesSetLane, b as AttributesSetLaneSchema, c as AttributesSetSchema, d as WidgetActionRoll, f as WidgetEntityGrid, h as WidgetPips, i as WidgetPipsSchema, W as WidgetSlot, j as WidgetSlotSchema } from './widget.v18.schema-DA1D_9xO.js';
export { N as NumberVariable, b as NumberVariableSchema } from './variable.v17.schema-DRlL-SeD.js';
export { W as Widget, a as WidgetBigNumber, b as WidgetBigNumberSchema, c as WidgetSchema } from './widget.v46.schema-D8qdBkWo.js';
export { A as ActionOutcome, a as ActionOutcomeSchema, b as ActionTable, c as ActionTableSchema, d as ActionZone, e as ActionZoneSchema, D as Dataset, g as DatasetSchema, R as RandomTable, f as RandomTableRow, h as RandomTableRowSchema, i as RandomTableSchema } from './dataset.v9.schema-CIPrSg3r.js';
export { b as ActionSections, c as ActionSectionsSchema, d as AspectEntity, e as AspectEntitySchema, C as CharacterEntity, f as CharacterEntitySchema, l as Entity, E as EntityAction, i as EntityActionSchema, m as EntitySchema, I as ItemEntity, q as ItemEntitySchema, R as RollVariable, t as RollVariableSchema, V as Variable, v as VariableSchema, w as VehicleEntity, x as VehicleEntitySchema } from './entity.v18.schema-BJmf2QQr.js';
export { C as Currency, a as CurrencySchema, I as ItemKind, b as ItemKindSchema, S as SystemVariableUid, c as SystemVariableUidSchema } from './system-variable.v47.schema-C3nd-CP7.js';
export { d as ActionRequirement, g as ActionRequirementSchema } from './action-outcome.v45.schema-dx-sDPYD.js';
export { C as Chunk, a as ChunkDataTable, d as ChunkDataTableSchema, e as ChunkSchema, D as DataTableComparator, f as DataTableComparatorSchema, b as DataTableCondition, g as DataTableConditionSchema, c as DataTableNumberCondition, h as DataTableNumberConditionSchema } from './chunk.v49.schema-PxTohrPn.js';
export { A as ActionPrompt, a as ActionPromptOption, c as ActionPromptOptionSchema, d as ActionPromptSchema } from './action-prompt.v44.schema-BQS8YZWc.js';
export { E as EntitySubtype, c as EntitySubtypeSchema, d as EntityType, e as EntityTypeSchema } from './entity-subtype.v43.schema-B4C7UArm.js';
export { A as ActionEntityListLine, a as ActionEntityListLineSchema, b as ActionListLine, c as ActionListLineSchema } from './variable.v18.schema-yJsDZQeu.js';
export { S as SpawnRefGameDisplay, k as SpawnRefGameDisplaySchema } from './variable.v14.schema-CVuLP8Kp.js';
export { D as DatasetCondition, a as DatasetConditionSchema } from './dataset.v6.schema-rfb3_z_5.js';
export { C as CategoryByDataset, b as CategoryByDatasetSchema, c as ChoiceVariable, d as ChoiceVariableSchema, D as DatasetCategory, k as DatasetCategorySchema, E as EntityLookupVariable, o as EntityRefVariable, q as EntitySpawnRefVariable, r as EntitySpawnRefVariableSchema } from './variable.v16.schema-0-K9JEFm.js';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-D8cNYu5d.js';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v49**, imported as `bypp-format/v49`.
 *
 * It re-exports every v49 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v49
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v49` keeps compiling against v49 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v49` → `bypp-format/v50`) deliberately.
 *
 * The v49 headline is a page's data table that filters its rows on a number.
 *
 * This file MUST NOT be modified once shipped — add `v50.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 49;

export { BYPP_FORMAT_VERSION };
