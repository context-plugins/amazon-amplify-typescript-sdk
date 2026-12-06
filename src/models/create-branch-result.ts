import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { branchSchema, type Branch } from "./branch.js";

export type CreateBranchResult = {
  branch: Branch;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createBranchResultSchema: Schema<CreateBranchResult> = s.object<CreateBranchResult>(
  {
    branch: branchSchema,
  },
  { additionalProperties: s.json() },
);
