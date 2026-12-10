export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-BlaGs4B2.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v27.schema-bRqnY__B.js';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.js';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-B0KxIfTE.js';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-D1l0L-xc.js';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.js';
export { f as EntityType } from './entity.v1.schema-Djl6hMCr.js';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-BaoHYox9.js';
export { C as ChoiceOption, c as ChoiceOptionSchema, d as ChoiceVariable, e as ChoiceVariableSchema, b as DataTableColumn, o as DataTableSchema, E as EntityLookupVariable, q as EntityRefVariable, R as RollVariable, v as RollVariableSchema, x as Variable, y as VariableSchema } from './data-table.v4.schema-C7GvViTo.js';
export { C as Chunk, a as ChunkMarkdown, b as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-D2vFKCsA.js';
export { b as DatasetSchema } from './dataset.v2.schema-C1LTqfK0.js';
export { a as DialectSchema } from './dialect.v3.schema-DNA7NtrN.js';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-QDHF69U-.js';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-DwRmLG_N.js';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, W as WidgetActionRoll } from './widget.v9.schema-B2Ppg1Gy.js';
export { e as Entity, f as EntitySchema } from './entity.v6.schema-D1-lFMi0.js';
export { E as EntityAction, a as EntityActionSchema } from './entity-action.v2.schema-WxAOcJhs.js';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-CDsI77n6.js';
export { W as WidgetEntityGrid } from './widget.v10.schema-DIDcMbKN.js';
export { W as Widget, a as WidgetSchema } from './widget.v13.schema-CxtJQtdK.js';
export { T as Theme, a as ThemeSchema, b as ThemeStyle, c as ThemeStyleSchema, d as ThemeTagStyle, e as ThemeTagStyleSchema } from './theme.v25.schema-CVFGUl0p.js';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v27**, imported as `bypp-format/v27`.
 *
 * It re-exports every v26 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v27
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v27` keeps compiling against v27 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v26` → `bypp-format/v27`) deliberately.
 *
 * The v27 headline is a variable's words in every language the document
 * speaks: its display `label`, and a choice option's `label` on a `choice`
 * variable and on a data-table `choice` column alike.
 *
 * This file MUST NOT be modified once shipped — add `v28.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 27;

export { BYPP_FORMAT_VERSION };
