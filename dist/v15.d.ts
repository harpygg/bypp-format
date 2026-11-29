export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-C15G1bIt.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v15.schema-Dt6aDhRk.js';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-D7pim-JO.js';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-C6nr9B3h.js';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-BsfsIzpX.js';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-BSON9Qe_.js';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-B9DlfBXT.js';
export { b as DatasetSchema } from './dataset.v2.schema-eVP0NzHU.js';
export { a as DialectSchema } from './dialect.v3.schema-DI9sT5kv.js';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-BtlIaYQx.js';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, v as Widget, W as WidgetActionRoll, w as WidgetSchema } from './widget.v9.schema-C7UUUZot.js';
export { e as Entity, f as EntitySchema } from './entity.v4.schema-B9lXNLuE.js';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-DA6fZh3x.js';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-nbf9BQPi.js';
import 'zod';

/**
 * Frozen entry point for bypp format **v15**, imported as `bypp-format/v15`.
 *
 * It re-exports every v15 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v15
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v15` keeps compiling against v15 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v15` → `bypp-format/v16`) deliberately.
 *
 * Note there is no `DialectFontSchema` here: v15 replaced the dialect's
 * `{ fontFamily, fontUrl }` object with a bare `fontFamily` name.
 *
 * This file MUST NOT be modified once shipped — add `v16.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 15;

export { BYPP_FORMAT_VERSION };
