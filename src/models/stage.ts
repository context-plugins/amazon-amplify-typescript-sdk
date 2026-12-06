import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Describes the current stage for the autocreated branch. */
export const Stage = {
  Production: "PRODUCTION",
  Beta: "BETA",
  Development: "DEVELOPMENT",
  Experimental: "EXPERIMENTAL",
  PullRequest: "PULL_REQUEST",
} as const;
export type Stage = (typeof Stage)[keyof typeof Stage] | (string & {});

export const stageSchema: EnumSchema<Stage> = s.enumOf<Stage>(Stage);
