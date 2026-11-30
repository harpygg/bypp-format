export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-BlaGs4B2.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v14.schema-Br_8aZCl.js';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-C8Na9bib.js';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-D1l0L-xc.js';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-B-wRPwOT.js';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-DqDNWNur.js';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-CrAKmnCu.js';
export { b as DatasetSchema } from './dataset.v2.schema-C1LTqfK0.js';
export { c as DialectSchema } from './dialect.v2.schema-DYqUh7yw.js';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-DwRmLG_N.js';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, v as Widget, W as WidgetActionRoll, w as WidgetSchema } from './widget.v9.schema-B2Ppg1Gy.js';
export { e as Entity, f as EntitySchema } from './entity.v4.schema-CGZwsX5z.js';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-CDsI77n6.js';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-DrmP2weV.js';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v14**, imported as `bypp-format/v14`.
 *
 * It re-exports every v14 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v14
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v14` keeps compiling against v14 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v14` → `bypp-format/v15`) deliberately.
 *
 * This file MUST NOT be modified once shipped — add `v15.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 14;

export { BYPP_FORMAT_VERSION };
