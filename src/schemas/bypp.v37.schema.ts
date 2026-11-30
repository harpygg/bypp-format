/**
 * Bypp format **v37** — frozen manifest.
 *
 * v37 carries a sheet's conditions and what a number does at each round of
 * play.
 *
 * Headline changes vs v36:
 *
 *   • `datasets[]` — re-typed (see `../models/dataset.v6.schema`): a dataset
 *     may carry `onlyIf`, the conditions under which it applies to an entity
 *     ("$Class contains Monk").
 *   • `variables[]` — re-typed (see `../models/variable.v15.schema`): a
 *     `number` may carry `refresh`, what it goes back to at each new round
 *     (`"fill"`, `"empty"`).
 *
 * Every other content array is re-imported unchanged from its v36 version.
 *
 * This file MUST NOT be modified once shipped. See {@link "./bypp.v5.schema"}
 * for the rules around forking a sub-schema for future versions.
 */

import { z } from "zod/v3";
import { ArtistV33Schema } from "../models/artist.v33.schema";
import { AssetV4Schema } from "../models/asset.v4.schema";
import { BundleCreditV29Schema } from "../models/bundle-credit.v29.schema";
import { BundleImageV15Schema } from "../models/bundle-image.v15.schema";
import { ChunkV12Schema } from "../models/chunk.v12.schema";
import { DataTableV4Schema } from "../models/data-table.v4.schema";
import { DatasetV6Schema } from "../models/dataset.v6.schema";
import { DialectV3Schema } from "../models/dialect.v3.schema";
import { EntityV11Schema } from "../models/entity.v11.schema";
import { EntitySubtypeV30Schema } from "../models/entity-subtype.v30.schema";
import { EntitySpawnV3Schema } from "../models/entity-spawn.v3.schema";
import { PageV1Schema } from "../models/page.v1.schema";
import { RandomTableV7Schema } from "../models/random-table.v7.schema";
import { RequirementV1Schema } from "../models/requirement.v1.schema";
import { SceneV2Schema } from "../models/scene.v2.schema";
import { SceneBackgroundV5Schema } from "../models/scene-background.v5.schema";
import { SceneMapV5Schema } from "../models/scene-map.v5.schema";
import { SheetV9Schema } from "../models/sheet.v9.schema";
import { TagV3Schema } from "../models/tag.v3.schema";
import { TagCategoryV2Schema } from "../models/tag-category.v2.schema";
import { ThemeV25Schema } from "../models/theme.v25.schema";
import { VariableV15Schema } from "../models/variable.v15.schema";
import { WidgetV17Schema } from "../models/widget.v17.schema";
import { AttributionV3Schema, CcLicenseV3Schema } from "./bypp.v3.schema";
import { ParentAttributionV4Schema } from "./bypp.v4.schema";

// Licensing / attribution unchanged in v37 — re-exported under the v37 name
// so the per-version schema files stay self-contained.
export {
  CcLicenseV3Schema as CcLicenseV37Schema,
  AttributionV3Schema as AttributionV37Schema,
  type CcLicenseV3 as CcLicenseV37,
  type AttributionV3 as AttributionV37,
} from "./bypp.v3.schema";
export {
  ParentAttributionV4Schema as ParentAttributionV37Schema,
  type ParentAttributionV4 as ParentAttributionV37,
} from "./bypp.v4.schema";

export const BeyondPaperV37Schema = z.object({
  // Format metadata
  version: z.literal(37),
  format: z.literal("bypp"),

  // Bundle metadata
  name: z.string(),
  exportedAt: z.string(),
  bundleVersion: z.string(),
  // The bundle's cover. Optional: a bundle with no cover simply omits it,
  // and so does every document produced before v14.
  image: BundleImageV15Schema.optional(),

  // Licensing & attribution
  license: CcLicenseV3Schema,
  licenseVersion: z.literal("4.0"),
  attribution: AttributionV3Schema,
  parentAttribution: ParentAttributionV4Schema.optional(),
  creatorLinks: z.array(z.string().url()).optional(),
  // Everyone else who worked on the bundle, in display order. Absent from
  // every document produced before v29.
  credits: z.array(BundleCreditV29Schema).default([]),
  // Who made its media files, once each (see `artist.v33.schema`); a file
  // points at one through its `artistCredit`. Absent from every document
  // produced before v33.
  artists: z.array(ArtistV33Schema).default([]),

  // What the document reads but does not carry — items another bundle, linked
  // alongside, is expected to provide. Empty for a self-contained document.
  requires: z.array(RequirementV1Schema).default([]),

  // How the document wants its own prose to look. Optional, and absent from
  // every document produced before v25.
  theme: ThemeV25Schema.optional(),

  // Content — every category defaults to `[]`. Producers may omit any
  // unused category to cut file size; readers always see a concrete array.
  dialects: z.array(DialectV3Schema).default([]),
  // Shelves on the entity types (see `entity-subtype.v30.schema`). Absent
  // from every document produced before v30.
  entitySubtypes: z.array(EntitySubtypeV30Schema).default([]),
  entities: z.array(EntityV11Schema).default([]),
  // Copies of entities, each over its model (see `entity-spawn.v3.schema`).
  // Absent from every document produced before v28.
  entitySpawns: z.array(EntitySpawnV3Schema).default([]),
  pages: z.array(PageV1Schema).default([]),
  chunks: z.array(ChunkV12Schema).default([]),
  datasets: z.array(DatasetV6Schema).default([]),
  variables: z.array(VariableV15Schema).default([]),
  widgets: z.array(WidgetV17Schema).default([]),
  sheets: z.array(SheetV9Schema).default([]),
  dataTables: z.array(DataTableV4Schema).default([]),
  randomTables: z.array(RandomTableV7Schema).default([]),
  tags: z.array(TagV3Schema).default([]),
  tagCategories: z.array(TagCategoryV2Schema).default([]),
  scenes: z.array(SceneV2Schema).default([]),
  sceneMaps: z.array(SceneMapV5Schema).default([]),
  sceneBackgrounds: z.array(SceneBackgroundV5Schema).default([]),
  assets: z.array(AssetV4Schema).default([]),
});

export type BeyondPaperV37 = z.infer<typeof BeyondPaperV37Schema>;
