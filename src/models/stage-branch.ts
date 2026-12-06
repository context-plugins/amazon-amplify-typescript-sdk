import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current stage for the branch that is part of an Amplify app. */
export const StageBranch = {
  Production: "PRODUCTION",
  Beta: "BETA",
  Development: "DEVELOPMENT",
  Experimental: "EXPERIMENTAL",
  PullRequest: "PULL_REQUEST",
} as const;
export type StageBranch = (typeof StageBranch)[keyof typeof StageBranch] | (string & {});

export const stageBranchSchema: EnumSchema<StageBranch> = s.enumOf<StageBranch>(StageBranch);
