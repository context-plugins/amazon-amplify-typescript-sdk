import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSummarySchema, type JobSummary } from "./job-summary.js";

export type StartJobResult = {
  jobSummary: JobSummary;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startJobResultSchema: Schema<StartJobResult> = s.object<StartJobResult>(
  {
    jobSummary: jobSummarySchema,
  },
  { additionalProperties: s.json() },
);
