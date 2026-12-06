import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { branchSchema, type Branch } from "./branch.js";

export type GetBranchResult = {
  branch: Branch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getBranchResultSchema: Schema<GetBranchResult> = s.object<GetBranchResult>(
  {
    branch: branchSchema,
  },
  { additionalProperties: s.json() },
);
