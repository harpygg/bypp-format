export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-BlaGs4B2.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v39.schema-CxwSUamD.js';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.js';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-B0KxIfTE.js';
export { C as Credit, a as CreditSchema } from './with-credit.v1.schema-D1l0L-xc.js';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.js';
export { f as EntityType } from './entity.v1.schema-Djl6hMCr.js';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-BaoHYox9.js';
export { C as ChoiceOption, c as ChoiceOptionSchema, b as DataTableColumn, o as DataTableSchema } from './data-table.v4.schema-C7GvViTo.js';
export { c as EntityShortcut, E as EntityShortcutRow, d as EntityShortcutRowSchema, e as EntityShortcutSchema, h as ShortcutActionFrom, i as ShortcutActionFromSchema, j as SpawnOwner, k as SpawnOwnerSchema, S as StackOrderEntry, l as StackOrderEntrySchema } from './entity-shortcut.v31.schema-BtMy2p-o.js';
export { i as ItemKind, j as ItemKindSchema, l as SystemVariableUid, m as SystemVariableUidSchema } from './entity.v8.schema-cr6m354u.js';
export { E as EntityAction, a as EntityActionSchema } from './entity-action.v3.schema-BZmcvaQp.js';
export { P as PipsLayout, a as PipsLayoutSchema } from './widget.v15.schema-Dn3T3QPE.js';
export { b as Chunk, C as ChunkMarkdown, a as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-CmLGSfiV.js';
export { a as DialectSchema } from './dialect.v3.schema-DNA7NtrN.js';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-QDHF69U-.js';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-BTY_NaMj.js';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-CAfw5hij.js';
export { A as Artist, a as ArtistCredit, b as ArtistCreditSchema, c as ArtistSchema, d as Asset, g as AssetSchema, B as BundleImage, l as BundleImageSchema, S as SceneBackground, x as SceneBackgroundSchema, m as SceneMap, y as SceneMapSchema, n as Sheet, z as SheetSchema, W as WithArtistCreditSchema } from './bundle-image.v15.schema-CHDsDWqu.js';
export { C as CharacterEntity, a as CharacterEntitySchema, E as Entity, b as EntitySchema } from './entity.v12.schema-C6Y6hM6c.js';
export { E as EntityMode, b as EntityModeSchema, a as EntitySpawn, c as EntitySpawnSchema, L as ListOption, d as ListOptionSchema, M as ModeListUpdate, e as ModeListUpdateSchema } from './entity-spawn.v3.schema-Dq3cB3hk.js';
export { h as Widget, W as WidgetActionRoll, b as WidgetEntityGrid, d as WidgetLane, e as WidgetLaneSchema, f as WidgetPips, g as WidgetPipsSchema, i as WidgetSchema } from './widget.v17.schema-CFFC-FXp.js';
export { F as FormulaGameDisplay, b as FormulaGameDisplaySchema, G as GameDisplayPortrait, e as GameDisplayPortraitSchema, f as GameDisplayShape, g as GameDisplayShapeSchema, N as NumberGameDisplay, h as NumberGameDisplaySchema, S as SpawnRefGameDisplay, k as SpawnRefGameDisplaySchema } from './variable.v14.schema-CIsMVcEb.js';
export { D as DatasetCondition, a as DatasetConditionSchema } from './dataset.v6.schema-hZ_BCH2S.js';
export { C as CategoryByDataset, d as CategoryByDatasetSchema, e as ChoiceVariable, f as ChoiceVariableSchema, l as Dataset, c as DatasetCategory, k as DatasetCategorySchema, m as DatasetSchema, n as EntityLookupVariable, p as EntityRefVariable, E as EntitySpawnRefVariable, r as EntitySpawnRefVariableSchema, N as NumberVariable, u as NumberVariableSchema, R as RollVariable, v as RollVariableSchema, V as Variable, x as VariableSchema } from './variable.v16.schema-BppjU717.js';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-CVFGUl0p.js';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v39**, imported as `bypp-format/v39`.
 *
 * It re-exports every v39 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v39
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v39` keeps compiling against v39 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v38` → `bypp-format/v39`) deliberately.
 *
 * The v39 headline is that a character carries the modes it checks on
 * itself (`entities[].activeModes`, on a character only): a character is
 * never a copy, so its own modes act on itself.
 *
 * This file MUST NOT be modified once shipped — add `v40.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 39;

export { BYPP_FORMAT_VERSION };
