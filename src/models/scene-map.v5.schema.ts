/**
 * Scene map models, as of **bypp format v33**: a map credits its file by
 * reference to an artist (`artistCredit`, see `with-artist-credit.v1.schema`)
 * instead of v4's written-out `credit`.
 */

import { z } from "zod/v3";
import { WithArtistCreditV1Schema } from "../mixins/with-artist-credit.v1.schema";
import {
  CustomImageSceneMapV4Schema,
  CustomVideoSceneMapV4Schema,
} from "./scene-map.v4.schema";

export const CustomImageSceneMapV5Schema = CustomImageSceneMapV4Schema.omit({
  credit: true,
}).merge(WithArtistCreditV1Schema);
export type CustomImageSceneMapV5 = z.infer<typeof CustomImageSceneMapV5Schema>;

export const CustomVideoSceneMapV5Schema = CustomVideoSceneMapV4Schema.omit({
  credit: true,
}).merge(WithArtistCreditV1Schema);
export type CustomVideoSceneMapV5 = z.infer<typeof CustomVideoSceneMapV5Schema>;

export const SceneMapV5Schema = z.discriminatedUnion("type", [
  CustomImageSceneMapV5Schema,
  CustomVideoSceneMapV5Schema,
]);
export type SceneMapV5 = z.infer<typeof SceneMapV5Schema>;
