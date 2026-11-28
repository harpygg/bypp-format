export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-Ge6NcTXl.js';
export { B as BeyondPaper, a as BeyondPaperSchema, D as Dataset, b as DatasetSchema } from './dataset.v5.schema-DsNLrkMQ.js';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-BH2yCi0G.js';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-B8xNGSkV.js';
export { C as Credit, a as CreditSchema } from './with-credit.v1.schema-C6nr9B3h.js';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-XGIKtTTi.js';
export { f as EntityType, T as Theme, p as ThemeSchema, q as ThemeStyle, r as ThemeStyleSchema, s as ThemeTagStyle, t as ThemeTagStyleSchema } from './theme.v25.schema-CsOKd4AJ.js';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-RsoHkC7u.js';
export { C as ChoiceOption, e as ChoiceOptionSchema, f as ChoiceVariable, g as ChoiceVariableSchema, b as DataTableColumn, o as DataTableSchema, E as EntityLookupVariable, q as EntityRefVariable, R as RollVariable, v as RollVariableSchema } from './data-table.v4.schema-CWhj-hX9.js';
export { E as EntityAction, e as EntityActionSchema, j as EntityShortcut, a as EntityShortcutRow, k as EntityShortcutRowSchema, l as EntityShortcutSchema, I as ItemKind, t as ItemKindSchema, v as ShortcutActionFrom, w as ShortcutActionFromSchema, x as SpawnOwner, y as SpawnOwnerSchema, S as StackOrderEntry, z as StackOrderEntrySchema, D as SystemVariableUid, F as SystemVariableUidSchema } from './entity-action.v3.schema-BRFkyY78.js';
export { P as PipsLayout, a as PipsLayoutSchema } from './widget.v15.schema-QRLgTPAs.js';
export { C as Chunk, a as ChunkMarkdown, b as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-CSR2jDLM.js';
export { a as DialectSchema } from './dialect.v3.schema-DiJh-XMf.js';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-CgUAo3Nt.js';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-DI9HTgcu.js';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-_5LuCrsN.js';
export { A as Artist, a as ArtistCredit, b as ArtistCreditSchema, c as ArtistSchema, d as Asset, g as AssetSchema, B as BundleImage, l as BundleImageSchema, S as SceneBackground, x as SceneBackgroundSchema, m as SceneMap, y as SceneMapSchema, n as Sheet, z as SheetSchema, W as WithArtistCreditSchema } from './bundle-image.v15.schema-CT2djZwu.js';
export { E as Entity, a as EntityMode, h as EntityModeSchema, i as EntitySchema, b as EntitySpawn, j as EntitySpawnSchema, L as ListOption, m as ListOptionSchema, M as ModeListUpdate, n as ModeListUpdateSchema } from './entity-spawn.v3.schema-BNQYjhft.js';
export { E as EntitySpawnRefVariable, b as EntitySpawnRefVariableSchema, F as FormulaGameDisplay, c as FormulaGameDisplaySchema, G as GameDisplayPortrait, f as GameDisplayPortraitSchema, g as GameDisplayShape, h as GameDisplayShapeSchema, N as NumberGameDisplay, i as NumberGameDisplaySchema, j as NumberVariable, k as NumberVariableSchema, S as SpawnRefGameDisplay, l as SpawnRefGameDisplaySchema, V as Variable, m as VariableSchema, W as Widget, n as WidgetActionRoll, p as WidgetEntityGrid, a as WidgetLane, r as WidgetLaneSchema, s as WidgetPips, t as WidgetPipsSchema, u as WidgetSchema } from './variable.v14.schema-f3Q72Md6.js';
import 'zod';

/**
 * Frozen entry point for bypp format **v36**, imported as `bypp-format/v36`.
 *
 * It re-exports every v36 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v36
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v36` keeps compiling against v36 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v35` → `bypp-format/v36`) deliberately.
 *
 * The v36 headline is what shows in play: a dataset's widgets in the lanes
 * (`datasets[].laneWidgetUids`, `widgets[].lane`), and how a number or an entity spawn ref shows around a
 * character (`variables[].gameDisplay`).
 *
 * This file MUST NOT be modified once shipped — add `v37.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 36;

export { BYPP_FORMAT_VERSION };
