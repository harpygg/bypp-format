export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v11.schema-BsONzcLg.js';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-DPwfflqC.js';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-CiMAKUa2.js';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-CxB0niRL.js';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-CpV7u2gT.js';
export { b as DatasetSchema } from './dataset.v2.schema-DTgLN6T8.js';
export { c as DialectSchema } from './dialect.v2.schema-DvPA5vGq.js';
export { c as RandomTableSchema } from './random-table.v7.schema-ZJsD4ENz.js';
export { b as Asset, c as AssetSchema } from './asset.v2.schema-C-AZDzGZ.js';
export { m as Entity, n as EntitySchema, S as SceneBackground, r as SceneBackgroundSchema, t as SceneMapSchema, u as Sheet, v as SheetSchema } from './scene-background.v3.schema-DM54wUyV.js';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-Cxm3pcVg.js';
export { W as Widget, a as WidgetSchema } from './widget.v7.schema-l9VfTxz6.js';
import 'zod/v3';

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
