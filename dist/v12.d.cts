export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-BlaGs4B2.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema, c as Widget, W as WidgetActionRoll, d as WidgetSchema } from './widget.v8.schema-h03ThKn2.cjs';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-szTPqJaO.cjs';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-zsCy6EtV.cjs';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-DkTSkjvQ.cjs';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-wnUXZGyH.cjs';
export { b as DatasetSchema } from './dataset.v2.schema-DGktWNTr.cjs';
export { c as DialectSchema } from './dialect.v2.schema-B5isH5Jw.cjs';
export { b as Asset, c as AssetSchema } from './asset.v2.schema-CGuiturT.cjs';
export { m as Entity, n as EntitySchema, S as SceneBackground, r as SceneBackgroundSchema, t as SceneMapSchema, u as Sheet, v as SheetSchema } from './scene-background.v3.schema-D8xoH5U4.cjs';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-U457IPzc.cjs';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v12**, imported as `bypp-format/v12`.
 *
 * It re-exports every v12 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v12
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v12` keeps compiling against v12 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v12` → `bypp-format/v13`) deliberately.
 *
 * This file MUST NOT be modified once shipped — add `v13.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 12;

export { BYPP_FORMAT_VERSION };
