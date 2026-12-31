import { readdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it, test } from "vitest";
import * as v10 from "./v10";
import * as v11 from "./v11";
import * as v12 from "./v12";
import * as v13 from "./v13";
import * as v14 from "./v14";
import * as v15 from "./v15";
import * as v16 from "./v16";
import * as v17 from "./v17";
import * as v18 from "./v18";
import * as v19 from "./v19";
import * as v20 from "./v20";
import * as v21 from "./v21";
import * as v22 from "./v22";
import * as v23 from "./v23";
import * as v24 from "./v24";
import * as v25 from "./v25";
import * as v26 from "./v26";
import * as v27 from "./v27";
import * as v28 from "./v28";
import * as v29 from "./v29";
import * as v30 from "./v30";
import * as v31 from "./v31";
import * as v32 from "./v32";
import * as v33 from "./v33";
import * as v34 from "./v34";
import * as v35 from "./v35";
import * as v36 from "./v36";
import * as v37 from "./v37";
import * as v38 from "./v38";
import * as v39 from "./v39";
import * as v40 from "./v40";
import * as v41 from "./v41";
import * as v42 from "./v42";
import * as v43 from "./v43";
import * as v44 from "./v44";
import * as v45 from "./v45";
import * as v46 from "./v46";
import * as v47 from "./v47";
import * as v48 from "./v48";
import * as v49 from "./v49";
import * as v50 from "./v50";
import * as v51 from "./v51";
import * as v9 from "./v9";

/**
 * A frozen entry announces the version it is: a consumer pinned to
 * `bypp-format/vN` stamps that number on the documents it writes, and the
 * schema of the same entry accepts nothing else. An entry copied from its
 * predecessor and left unedited writes documents its own schema rejects.
 *
 * Adding `vN.ts` without adding it here fails the last test below.
 */
const ENTRIES: Record<number, { BYPP_FORMAT_VERSION: number }> = {
  9: v9,
  10: v10,
  11: v11,
  12: v12,
  13: v13,
  14: v14,
  15: v15,
  16: v16,
  17: v17,
  18: v18,
  19: v19,
  20: v20,
  21: v21,
  22: v22,
  23: v23,
  24: v24,
  25: v25,
  26: v26,
  27: v27,
  28: v28,
  29: v29,
  30: v30,
  31: v31,
  32: v32,
  33: v33,
  34: v34,
  35: v35,
  36: v36,
  37: v37,
  38: v38,
  39: v39,
  40: v40,
  41: v41,
  42: v42,
  43: v43,
  44: v44,
  45: v45,
  46: v46,
  47: v47,
  48: v48,
  49: v49,
  50: v50,
  51: v51,
};

const SRC = dirname(fileURLToPath(import.meta.url));

const shippedEntries = () =>
  readdirSync(SRC)
    .map((file) => /^v(\d+)\.ts$/.exec(file))
    .filter((match) => match !== null)
    .map((match) => Number(match[1]))
    .sort((a, b) => a - b);

describe("frozen entries", () => {
  test.each(Object.entries(ENTRIES))(
    "v%s announces its own version",
    (version, entry) => {
      expect(entry.BYPP_FORMAT_VERSION).toBe(Number(version));
    },
  );

  it("covers every entry the package ships", () => {
    expect(
      Object.keys(ENTRIES)
        .map(Number)
        .sort((a, b) => a - b),
    ).toEqual(shippedEntries());
  });
});
