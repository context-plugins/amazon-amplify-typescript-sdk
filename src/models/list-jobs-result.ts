import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobSummarySchema, type JobSummary } from "./job-summary.js";

export type ListJobsResult = {
  /** The result structure for the list job result request. */
  jobSummaries: JobSummary[];
  /**
   * A pagination token. If non-null the pagination token is returned in a result. Pass its value in
   * another request to retrieve more entries.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listJobsResultSchema: Schema<ListJobsResult> = s.object<ListJobsResult>(
  {
    jobSummaries: s.array(s.lazy(() => jobSummarySchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
