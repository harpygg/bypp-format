export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-C15G1bIt.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v11.schema-Do4qQyZY.js';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-D7pim-JO.js';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-BsfsIzpX.js';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-BSON9Qe_.js';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-B9DlfBXT.js';
export { b as DatasetSchema } from './dataset.v2.schema-eVP0NzHU.js';
export { c as DialectSchema } from './dialect.v2.schema-C_apfrpR.js';
export { b as Asset, c as AssetSchema } from './asset.v2.schema-CxY3QgsF.js';
export { m as Entity, n as EntitySchema, S as SceneBackground, r as SceneBackgroundSchema, t as SceneMapSchema, u as Sheet, v as SheetSchema } from './scene-background.v3.schema-Dyhvy32v.js';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-nbf9BQPi.js';
export { W as Widget, a as WidgetSchema } from './widget.v7.schema-8LRB4TkZ.js';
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
