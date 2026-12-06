import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appSchema, type App } from "./app.js";

export type CreateAppResult = {
  app: App;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAppResultSchema: Schema<CreateAppResult> = s.object<CreateAppResult>(
  {
    app: appSchema,
  },
  { additionalProperties: s.json() },
);
