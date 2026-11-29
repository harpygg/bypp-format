export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-CHlA_Vcm.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v11.schema-Dp8x0azw.cjs';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-CwDvVWVv.cjs';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-DnTo53O1.cjs';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-B_tljyPN.cjs';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-0PH12E25.cjs';
export { b as DatasetSchema } from './dataset.v2.schema-clIfUBgq.cjs';
export { c as DialectSchema } from './dialect.v2.schema-DF03lnNp.cjs';
export { b as Asset, c as AssetSchema } from './asset.v2.schema-BVAsC8pR.cjs';
export { m as Entity, n as EntitySchema, S as SceneBackground, r as SceneBackgroundSchema, t as SceneMapSchema, u as Sheet, v as SheetSchema } from './scene-background.v3.schema-Dv_hR33r.cjs';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-D1MoHdnf.cjs';
export { W as Widget, a as WidgetSchema } from './widget.v7.schema-BysexA63.cjs';
import 'zod';

/**
 * Frozen entry point for bypp format **v11**, imported as `bypp-format/v11`.
 *
 * It re-exports every v11 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v11
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v11` keeps compiling against v11 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v11` → `bypp-format/v12`) deliberately.
 *
 * This file MUST NOT be modified once shipped — add `v12.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 11;

export { BYPP_FORMAT_VERSION };
