export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema, e as DatasetSchema, g as Entity, h as EntitySchema } from './entity.v7.schema-DJMs7AvR.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.cjs';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-C12vDrzI.cjs';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-D1l0L-xc.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.cjs';
export { f as EntityType } from './entity.v1.schema-B9Ysb-Yr.cjs';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-DxSrHXm1.cjs';
export { C as ChoiceOption, c as ChoiceOptionSchema, d as ChoiceVariable, e as ChoiceVariableSchema, b as DataTableColumn, o as DataTableSchema, E as EntityLookupVariable, q as EntityRefVariable, R as RollVariable, v as RollVariableSchema } from './data-table.v4.schema-BDMOAggY.cjs';
export { E as EntitySpawnRefVariable, a as EntitySpawnRefVariableSchema, V as Variable, b as VariableSchema } from './variable.v12.schema-BGPnxRSy.cjs';
export { E as EntitySpawn, a as EntitySpawnSchema } from './entity-spawn.v1.schema-D9X79y76.cjs';
export { b as Chunk, C as ChunkMarkdown, a as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-D34j8ebe.cjs';
export { a as DialectSchema } from './dialect.v3.schema-yyG4_Puc.cjs';
export { c as RandomTableSchema } from './random-table.v7.schema-B5-OwAwO.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-D4h57UyP.cjs';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-DwRmLG_N.cjs';
export { B as BundleCredit, a as BundleCreditSchema } from './bundle-credit.v29.schema-BTY_NaMj.cjs';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, W as WidgetActionRoll } from './widget.v9.schema-Dw7Lrb1m.cjs';
export { E as EntitySubtype, a as EntitySubtypeSchema } from './entity-subtype.v30.schema-BJDf1Ylx.cjs';
export { E as EntityAction, a as EntityActionSchema } from './entity-action.v2.schema-d9zXTBCq.cjs';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-46oaynDP.cjs';
export { W as WidgetEntityGrid } from './widget.v10.schema-CVgYE3MV.cjs';
export { W as Widget, a as WidgetSchema } from './widget.v13.schema-DdtU5PC2.cjs';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-CvUpPi3K.cjs';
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
