export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v16.schema-BHa2pHmm.js';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-DPwfflqC.js';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-D1l0L-xc.js';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-Cu0en7n6.js';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-CiMAKUa2.js';
export { n as Variable, o as VariableSchema } from './variable.v8.schema-aMpeg9Ij.js';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-CxB0niRL.js';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-CpV7u2gT.js';
export { b as DatasetSchema } from './dataset.v2.schema-DTgLN6T8.js';
export { a as DialectSchema } from './dialect.v3.schema-B7y-H992.js';
export { c as RandomTableSchema } from './random-table.v7.schema-ZJsD4ENz.js';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-DwRmLG_N.js';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, v as Widget, W as WidgetActionRoll, w as WidgetSchema } from './widget.v9.schema-CSIBebGz.js';
export { e as Entity, f as EntitySchema } from './entity.v4.schema-Bmoo-1up.js';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-BwnE7haU.js';
import 'zod/v3';

/**
 * Frozen entry point for bypp format **v16**, imported as `bypp-format/v16`.
 *
 * It re-exports every v16 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v16
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v16` keeps compiling against v16 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v16` → `bypp-format/v17`) deliberately.
 *
 * The v16 headline is on `VariableSchema`: every variant now carries an
 * optional `icon`, which readers also group by.
 *
 * This file MUST NOT be modified once shipped — add `v17.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 16;

export { BYPP_FORMAT_VERSION };
