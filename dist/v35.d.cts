export { B as BeyondPaper, a as BeyondPaperSchema, E as Entity, b as EntityMode, i as EntityModeSchema, j as EntitySchema, c as EntitySpawn, k as EntitySpawnSchema, L as ListOption, n as ListOptionSchema, M as ModeListUpdate, o as ModeListUpdateSchema } from './entity-spawn.v3.schema-DEzqBqLu.cjs';
export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-Ge6NcTXl.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-BH2yCi0G.cjs';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-KBytQYJx.cjs';
export { C as Credit, a as CreditSchema } from './with-credit.v1.schema-C6nr9B3h.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-XGIKtTTi.cjs';
export { f as EntityType, T as Theme, p as ThemeSchema, q as ThemeStyle, r as ThemeStyleSchema, s as ThemeTagStyle, t as ThemeTagStyleSchema } from './theme.v25.schema-C9wlhcpk.cjs';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-CJA0GIgY.cjs';
export { C as ChoiceOption, e as ChoiceOptionSchema, f as ChoiceVariable, g as ChoiceVariableSchema, b as DataTableColumn, o as DataTableSchema, E as EntityLookupVariable, q as EntityRefVariable, R as RollVariable, v as RollVariableSchema } from './data-table.v4.schema-D9_WziNL.cjs';
export { E as EntitySpawnRefVariable, a as EntitySpawnRefVariableSchema } from './variable.v12.schema-D_R04D80.cjs';
export { e as DatasetSchema, E as EntityAction, f as EntityActionSchema, k as EntityShortcut, a as EntityShortcutRow, l as EntityShortcutRowSchema, m as EntityShortcutSchema, I as ItemKind, u as ItemKindSchema, y as ShortcutActionFrom, z as ShortcutActionFromSchema, B as SpawnOwner, F as SpawnOwnerSchema, S as StackOrderEntry, H as StackOrderEntrySchema, K as SystemVariableUid, L as SystemVariableUidSchema, V as Variable, M as VariableSchema } from './dataset.v4.schema-BkqI0ROg.cjs';
export { P as PipsLayout, a as PipsLayoutSchema } from './widget.v15.schema-BnTz9Jg4.cjs';
export { C as Chunk, a as ChunkMarkdown, b as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-DWvKNsdD.cjs';
export { a as DialectSchema } from './dialect.v3.schema-CnrqAzJz.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-CeC3LWAS.cjs';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-DI9HTgcu.cjs';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-CyMHpwh_.cjs';
export { A as Artist, a as ArtistCredit, b as ArtistCreditSchema, c as ArtistSchema, d as Asset, g as AssetSchema, B as BundleImage, l as BundleImageSchema, S as SceneBackground, x as SceneBackgroundSchema, m as SceneMap, y as SceneMapSchema, n as Sheet, z as SheetSchema, W as Widget, F as WidgetActionRoll, H as WidgetEntityGrid, K as WidgetPips, L as WidgetPipsSchema, M as WidgetSchema, N as WithArtistCreditSchema } from './bundle-image.v15.schema-C4yLjkLz.cjs';
import 'zod';

/**
 * Frozen entry point for bypp format **v35**, imported as `bypp-format/v35`.
 *
 * It re-exports every v34 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v35
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v35` keeps compiling against v35 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v34` → `bypp-format/v35`) deliberately.
 *
 * The v35 headline is a mode's lines on list attributes and what each spawn
 * picked among them: `entities[].modes[].lists` and `entitySpawns[].choices`.
 *
 * This file MUST NOT be modified once shipped — add `v36.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 35;

export { BYPP_FORMAT_VERSION };
