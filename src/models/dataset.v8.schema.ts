/**
 * Dataset schema as **introduced in bypp format v40** — v7 without
 * `laneWidgetUids`. A dataset shows nothing in play of its own any more:
 * what shows there is an attributes set's (`attributes-set.v40`).
 *
 * This file MUST NOT be modified once shipped.
 */

import type { z } from "zod/v3";
import { DatasetV7Schema } from "./dataset.v7.schema";

export const DatasetV8Schema = DatasetV7Schema.omit({ laneWidgetUids: true });

export type DatasetV8 = z.infer<typeof DatasetV8Schema>;
