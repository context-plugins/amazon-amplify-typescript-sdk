import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appSchema, type App } from "./app.js";

export type UpdateAppResult = {
  app: App;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateAppResultSchema: Schema<UpdateAppResult> = s.object<UpdateAppResult>(
  {
    app: appSchema,
  },
  { additionalProperties: s.json() },
);
