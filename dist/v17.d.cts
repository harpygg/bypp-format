export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-Ge6NcTXl.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v17.schema-hJ_bKXJW.cjs';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-CKbAQQUx.cjs';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-C6nr9B3h.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-XGIKtTTi.cjs';
export { n as Variable, o as VariableSchema } from './variable.v8.schema-h7xOoG-b.cjs';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-DocROr2G.cjs';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-CgPUoQkC.cjs';
export { b as DatasetSchema } from './dataset.v2.schema-DwKDPI29.cjs';
export { a as DialectSchema } from './dialect.v3.schema-CnrqAzJz.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-CeC3LWAS.cjs';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-BtlIaYQx.cjs';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, v as Widget, W as WidgetActionRoll, w as WidgetSchema } from './widget.v9.schema-DNy88I0r.cjs';
export { e as Entity, f as EntitySchema } from './entity.v4.schema-DcT5H4o_.cjs';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-B_Wdpuaa.cjs';
import 'zod';

/**
 * Frozen entry point for bypp format **v17**, imported as `bypp-format/v17`.
 *
 * It re-exports every v17 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v17
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v17` keeps compiling against v17 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v17` → `bypp-format/v18`) deliberately.
 *
 * The v17 headline is on `TagSchema` and `TagCategorySchema`: both can name an
 * icon. The reference icon registry is NOT re-exported here: it belongs to no
 * version, validates nothing, and adding a slug to it never moves the format.
 * Reach it deliberately at `bypp-format/icons`.
 *
 * This file MUST NOT be modified once shipped — add `v18.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 17;

export { BYPP_FORMAT_VERSION };
