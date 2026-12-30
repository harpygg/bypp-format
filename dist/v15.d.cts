export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v15.schema-B7tcaGuj.cjs';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-B2Tlnk20.cjs';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-D1l0L-xc.cjs';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-DpthLCyy.cjs';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-D9Hex6w7.cjs';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-C0Y1bIGs.cjs';
export { b as DatasetSchema } from './dataset.v2.schema-DT5cT59v.cjs';
export { a as DialectSchema } from './dialect.v3.schema-yyG4_Puc.cjs';
export { c as RandomTableSchema } from './random-table.v7.schema-B5-OwAwO.cjs';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-DwRmLG_N.cjs';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, v as Widget, W as WidgetActionRoll, w as WidgetSchema } from './widget.v9.schema-Dw7Lrb1m.cjs';
export { e as Entity, f as EntitySchema } from './entity.v4.schema-De03t4ny.cjs';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-46oaynDP.cjs';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-B3UdmpXE.cjs';
import 'zod/v3';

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
