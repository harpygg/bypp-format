export { l as Attribution, w as CcLicense, U as EntityImageFormat, Y as EntityImageObjectFit, a5 as GridData, a7 as ObjectFit, q as Page, aa as PageSchema, ad as ParentAttribution, aj as RandomTableSchema, ar as SceneSchema } from './scene.v2.schema-C15G1bIt.cjs';
export { B as BeyondPaper, a as BeyondPaperSchema } from './bypp.v20.schema-D2IYFMH1.cjs';
export { B as ByppFileUrlSchema, R as Requirement, b as RequirementSchema, a as RequirementSource, c as RequirementSourceSchema } from './requirement.v1.schema-BH2yCi0G.cjs';
export { S as Style, a as StyleSchema } from './with-style.v3.schema-CfGODfx1.cjs';
export { C as Credit, a as CreditSchema, W as WithCreditSchema } from './with-credit.v1.schema-C6nr9B3h.cjs';
export { W as WithIcon, a as WithIconSchema } from './with-icon.v1.schema-XGIKtTTi.cjs';
export { E as EntityLookupVariable, b as EntityRefVariable, V as Variable, d as VariableSchema } from './variable.v9.schema-B6e6kRI3.cjs';
export { s as DataTableColumn, A as DataTableSchema } from './data-table.v3.schema-BqvSXpHT.cjs';
export { b as Chunk, c as ChunkSchema } from './chunk.v11.schema-B_wWDkqw.cjs';
export { b as DatasetSchema } from './dataset.v2.schema-BcZsFDYa.cjs';
export { a as DialectSchema } from './dialect.v3.schema-B05yWAOe.cjs';
export { T as Tag, a as TagCategory, b as TagCategorySchema, c as TagSchema } from './tag-category.v2.schema-Itk-8dRa.cjs';
export { B as BundleImage, a as BundleImageSchema } from './bundle-image.v14.schema-BtlIaYQx.cjs';
export { b as Asset, c as AssetSchema, S as SceneBackground, q as SceneBackgroundSchema, r as SceneMap, s as SceneMapSchema, W as WidgetActionRoll } from './widget.v9.schema-B6VAvLSu.cjs';
export { g as Entity, E as EntityAction, d as EntityActionSchema, h as EntitySchema } from './entity-action.v1.schema-CVuC4dyd.cjs';
export { S as Sheet, a as SheetSchema } from './sheet.v7.schema-B8q5_1yh.cjs';
export { b as Widget, W as WidgetEntityGrid, c as WidgetSchema } from './widget.v10.schema-BgKYOv3R.cjs';
import 'zod';

/**
 * Frozen entry point for bypp format **v20**, imported as `bypp-format/v20`.
 *
 * It re-exports every v20 schema/type under a stable, version-less name
 * (`WidgetSchema`, `StyleSchema`, `BeyondPaperSchema`, …) bound to the v20
 * versioned schema. Unlike the package root (`bypp-format`), whose aliases
 * always track the LATEST shipped version, this entry never moves: a consumer
 * that pins to `bypp-format/v20` keeps compiling against v20 no matter how far
 * the format advances. To adopt a new version, a consumer switches its import
 * path (`bypp-format/v19` → `bypp-format/v20`) deliberately.
 *
 * The v20 headline is what an entity can do on its own: `actions`, a list it
 * carries itself, beside the attributes its sheets give every entity of their
 * dataset. See `../models/entity-action.v1.schema`. The reference icon
 * registry is NOT re-exported here: it belongs to no version, validates
 * nothing, and adding a slug to it never moves the format. Reach it
 * deliberately at `bypp-format/icons`.
 *
 * This file MUST NOT be modified once shipped — add `v21.ts` for the next one.
 */

/** The format version this entry point targets. */
declare const BYPP_FORMAT_VERSION = 20;

export { BYPP_FORMAT_VERSION };
