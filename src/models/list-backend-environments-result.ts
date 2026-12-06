import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { backendEnvironmentSchema, type BackendEnvironment } from "./backend-environment.js";

export type ListBackendEnvironmentsResult = {
  /** The list of backend environments for an Amplify app. */
  backendEnvironments: BackendEnvironment[];
  /**
   * A pagination token. If a non-null pagination token is returned in a result, pass its value in
   * another request to retrieve more entries.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBackendEnvironmentsResultSchema: Schema<ListBackendEnvironmentsResult> =
  s.object<ListBackendEnvironmentsResult>(
    {
      backendEnvironments: s.array(s.lazy(() => backendEnvironmentSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
