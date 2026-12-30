export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v18.schema-CpYnnDQQ.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-DvNha3ez.cjs';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-B2Tlnk20.cjs';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-D1l0L-xc.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.cjs';
export { n as Variable, o as VariableSchema } from './variable.v8.schema-CTpSrgEl.cjs';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-D9Hex6w7.cjs';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-C0Y1bIGs.cjs';
export { b as DatasetSchema } from './dataset.v2.schema-DT5cT59v.cjs';
export { a as DialectSchema } from './dialect.v3.schema-yyG4_Puc.cjs';
export { c as RandomTableSchema } from './random-table.v7.schema-B5-OwAwO.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-D4h57UyP.cjs';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-DwRmLG_N.cjs';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, v as Widget, W as WidgetActionRoll, w as WidgetSchema } from './widget.v9.schema-Dw7Lrb1m.cjs';
export { e as Entity, f as EntitySchema } from './entity.v4.schema-De03t4ny.cjs';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-46oaynDP.cjs';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v18**, imported as `bypp-format/v18`.
 *
 * It re-exports every v17 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v17
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v18` keeps compiling against v18 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v18` → `bypp-format/v18`) deliberately.
 *
 * The v18 headline is the manifest's `requires[]` (`RequirementSchema`): what
 * a document reads but does not carry. The reference icon registry is NOT
 * re-exported here: it belongs to no version, validates nothing, and adding a
 * slug to it never moves the format. Reach it deliberately at
 * `bypp-format/icons`.
 *
 * This file MUST NOT be modified once shipped — add `v19.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 18;

export { BYPP_FORMAT_VERSION };
