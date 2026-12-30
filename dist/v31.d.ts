export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v31.schema-DtwAXtq4.js';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.js';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-BXp0EmHw.js';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-D1l0L-xc.js';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.js';
export { f as EntityType } from './entity.v1.schema-CtKJMUNH.js';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-DoSTJjXB.js';
export { C as ChoiceOption, c as ChoiceOptionSchema, d as ChoiceVariable, e as ChoiceVariableSchema, b as DataTableColumn, o as DataTableSchema, E as EntityLookupVariable, q as EntityRefVariable, R as RollVariable, v as RollVariableSchema } from './data-table.v4.schema-C1N-WJ1c.js';
export { E as EntitySpawnRefVariable, a as EntitySpawnRefVariableSchema } from './variable.v12.schema-D0B2D5Hf.js';
export { a as DatasetSchema, V as Variable, c as VariableSchema } from './dataset.v4.schema-CkYYn2uQ.js';
export { a as EntityMode, b as EntityModeSchema, c as EntityShortcut, E as EntityShortcutRow, d as EntityShortcutRowSchema, e as EntityShortcutSchema, f as EntitySpawn, g as EntitySpawnSchema, h as ShortcutActionFrom, i as ShortcutActionFromSchema, j as SpawnOwner, k as SpawnOwnerSchema, S as StackOrderEntry, l as StackOrderEntrySchema } from './entity-shortcut.v31.schema-HiCrwysV.js';
export { e as Entity, f as EntitySchema, i as ItemKind, j as ItemKindSchema, l as SystemVariableUid, m as SystemVariableUidSchema } from './entity.v8.schema-DA52kJjx.js';
export { E as EntityAction, a as EntityActionSchema } from './entity-action.v3.schema-ClxjqDkK.js';
export { S as Sheet, a as SheetSchema, c as Widget, W as WidgetEntityGrid, d as WidgetSchema } from './widget.v14.schema-Bf8feWZ9.js';
export { b as Chunk, C as ChunkMarkdown, a as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-B2vhm35l.js';
export { a as DialectSchema } from './dialect.v3.schema-B7y-H992.js';
export { c as RandomTableSchema } from './random-table.v7.schema-ZJsD4ENz.js';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-BgmaLHID.js';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-DwRmLG_N.js';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-BTY_NaMj.js';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, W as WidgetActionRoll } from './widget.v9.schema-CSIBebGz.js';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-CqXYY4-Z.js';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-D8cNYu5d.js';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v31**, imported as `bypp-format/v31`.
 *
 * It re-exports every v31 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v31
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v31` keeps compiling against v31 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v30` → `bypp-format/v31`) deliberately.
 *
 * The v31 headline is what an entity is in play: its `modes` (the Bracer of
 * Kord's Worn), its shortcut rows, an item's kind, a spawn borne by a spawn, and the reserved
 * `system-` variable uids (`system-quantity`, `system-weight`,
 * `system-inventory`) that may key `data`.
 *
 * This file MUST NOT be modified once shipped — add `v32.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 31;

export { BYPP_FORMAT_VERSION };
