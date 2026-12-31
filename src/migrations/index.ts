import type { z } from "zod/v3";
import { BeyondPaperV1Schema } from "../schemas/bypp.v1.schema";
import { BeyondPaperV2Schema } from "../schemas/bypp.v2.schema";
import { BeyondPaperV3Schema } from "../schemas/bypp.v3.schema";
import { BeyondPaperV4Schema } from "../schemas/bypp.v4.schema";
import { BeyondPaperV5Schema } from "../schemas/bypp.v5.schema";
import { BeyondPaperV6Schema } from "../schemas/bypp.v6.schema";
import { BeyondPaperV7Schema } from "../schemas/bypp.v7.schema";
import { BeyondPaperV8Schema } from "../schemas/bypp.v8.schema";
import { BeyondPaperV9Schema } from "../schemas/bypp.v9.schema";
import { BeyondPaperV10Schema } from "../schemas/bypp.v10.schema";
import { BeyondPaperV11Schema } from "../schemas/bypp.v11.schema";
import { BeyondPaperV12Schema } from "../schemas/bypp.v12.schema";
import { BeyondPaperV13Schema } from "../schemas/bypp.v13.schema";
import { BeyondPaperV14Schema } from "../schemas/bypp.v14.schema";
import { BeyondPaperV15Schema } from "../schemas/bypp.v15.schema";
import { BeyondPaperV16Schema } from "../schemas/bypp.v16.schema";
import { BeyondPaperV17Schema } from "../schemas/bypp.v17.schema";
import { BeyondPaperV18Schema } from "../schemas/bypp.v18.schema";
import { BeyondPaperV19Schema } from "../schemas/bypp.v19.schema";
import { BeyondPaperV20Schema } from "../schemas/bypp.v20.schema";
import { BeyondPaperV21Schema } from "../schemas/bypp.v21.schema";
import { BeyondPaperV22Schema } from "../schemas/bypp.v22.schema";
import { BeyondPaperV23Schema } from "../schemas/bypp.v23.schema";
import { BeyondPaperV24Schema } from "../schemas/bypp.v24.schema";
import { BeyondPaperV25Schema } from "../schemas/bypp.v25.schema";
import { BeyondPaperV26Schema } from "../schemas/bypp.v26.schema";
import { BeyondPaperV27Schema } from "../schemas/bypp.v27.schema";
import { BeyondPaperV28Schema } from "../schemas/bypp.v28.schema";
import { BeyondPaperV29Schema } from "../schemas/bypp.v29.schema";
import { BeyondPaperV30Schema } from "../schemas/bypp.v30.schema";
import { BeyondPaperV31Schema } from "../schemas/bypp.v31.schema";
import { BeyondPaperV32Schema } from "../schemas/bypp.v32.schema";
import { BeyondPaperV33Schema } from "../schemas/bypp.v33.schema";
import { BeyondPaperV34Schema } from "../schemas/bypp.v34.schema";
import { BeyondPaperV35Schema } from "../schemas/bypp.v35.schema";
import { BeyondPaperV36Schema } from "../schemas/bypp.v36.schema";
import { BeyondPaperV37Schema } from "../schemas/bypp.v37.schema";
import { BeyondPaperV38Schema } from "../schemas/bypp.v38.schema";
import { BeyondPaperV39Schema } from "../schemas/bypp.v39.schema";
import { BeyondPaperV40Schema } from "../schemas/bypp.v40.schema";
import { BeyondPaperV41Schema } from "../schemas/bypp.v41.schema";
import { BeyondPaperV42Schema } from "../schemas/bypp.v42.schema";
import { BeyondPaperV43Schema } from "../schemas/bypp.v43.schema";
import { BeyondPaperV44Schema } from "../schemas/bypp.v44.schema";
import { BeyondPaperV45Schema } from "../schemas/bypp.v45.schema";
import { BeyondPaperV46Schema } from "../schemas/bypp.v46.schema";
import { BeyondPaperV47Schema } from "../schemas/bypp.v47.schema";
import { BeyondPaperV48Schema } from "../schemas/bypp.v48.schema";
import { BeyondPaperV49Schema } from "../schemas/bypp.v49.schema";
import { BeyondPaperV50Schema } from "../schemas/bypp.v50.schema";
import { BeyondPaperV51Schema } from "../schemas/bypp.v51.schema";
import { BYPP_FORMAT_VERSION } from "../version";
import type { Migrator } from "./types";
import { v1ToV2 } from "./v1-to-v2";
import { v2ToV1 } from "./v2-to-v1";
import { v2ToV3 } from "./v2-to-v3";
import { v3ToV2 } from "./v3-to-v2";
import { v3ToV4 } from "./v3-to-v4";
import { v4ToV3 } from "./v4-to-v3";
import { v4ToV5 } from "./v4-to-v5";
import { v5ToV4 } from "./v5-to-v4";
import { v5ToV6 } from "./v5-to-v6";
import { v6ToV5 } from "./v6-to-v5";
import { v6ToV7 } from "./v6-to-v7";
import { v7ToV6 } from "./v7-to-v6";
import { v7ToV8 } from "./v7-to-v8";
import { v8ToV7 } from "./v8-to-v7";
import { v8ToV9 } from "./v8-to-v9";
import { v9ToV8 } from "./v9-to-v8";
import { v9ToV10 } from "./v9-to-v10";
import { v10ToV9 } from "./v10-to-v9";
import { v10ToV11 } from "./v10-to-v11";
import { v11ToV10 } from "./v11-to-v10";
import { v11ToV12 } from "./v11-to-v12";
import { v12ToV11 } from "./v12-to-v11";
import { v12ToV13 } from "./v12-to-v13";
import { v13ToV12 } from "./v13-to-v12";
import { v13ToV14 } from "./v13-to-v14";
import { v14ToV13 } from "./v14-to-v13";
import { v14ToV15 } from "./v14-to-v15";
import { v15ToV14 } from "./v15-to-v14";
import { v15ToV16 } from "./v15-to-v16";
import { v16ToV15 } from "./v16-to-v15";
import { v16ToV17 } from "./v16-to-v17";
import { v17ToV16 } from "./v17-to-v16";
import { v17ToV18 } from "./v17-to-v18";
import { v18ToV17 } from "./v18-to-v17";
import { v18ToV19 } from "./v18-to-v19";
import { v19ToV18 } from "./v19-to-v18";
import { v19ToV20 } from "./v19-to-v20";
import { v20ToV19 } from "./v20-to-v19";
import { v20ToV21 } from "./v20-to-v21";
import { v21ToV20 } from "./v21-to-v20";
import { v21ToV22 } from "./v21-to-v22";
import { v22ToV21 } from "./v22-to-v21";
import { v22ToV23 } from "./v22-to-v23";
import { v23ToV22 } from "./v23-to-v22";
import { v23ToV24 } from "./v23-to-v24";
import { v24ToV23 } from "./v24-to-v23";
import { v24ToV25 } from "./v24-to-v25";
import { v25ToV24 } from "./v25-to-v24";
import { v25ToV26 } from "./v25-to-v26";
import { v26ToV25 } from "./v26-to-v25";
import { v26ToV27 } from "./v26-to-v27";
import { v27ToV26 } from "./v27-to-v26";
import { v27ToV28 } from "./v27-to-v28";
import { v28ToV27 } from "./v28-to-v27";
import { v28ToV29 } from "./v28-to-v29";
import { v29ToV28 } from "./v29-to-v28";
import { v29ToV30 } from "./v29-to-v30";
import { v30ToV29 } from "./v30-to-v29";
import { v30ToV31 } from "./v30-to-v31";
import { v31ToV30 } from "./v31-to-v30";
import { v31ToV32 } from "./v31-to-v32";
import { v32ToV31 } from "./v32-to-v31";
import { v32ToV33 } from "./v32-to-v33";
import { v33ToV32 } from "./v33-to-v32";
import { v33ToV34 } from "./v33-to-v34";
import { v34ToV33 } from "./v34-to-v33";
import { v34ToV35 } from "./v34-to-v35";
import { v35ToV34 } from "./v35-to-v34";
import { v35ToV36 } from "./v35-to-v36";
import { v36ToV35 } from "./v36-to-v35";
import { v36ToV37 } from "./v36-to-v37";
import { v37ToV36 } from "./v37-to-v36";
import { v37ToV38 } from "./v37-to-v38";
import { v38ToV37 } from "./v38-to-v37";
import { v38ToV39 } from "./v38-to-v39";
import { v39ToV38 } from "./v39-to-v38";
import { v39ToV40 } from "./v39-to-v40";
import { v40ToV39 } from "./v40-to-v39";
import { v40ToV41 } from "./v40-to-v41";
import { v41ToV40 } from "./v41-to-v40";
import { v41ToV42 } from "./v41-to-v42";
import { v42ToV41 } from "./v42-to-v41";
import { v42ToV43 } from "./v42-to-v43";
import { v43ToV42 } from "./v43-to-v42";
import { v43ToV44 } from "./v43-to-v44";
import { v44ToV43 } from "./v44-to-v43";
import { v44ToV45 } from "./v44-to-v45";
import { v45ToV44 } from "./v45-to-v44";
import { v45ToV46 } from "./v45-to-v46";
import { v46ToV45 } from "./v46-to-v45";
import { v46ToV47 } from "./v46-to-v47";
import { v47ToV46 } from "./v47-to-v46";
import { v47ToV48 } from "./v47-to-v48";
import { v48ToV47 } from "./v48-to-v47";
import { v48ToV49 } from "./v48-to-v49";
import { v49ToV48 } from "./v49-to-v48";
import { v49ToV50 } from "./v49-to-v50";
import { v50ToV49 } from "./v50-to-v49";
import { v50ToV51 } from "./v50-to-v51";
import { v51ToV50 } from "./v51-to-v50";

// The registry holds heterogeneous migrators (each with its own typed input
// and output). Function parameters are contravariant, so `Migrator<V1, V2>`
// is NOT a subtype of `Migrator<unknown, unknown>`. We widen the input to
// `any` for storage — runtime safety is guaranteed by the validation steps
// in `migrate()` below, which parse the input against its source version's
// schema before handing it to the migrator, and the output against the
// target version's schema after.
type MigrationEntry = (raw: any) => unknown;

/**
 * Forward migrations (upgrades). `MIGRATIONS[N]` migrates a bundle from
 * version N to version N+1. Each forward step typically adds capability;
 * the migrator is non-lossy by construction.
 *
 * To add a new upgrade step:
 *   1. Create `vN-to-v(N+1).ts` exporting a typed `Migrator<BeyondPaperVN, BeyondPaperV(N+1)>`.
 *   2. Register it here under `[N]`.
 *   3. Register the new version's schema in `SCHEMA_BY_VERSION`.
 *   4. Add a matching down migration under `DOWN_MIGRATIONS[N+1]`.
 *   5. Bump `BYPP_FORMAT_VERSION` in `version.ts`.
 *
 * Forward migrations must never be removed once shipped — bundles in the
 * wild rely on them.
 */
export const MIGRATIONS: Readonly<Record<number, MigrationEntry>> = {
  1: v1ToV2,
  2: v2ToV3,
  3: v3ToV4,
  4: v4ToV5,
  5: v5ToV6,
  6: v6ToV7,
  7: v7ToV8,
  8: v8ToV9,
  9: v9ToV10,
  10: v10ToV11,
  11: v11ToV12,
  12: v12ToV13,
  13: v13ToV14,
  14: v14ToV15,
  15: v15ToV16,
  16: v16ToV17,
  17: v17ToV18,
  18: v18ToV19,
  19: v19ToV20,
  20: v20ToV21,
  21: v21ToV22,
  22: v22ToV23,
  23: v23ToV24,
  24: v24ToV25,
  25: v25ToV26,
  26: v26ToV27,
  27: v27ToV28,
  28: v28ToV29,
  29: v29ToV30,
  30: v30ToV31,
  31: v31ToV32,
  32: v32ToV33,
  33: v33ToV34,
  34: v34ToV35,
  35: v35ToV36,
  36: v36ToV37,
  37: v37ToV38,
  38: v38ToV39,
  39: v39ToV40,
  40: v40ToV41,
  41: v41ToV42,
  42: v42ToV43,
  43: v43ToV44,
  44: v44ToV45,
  45: v45ToV46,
  46: v46ToV47,
  47: v47ToV48,
  48: v48ToV49,
  49: v49ToV50,
  50: v50ToV51,
};

/**
 * Backward migrations (downgrades). `DOWN_MIGRATIONS[N]` migrates a bundle
 * from version N to version N-1.
 *
 * **Lossy by construction**: anything introduced at version N is stripped
 * when going back to N-1. Used by producers who want to emit older formats
 * for compatibility with readers stuck on earlier versions of `bypp-format`.
 *
 * Each downgrade step is the symmetric counterpart of the matching forward
 * migration. The chain composes: `migrate(rawV5, 1)` walks v5 → v4 → … → v1
 * through `DOWN_MIGRATIONS[5]`, `[4]`, `[3]`, `[2]`.
 *
 * Like forward migrations, these must never be removed once shipped.
 */
export const DOWN_MIGRATIONS: Readonly<Record<number, MigrationEntry>> = {
  2: v2ToV1,
  3: v3ToV2,
  4: v4ToV3,
  5: v5ToV4,
  6: v6ToV5,
  7: v7ToV6,
  8: v8ToV7,
  9: v9ToV8,
  10: v10ToV9,
  11: v11ToV10,
  12: v12ToV11,
  13: v13ToV12,
  14: v14ToV13,
  15: v15ToV14,
  16: v16ToV15,
  17: v17ToV16,
  18: v18ToV17,
  19: v19ToV18,
  20: v20ToV19,
  21: v21ToV20,
  22: v22ToV21,
  23: v23ToV22,
  24: v24ToV23,
  25: v25ToV24,
  26: v26ToV25,
  27: v27ToV26,
  28: v28ToV27,
  29: v29ToV28,
  30: v30ToV29,
  31: v31ToV30,
  32: v32ToV31,
  33: v33ToV32,
  34: v34ToV33,
  35: v35ToV34,
  36: v36ToV35,
  37: v37ToV36,
  38: v38ToV37,
  39: v39ToV38,
  40: v40ToV39,
  41: v41ToV40,
  42: v42ToV41,
  43: v43ToV42,
  44: v44ToV43,
  45: v45ToV44,
  46: v46ToV45,
  47: v47ToV46,
  48: v48ToV47,
  49: v49ToV48,
  50: v50ToV49,
  51: v51ToV50,
};

/**
 * Registry of frozen per-version schemas, keyed by their version number.
 * Used by `migrate()` to:
 *  - pre-validate the input against its source version's schema (early,
 *    precise errors pointing at the offending field in the original file)
 *  - validate the output of every step against the target version's schema
 *    (catches broken migrators).
 */
export const SCHEMA_BY_VERSION: Readonly<Record<number, z.ZodTypeAny>> = {
  1: BeyondPaperV1Schema,
  2: BeyondPaperV2Schema,
  3: BeyondPaperV3Schema,
  4: BeyondPaperV4Schema,
  5: BeyondPaperV5Schema,
  6: BeyondPaperV6Schema,
  7: BeyondPaperV7Schema,
  8: BeyondPaperV8Schema,
  9: BeyondPaperV9Schema,
  10: BeyondPaperV10Schema,
  11: BeyondPaperV11Schema,
  12: BeyondPaperV12Schema,
  13: BeyondPaperV13Schema,
  14: BeyondPaperV14Schema,
  15: BeyondPaperV15Schema,
  16: BeyondPaperV16Schema,
  17: BeyondPaperV17Schema,
  18: BeyondPaperV18Schema,
  19: BeyondPaperV19Schema,
  20: BeyondPaperV20Schema,
  21: BeyondPaperV21Schema,
  22: BeyondPaperV22Schema,
  23: BeyondPaperV23Schema,
  24: BeyondPaperV24Schema,
  25: BeyondPaperV25Schema,
  26: BeyondPaperV26Schema,
  27: BeyondPaperV27Schema,
  28: BeyondPaperV28Schema,
  29: BeyondPaperV29Schema,
  30: BeyondPaperV30Schema,
  31: BeyondPaperV31Schema,
  32: BeyondPaperV32Schema,
  33: BeyondPaperV33Schema,
  34: BeyondPaperV34Schema,
  35: BeyondPaperV35Schema,
  36: BeyondPaperV36Schema,
  37: BeyondPaperV37Schema,
  38: BeyondPaperV38Schema,
  39: BeyondPaperV39Schema,
  40: BeyondPaperV40Schema,
  41: BeyondPaperV41Schema,
  42: BeyondPaperV42Schema,
  43: BeyondPaperV43Schema,
  44: BeyondPaperV44Schema,
  45: BeyondPaperV45Schema,
  46: BeyondPaperV46Schema,
  47: BeyondPaperV47Schema,
  48: BeyondPaperV48Schema,
  49: BeyondPaperV49Schema,
  50: BeyondPaperV50Schema,
  51: BeyondPaperV51Schema,
};

/**
 * Walk a bundle from its current `version` to `targetVersion`, in either
 * direction.
 *
 * - **Upgrade** (`targetVersion > current`): applies `MIGRATIONS[current]`
 *   step by step. Non-lossy.
 * - **Downgrade** (`targetVersion < current`): applies
 *   `DOWN_MIGRATIONS[current]` step by step. Lossy — features introduced
 *   between the two versions are stripped.
 * - **No-op** (`targetVersion === current`): just pre-validates against the
 *   source schema and returns.
 *
 * The output is `unknown`; the caller typically does
 * `SCHEMA_BY_VERSION[targetVersion].parse(migrate(raw, targetVersion))` to
 * recover the typed bundle.
 *
 * Throws if:
 *  - `raw` is not an object or lacks a numeric `version` field
 *  - a step is missing in the chain (e.g. `DOWN_MIGRATIONS[7]` missing)
 *  - the input doesn't conform to its claimed source version's schema
 *  - an intermediate output fails its target version's schema validation
 *  - a migrator forgets to set `version` correctly on its output
 */
export const migrate = (
  raw: unknown,
  targetVersion: number = BYPP_FORMAT_VERSION,
): unknown => {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("migrate: input is not an object");
  }
  if (
    !("version" in raw) ||
    typeof (raw as { version: unknown }).version !== "number"
  ) {
    throw new Error("migrate: input is missing a numeric `version` field");
  }

  let current: unknown = raw;
  let currentVersion = (raw as { version: number }).version;

  // Pre-validate the input against its source version's schema. Failure
  // here means the file claims to be vN but doesn't actually conform — we
  // surface the offending field BEFORE running any migrator.
  const sourceSchema = SCHEMA_BY_VERSION[currentVersion];
  if (sourceSchema) {
    current = parseOrThrow(sourceSchema, current, currentVersion, "input");
  }

  // Upgrade direction
  while (currentVersion < targetVersion) {
    const step = MIGRATIONS[currentVersion];
    if (!step) {
      throw new Error(
        `migrate: no upgrade registered from v${currentVersion} to v${
          currentVersion + 1
        }`,
      );
    }
    current = step(current);
    currentVersion++;
    assertVersionBumped(current, currentVersion);
    current = validateStep(current, currentVersion);
  }

  // Downgrade direction
  while (currentVersion > targetVersion) {
    const step = DOWN_MIGRATIONS[currentVersion];
    if (!step) {
      throw new Error(
        `migrate: no downgrade registered from v${currentVersion} to v${
          currentVersion - 1
        }`,
      );
    }
    current = step(current);
    currentVersion--;
    assertVersionBumped(current, currentVersion);
    current = validateStep(current, currentVersion);
  }

  return current;
};

// ─── Internals ────────────────────────────────────────────────────

const parseOrThrow = (
  schema: z.ZodTypeAny,
  value: unknown,
  version: number,
  label: "input" | "step output",
): unknown => {
  const result = schema.safeParse(value);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  ${i.path.join(".")}: ${i.message}`)
      .join("\n");
    const prefix =
      label === "input"
        ? `migrate: input does not conform to v${version} schema`
        : `migrate: step output for v${version} failed validation`;
    throw new Error(`${prefix}:\n${issues}`);
  }
  return result.data;
};

const assertVersionBumped = (current: unknown, expected: number): void => {
  const observed =
    typeof current === "object" &&
    current !== null &&
    "version" in current &&
    typeof (current as { version: unknown }).version === "number"
      ? (current as { version: number }).version
      : null;

  if (observed !== expected) {
    throw new Error(
      `migrate: step did not set output.version to v${expected} (got ${observed})`,
    );
  }
};

const validateStep = (current: unknown, version: number): unknown => {
  const schema = SCHEMA_BY_VERSION[version];
  if (!schema) {
    return current;
  }
  return parseOrThrow(schema, current, version, "step output");
};

export type { Migrator } from "./types";
