import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { branchSchema, type Branch } from "./branch.js";

export type ListBranchesResult = {
  /** A list of branches for an Amplify app. */
  branches: Branch[];
  /**
   * A pagination token. If a non-null pagination token is returned in a result, pass its value in
   * another request to retrieve more entries.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBranchesResultSchema: Schema<ListBranchesResult> = s.object<ListBranchesResult>(
  {
    branches: s.array(s.lazy(() => branchSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
