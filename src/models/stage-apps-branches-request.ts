import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the current stage for the branch. */
export const StageAppsBranchesRequest = {
  Production: "PRODUCTION",
  Beta: "BETA",
  Development: "DEVELOPMENT",
  Experimental: "EXPERIMENTAL",
  PullRequest: "PULL_REQUEST",
} as const;
export type StageAppsBranchesRequest =
  | (typeof StageAppsBranchesRequest)[keyof typeof StageAppsBranchesRequest]
  | (string & {});

export const stageAppsBranchesRequestSchema: EnumSchema<StageAppsBranchesRequest> =
  s.enumOf<StageAppsBranchesRequest>(StageAppsBranchesRequest);
