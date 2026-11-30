/**
 * Dataset schema as **introduced in bypp format v36** — v4 plus
 * `laneWidgetUids`, the widgets the dataset shows in play, in the lanes over
 * the selected character's bar: the HP bar of a Character sheet dataset.
 *
 * Those widgets are the dataset's own, entirely apart from its sheet's: a
 * widget listed here carries a `lane` (`widget.v17`) and is never listed in
 * any sheet's `widgetUids`. A dataset may have lane widgets and no sheet at
 * all.
 *
 * Order in the array means nothing: the lane's widgets are ordered by each
 * one's `lane.weight`, across every dataset of the same character.
 *
 * This file MUST NOT be modified once shipped.
 */

import { z } from "zod/v3";
import { WidgetUidSchema } from "../uid";
import { DatasetV4Schema } from "./dataset.v4.schema";

export const DatasetV5Schema = DatasetV4Schema.extend({
  laneWidgetUids: z.array(WidgetUidSchema).optional(),
});

export type DatasetV5 = z.infer<typeof DatasetV5Schema>;
