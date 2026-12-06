import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  jobTypeAppsBranchesJobsRequestSchema,
  type JobTypeAppsBranchesJobsRequest,
} from "./job-type-apps-branches-jobs-request.js";

export type AppsBranchesJobsRequest = {
  /** The unique ID for an existing job. This is required if the value of jobType is RETRY. */
  jobId?: string;
  /**
   * Describes the type for the job. The job type RELEASE starts a new job with the latest change
   * from the specified branch. This value is available only for apps that are connected to a
   * repository. The job type RETRY retries an existing job. If the job type value is RETRY, the
   * jobId is also required.
   */
  jobType: JobTypeAppsBranchesJobsRequest;
  /** A descriptive reason for starting the job. */
  jobReason?: string;
  /** The commit ID from a third-party repository provider for the job. */
  commitId?: string;
  /** The commit message from a third-party repository provider for the job. */
  commitMessage?: string;
  /** The commit date and time for the job. */
  commitTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsBranchesJobsRequestSchema: Schema<AppsBranchesJobsRequest> =
  s.object<AppsBranchesJobsRequest>(
    {
      jobId: s.optional(s.string()),
      jobType: jobTypeAppsBranchesJobsRequestSchema,
      jobReason: s.optional(s.string()),
      commitId: s.optional(s.string()),
      commitMessage: s.optional(s.string()),
      commitTime: s.optional(s.dateTime()),
    },
    { additionalProperties: s.json() },
  );
