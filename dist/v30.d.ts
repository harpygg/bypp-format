export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.js';
export { B as BeyondPaper, a as BeyondPaperSchema, e as DatasetSchema, g as Entity, h as EntitySchema } from './entity.v7.schema-De_nyMEv.js';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.js';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-BXp0EmHw.js';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-D1l0L-xc.js';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.js';
export { f as EntityType } from './entity.v1.schema-CtKJMUNH.js';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-DoSTJjXB.js';
export { C as ChoiceOption, c as ChoiceOptionSchema, d as ChoiceVariable, e as ChoiceVariableSchema, b as DataTableColumn, o as DataTableSchema, E as EntityLookupVariable, q as EntityRefVariable, R as RollVariable, v as RollVariableSchema } from './data-table.v4.schema-C1N-WJ1c.js';
export { E as EntitySpawnRefVariable, a as EntitySpawnRefVariableSchema, V as Variable, b as VariableSchema } from './variable.v12.schema-D0B2D5Hf.js';
export { E as EntitySpawn, a as EntitySpawnSchema } from './entity-spawn.v1.schema-B4_wXJnG.js';
export { b as Chunk, C as ChunkMarkdown, a as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-B2vhm35l.js';
export { a as DialectSchema } from './dialect.v3.schema-B7y-H992.js';
export { c as RandomTableSchema } from './random-table.v7.schema-ZJsD4ENz.js';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-BgmaLHID.js';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-DwRmLG_N.js';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-BTY_NaMj.js';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, W as WidgetActionRoll } from './widget.v9.schema-CSIBebGz.js';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-CqXYY4-Z.js';
export { E as EntityAction, a as EntityActionSchema } from './entity-action.v2.schema-CME_-kLE.js';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-BwnE7haU.js';
export { W as WidgetEntityGrid } from './widget.v10.schema-CtTZOp89.js';
export { W as Widget, a as WidgetSchema } from './widget.v13.schema-DDluAs9d.js';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-D8cNYu5d.js';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v30**, imported as `bypp-format/v30`.
 *
 * It re-exports every v29 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v30
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v30` keeps compiling against v30 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v29` → `bypp-format/v30`) deliberately.
 *
 * The v30 headline is `entitySubtypes[]`: shelves on the entity types
 * (Weapons on `item`), with an entity's `subtypeUid` and a dataset's
 * `targetsSubtypes`.
 *
 * This file MUST NOT be modified once shipped — add `v31.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 30;

export { BYPP_FORMAT_VERSION };
