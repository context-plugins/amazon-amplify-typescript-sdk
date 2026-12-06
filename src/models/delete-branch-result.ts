import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { branchSchema, type Branch } from "./branch.js";

export type DeleteBranchResult = {
  branch: Branch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteBranchResultSchema: Schema<DeleteBranchResult> = s.object<DeleteBranchResult>(
  {
    branch: branchSchema,
  },
  { additionalProperties: s.json() },
);
