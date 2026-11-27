export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-Ge6NcTXl.js';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v13.schema-BiuXOCjf.js';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-JUqc78gJ.js';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-C6nr9B3h.js';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-gL0WpAMz.js';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-k0E5PYwG.js';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-8yJ02m5g.js';
export { b as DatasetSchema } from './dataset.v2.schema-BoZ5k3IO.js';
export { c as DialectSchema } from './dialect.v2.schema-DDA12kBI.js';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, v as Widget, W as WidgetActionRoll, w as WidgetSchema } from './widget.v9.schema-CTp5_PKv.js';
export { e as Entity, f as EntitySchema } from './entity.v4.schema-i8PMEX8P.js';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-o2H3yIQl.js';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-ZKp97tNm.js';
import 'zod';

/**
 * Frozen entry point for bypp format **v13**, imported as `bypp-format/v13`.
 *
 * It re-exports every v13 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v13
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v13` keeps compiling against v13 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v13` → `bypp-format/v14`) deliberately.
 *
 * This file MUST NOT be modified once shipped — add `v14.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 13;

export { BYPP_FORMAT_VERSION };
