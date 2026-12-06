import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppsBranchesDeploymentsRequest = {
  /**
   * An optional file map that contains the file name as the key and the file content md5 hash as
   * the value. If this argument is provided, the service will generate a unique upload URL per
   * file. Otherwise, the service will only generate a single upload URL for the zipped files.
   */
  fileMap?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsBranchesDeploymentsRequestSchema: Schema<AppsBranchesDeploymentsRequest> =
  s.object<AppsBranchesDeploymentsRequest>(
    {
      fileMap: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
