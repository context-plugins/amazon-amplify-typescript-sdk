import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes the type for the job. The job type RELEASE starts a new job with the latest change from
 * the specified branch. This value is available only for apps that are connected to a repository.
 * The job type RETRY retries an existing job. If the job type value is RETRY, the jobId is also
 * required.
 */
export const JobTypeAppsBranchesJobsRequest = {
  Release: "RELEASE",
  Retry: "RETRY",
  Manual: "MANUAL",
  WebHook: "WEB_HOOK",
} as const;
export type JobTypeAppsBranchesJobsRequest =
  | (typeof JobTypeAppsBranchesJobsRequest)[keyof typeof JobTypeAppsBranchesJobsRequest]
  | (string & {});

export const jobTypeAppsBranchesJobsRequestSchema: EnumSchema<JobTypeAppsBranchesJobsRequest> =
  s.enumOf<JobTypeAppsBranchesJobsRequest>(JobTypeAppsBranchesJobsRequest);
