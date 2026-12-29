export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-BlaGs4B2.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema, f as Entity, g as EntitySchema } from './entity.v9.schema-6j8AIGN3.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.cjs';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-CDD4I7Ac.cjs';
export { C as Credit, a as CreditSchema } from './with-credit.v1.schema-D1l0L-xc.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.cjs';
export { f as EntityType } from './entity.v1.schema-DyTxWEms.cjs';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-46SPhmW2.cjs';
export { C as ChoiceOption, c as ChoiceOptionSchema, d as ChoiceVariable, e as ChoiceVariableSchema, b as DataTableColumn, o as DataTableSchema, E as EntityLookupVariable, q as EntityRefVariable, R as RollVariable, v as RollVariableSchema } from './data-table.v4.schema-Cfu9Hrl5.cjs';
export { E as EntitySpawnRefVariable, a as EntitySpawnRefVariableSchema } from './variable.v12.schema-B8AjH1rp.cjs';
export { a as DatasetSchema, V as Variable, c as VariableSchema } from './dataset.v4.schema-BSqFDn2l.cjs';
export { a as EntityMode, b as EntityModeSchema, c as EntityShortcut, E as EntityShortcutRow, d as EntityShortcutRowSchema, e as EntityShortcutSchema, f as EntitySpawn, g as EntitySpawnSchema, h as ShortcutActionFrom, i as ShortcutActionFromSchema, j as SpawnOwner, k as SpawnOwnerSchema, S as StackOrderEntry, l as StackOrderEntrySchema } from './entity-shortcut.v31.schema-JjbGFAgi.cjs';
export { i as ItemKind, j as ItemKindSchema, l as SystemVariableUid, m as SystemVariableUidSchema } from './entity.v8.schema-CirUFJA5.cjs';
export { E as EntityAction, a as EntityActionSchema } from './entity-action.v3.schema-B4I8gNxx.cjs';
export { P as PipsLayout, a as PipsLayoutSchema } from './widget.v15.schema-Dvc2Nq4Z.cjs';
export { b as Chunk, C as ChunkMarkdown, a as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-DlZx2Trd.cjs';
export { a as DialectSchema } from './dialect.v3.schema-YmzgmJkH.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-PQnlh-h5.cjs';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-BTY_NaMj.cjs';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-eg7wnEIA.cjs';
export { A as Artist, a as ArtistCredit, b as ArtistCreditSchema, c as ArtistSchema, d as Asset, g as AssetSchema, B as BundleImage, l as BundleImageSchema, S as SceneBackground, x as SceneBackgroundSchema, m as SceneMap, y as SceneMapSchema, n as Sheet, z as SheetSchema, W as WithArtistCreditSchema } from './bundle-image.v15.schema-DIizzuas.cjs';
export { f as Widget, W as WidgetActionRoll, b as WidgetEntityGrid, d as WidgetPips, e as WidgetPipsSchema, g as WidgetSchema } from './widget.v16.schema-BL6vs5GO.cjs';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-py6Tnf4r.cjs';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v33**, imported as `bypp-format/v33`.
 *
 * It re-exports every v32 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v33
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v33` keeps compiling against v33 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v32` → `bypp-format/v33`) deliberately.
 *
 * The v33 headline is crediting media files by reference: `artists[]`,
 * listed once, and each file's `artistCredit` pointing into it.
 *
 * This file MUST NOT be modified once shipped — add `v34.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 33;

export { BYPP_FORMAT_VERSION };
