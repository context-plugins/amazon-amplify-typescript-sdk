import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProductionBranch = {
  /** The last deploy time of the production branch. */
  lastDeployTime?: Date;
  /** The status of the production branch. */
  status?: string;
  /** The thumbnail URL for the production branch. */
  thumbnailUrl?: string;
  /** The branch name for the production branch. */
  branchName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const productionBranchSchema: Schema<ProductionBranch> = s.object<ProductionBranch>(
  {
    lastDeployTime: s.optional(s.dateTime()),
    status: s.optional(s.string()),
    thumbnailUrl: s.optional(s.string()),
    branchName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
