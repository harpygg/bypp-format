export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-C15G1bIt.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v38.schema-u7nXdm4Z.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-BH2yCi0G.cjs';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-BOHnpUur.cjs';
export { C as Credit, a as CreditSchema } from './with-credit.v1.schema-C6nr9B3h.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-XGIKtTTi.cjs';
export { f as EntityType, T as Theme, p as ThemeSchema, q as ThemeStyle, r as ThemeStyleSchema, s as ThemeTagStyle, t as ThemeTagStyleSchema } from './theme.v25.schema-BE7hTsOU.cjs';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-BmqIyqNZ.cjs';
export { C as ChoiceOption, c as ChoiceOptionSchema, b as DataTableColumn, o as DataTableSchema } from './data-table.v4.schema-pKbQin0R.cjs';
export { E as EntityAction, e as EntityActionSchema, j as EntityShortcut, a as EntityShortcutRow, k as EntityShortcutRowSchema, l as EntityShortcutSchema, I as ItemKind, t as ItemKindSchema, v as ShortcutActionFrom, w as ShortcutActionFromSchema, x as SpawnOwner, y as SpawnOwnerSchema, S as StackOrderEntry, z as StackOrderEntrySchema, D as SystemVariableUid, F as SystemVariableUidSchema } from './entity-action.v3.schema-N3uON1xt.cjs';
export { P as PipsLayout, a as PipsLayoutSchema } from './widget.v15.schema-Cj6E2b4p.cjs';
export { C as Chunk, a as ChunkMarkdown, b as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-HEqrZS5O.cjs';
export { a as DialectSchema } from './dialect.v3.schema-B05yWAOe.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-Itk-8dRa.cjs';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-DI9HTgcu.cjs';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-DyzstabO.cjs';
export { A as Artist, a as ArtistCredit, b as ArtistCreditSchema, c as ArtistSchema, d as Asset, g as AssetSchema, B as BundleImage, l as BundleImageSchema, S as SceneBackground, x as SceneBackgroundSchema, m as SceneMap, y as SceneMapSchema, n as Sheet, z as SheetSchema, W as WithArtistCreditSchema } from './bundle-image.v15.schema-CiscW5v_.cjs';
export { e as Entity, f as EntitySchema } from './entity.v11.schema-CpUAlacn.cjs';
export { E as EntityMode, b as EntityModeSchema, a as EntitySpawn, c as EntitySpawnSchema, L as ListOption, d as ListOptionSchema, M as ModeListUpdate, e as ModeListUpdateSchema } from './entity-spawn.v3.schema-C0uMpApa.cjs';
export { F as FormulaGameDisplay, c as FormulaGameDisplaySchema, G as GameDisplayPortrait, f as GameDisplayPortraitSchema, g as GameDisplayShape, h as GameDisplayShapeSchema, N as NumberGameDisplay, i as NumberGameDisplaySchema, S as SpawnRefGameDisplay, l as SpawnRefGameDisplaySchema, W as Widget, n as WidgetActionRoll, p as WidgetEntityGrid, a as WidgetLane, r as WidgetLaneSchema, s as WidgetPips, t as WidgetPipsSchema, u as WidgetSchema } from './variable.v14.schema-BZ3UueQ0.cjs';
export { D as DatasetCondition, a as DatasetConditionSchema } from './dataset.v6.schema-PTpGPvLz.cjs';
export { C as CategoryByDataset, e as CategoryByDatasetSchema, f as ChoiceVariable, g as ChoiceVariableSchema, c as Dataset, d as DatasetCategory, l as DatasetCategorySchema, m as DatasetSchema, n as EntityLookupVariable, p as EntityRefVariable, E as EntitySpawnRefVariable, r as EntitySpawnRefVariableSchema, N as NumberVariable, u as NumberVariableSchema, R as RollVariable, v as RollVariableSchema, V as Variable, x as VariableSchema } from './variable.v16.schema-DQllw5Gq.cjs';
import 'zod';

/**
 * Frozen entry point for bypp format **v38**, imported as `bypp-format/v38`.
 *
 * It re-exports every v38 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v38
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v38` keeps compiling against v38 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v37` → `bypp-format/v38`) deliberately.
 *
 * The v38 headline is that a sheet's categories travel
 * (`datasets[].categories`), each variable saying where each of its datasets
 * ranks it (`variables[].categoryByDataset`); a variable's `icon` is gone.
 *
 * This file MUST NOT be modified once shipped — add `v39.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 38;

export { BYPP_FORMAT_VERSION };
