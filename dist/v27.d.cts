export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-CHlA_Vcm.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v27.schema-CGLmZ0n-.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-BH2yCi0G.cjs';
export { S as Sides, a as SidesSchema, b as Style, c as StyleSchema } from './with-style.v6.schema-AsKeYwsk.cjs';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-C6nr9B3h.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-XGIKtTTi.cjs';
export { f as EntityType, T as Theme, p as ThemeSchema, q as ThemeStyle, r as ThemeStyleSchema, s as ThemeTagStyle, t as ThemeTagStyleSchema } from './theme.v25.schema-Ci1uLUyU.cjs';
export { A as ActionRoll, a as ActionRollSchema, b as ActionSections, c as ActionSectionsSchema, V as VariableUpdate, e as VariableUpdateSchema } from './variable.v10.schema-h433Jn9w.cjs';
export { C as ChoiceOption, c as ChoiceOptionSchema, d as ChoiceVariable, e as ChoiceVariableSchema, b as DataTableColumn, o as DataTableSchema, E as EntityLookupVariable, q as EntityRefVariable, R as RollVariable, v as RollVariableSchema, x as Variable, y as VariableSchema } from './data-table.v4.schema-CiA4tCgw.cjs';
export { C as Chunk, a as ChunkMarkdown, b as ChunkMarkdownSchema, c as ChunkSchema } from './chunk.v12.schema-D-hBgNuc.cjs';
export { b as DatasetSchema } from './dataset.v2.schema-clIfUBgq.cjs';
export { a as DialectSchema } from './dialect.v3.schema-C5M1GCxq.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-BeRPMsK5.cjs';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-BtlIaYQx.cjs';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, W as WidgetActionRoll } from './widget.v9.schema-Dn4WYI8t.cjs';
export { e as Entity, f as EntitySchema } from './entity.v6.schema-CoPegohC.cjs';
export { E as EntityAction, a as EntityActionSchema } from './entity-action.v2.schema-CvDAt1VO.cjs';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-j73qFBJN.cjs';
export { W as WidgetEntityGrid } from './widget.v10.schema-BTxttRGi.cjs';
export { W as Widget, a as WidgetSchema } from './widget.v13.schema-B3KnaRYj.cjs';
import 'zod';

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
