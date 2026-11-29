export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-CHlA_Vcm.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v11.schema-D-7WnyPO.js';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-CRS9RH_7.js';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-cp-MWEmd.js';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-CDirr9JV.js';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-Wlo7YC6k.js';
export { b as DatasetSchema } from './dataset.v2.schema-4NEPhOWF.js';
export { c as DialectSchema } from './dialect.v2.schema-CzdS9gNw.js';
export { b as Asset, c as AssetSchema } from './asset.v2.schema-BSH35ozj.js';
export { m as Entity, n as EntitySchema, S as SceneBackground, r as SceneBackgroundSchema, t as SceneMapSchema, u as Sheet, v as SheetSchema } from './scene-background.v3.schema-DMaaXbs8.js';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-C8nZt-w4.js';
export { W as Widget, a as WidgetSchema } from './widget.v7.schema-BzL5KGjn.js';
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
