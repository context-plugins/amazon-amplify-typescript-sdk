import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backendEnvironmentSchema, type BackendEnvironment } from "./backend-environment.js";

export type DeleteBackendEnvironmentResult = {
  backendEnvironment: BackendEnvironment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBackendEnvironmentResultSchema: Schema<DeleteBackendEnvironmentResult> =
  s.object<DeleteBackendEnvironmentResult>(
    {
      backendEnvironment: backendEnvironmentSchema,
    },
    { additionalProperties: s.json() },
  );
