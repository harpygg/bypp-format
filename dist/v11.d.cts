export { l as Attribution, u as CcLicense, O as EntityImageFormat, U as EntityImageObjectFit, a3 as GridData, a5 as ObjectFit, q as Page, a8 as PageSchema, ab as ParentAttribution, an as SceneSchema } from './scene.v2.schema-CNpyUn91.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v11.schema-Cdcp5Wie.cjs';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-B2Tlnk20.cjs';
export { a as TagCategorySchema, c as TagSchema } from './tag.v2.schema-DpthLCyy.cjs';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-D9Hex6w7.cjs';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-C0Y1bIGs.cjs';
export { b as DatasetSchema } from './dataset.v2.schema-DT5cT59v.cjs';
export { c as DialectSchema } from './dialect.v2.schema-jaR5G7L3.cjs';
export { c as RandomTableSchema } from './random-table.v7.schema-B5-OwAwO.cjs';
export { b as Asset, c as AssetSchema } from './asset.v2.schema-DFaFxGAW.cjs';
export { m as Entity, n as EntitySchema, S as SceneBackground, r as SceneBackgroundSchema, t as SceneMapSchema, u as Sheet, v as SheetSchema } from './scene-background.v3.schema-CmMXKnao.cjs';
export { V as Variable, b as VariableSchema } from './variable.v7.schema-B3UdmpXE.cjs';
export { W as Widget, a as WidgetSchema } from './widget.v7.schema-Bhmwv0Ai.cjs';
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
