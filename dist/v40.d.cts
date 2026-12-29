export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-BlaGs4B2.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v40.schema-BqB-dC55.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.cjs';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-CDD4I7Ac.cjs';
export { C as Credit, a as CreditSchema } from './with-credit.v1.schema-D1l0L-xc.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.cjs';
export { f as EntityType } from './entity.v1.schema-DyTxWEms.cjs';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-46SPhmW2.cjs';
export { C as ChoiceOption, c as ChoiceOptionSchema, b as DataTableColumn, o as DataTableSchema } from './data-table.v4.schema-Cfu9Hrl5.cjs';
export { c as EntityShortcut, E as EntityShortcutRow, d as EntityShortcutRowSchema, e as EntityShortcutSchema, h as ShortcutActionFrom, i as ShortcutActionFromSchema, j as SpawnOwner, k as SpawnOwnerSchema, S as StackOrderEntry, l as StackOrderEntrySchema } from './entity-shortcut.v31.schema-JjbGFAgi.cjs';
export { i as ItemKind, j as ItemKindSchema, l as SystemVariableUid, m as SystemVariableUidSchema } from './entity.v8.schema-CirUFJA5.cjs';
export { E as EntityAction, a as EntityActionSchema } from './entity-action.v3.schema-B4I8gNxx.cjs';
export { P as PipsLayout, a as PipsLayoutSchema } from './widget.v15.schema-Dvc2Nq4Z.cjs';
export { b as Chunk, C as ChunkMarkdown, a as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-DlZx2Trd.cjs';
export { a as DialectSchema } from './dialect.v3.schema-YmzgmJkH.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-PQnlh-h5.cjs';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-BTY_NaMj.cjs';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-eg7wnEIA.cjs';
export { A as Artist, a as ArtistCredit, b as ArtistCreditSchema, c as ArtistSchema, d as Asset, g as AssetSchema, B as BundleImage, l as BundleImageSchema, S as SceneBackground, x as SceneBackgroundSchema, m as SceneMap, y as SceneMapSchema, n as Sheet, z as SheetSchema, W as WithArtistCreditSchema } from './bundle-image.v15.schema-DIizzuas.cjs';
export { C as CharacterEntity, a as CharacterEntitySchema, E as Entity, b as EntitySchema } from './entity.v12.schema-BxKwrSXL.cjs';
export { E as EntityMode, b as EntityModeSchema, a as EntitySpawn, c as EntitySpawnSchema, L as ListOption, d as ListOptionSchema, M as ModeListUpdate, e as ModeListUpdateSchema } from './entity-spawn.v3.schema-DnBoBkuX.cjs';
export { A as AttributesSet, a as AttributesSetLane, b as AttributesSetLaneSchema, c as AttributesSetSchema, D as Dataset, d as DatasetSchema, l as Widget, e as WidgetActionRoll, g as WidgetEntityGrid, i as WidgetPips, j as WidgetPipsSchema, m as WidgetSchema, W as WidgetSlot, k as WidgetSlotSchema } from './widget.v18.schema-DLzl2i23.cjs';
export { F as FormulaGameDisplay, b as FormulaGameDisplaySchema, G as GameDisplayPortrait, e as GameDisplayPortraitSchema, f as GameDisplayShape, g as GameDisplayShapeSchema, N as NumberGameDisplay, h as NumberGameDisplaySchema, S as SpawnRefGameDisplay, k as SpawnRefGameDisplaySchema } from './variable.v14.schema-4F49_MA0.cjs';
export { D as DatasetCondition, a as DatasetConditionSchema } from './dataset.v6.schema-HCSLSCQ8.cjs';
export { C as CategoryByDataset, d as CategoryByDatasetSchema, e as ChoiceVariable, f as ChoiceVariableSchema, c as DatasetCategory, k as DatasetCategorySchema, n as EntityLookupVariable, p as EntityRefVariable, E as EntitySpawnRefVariable, r as EntitySpawnRefVariableSchema, N as NumberVariable, u as NumberVariableSchema, R as RollVariable, v as RollVariableSchema, V as Variable, x as VariableSchema } from './variable.v16.schema-CHj82KqN.cjs';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-py6Tnf4r.cjs';
import 'zod/v3';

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

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 40;

export { BYPP_FORMAT_VERSION };
