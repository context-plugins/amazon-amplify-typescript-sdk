import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobTypeSchema, type JobType } from "./job-type.js";
import { sourceUrlTypeSchema, type SourceUrlType } from "./source-url-type.js";
import { statusSchema, type Status } from "./status.js";

export type JobSummary = {
  /** The Amazon Resource Name (ARN) for the job. */
  jobArn: string;
  /** The unique ID for the job. */
  jobId: string;
  /** The commit ID from a third-party repository provider for the job. */
  commitId: string;
  /** The commit message from a third-party repository provider for the job. */
  commitMessage: string;
  /** The commit date and time for the job. */
  commitTime: Date;
  /** The start date and time for the job. */
  startTime: Date;
  /** The current status for the job. */
  status: Status;
  /** The end date and time for the job. */
  endTime?: Date;
  /**
   * The type for the job. If the value is RELEASE, the job was manually released from its source by
   * using the StartJob API. This value is available only for apps that are connected to a
   * repository. If the value is RETRY, the job was manually retried using the StartJob API. If the
   * value is WEB_HOOK, the job was automatically triggered by webhooks. If the value is MANUAL, the
   * job is for a manually deployed app. Manually deployed apps are not connected to a Git
   * repository.
   */
  jobType: JobType;
  /**
   * The source URL for the files to deploy. The source URL can be either an HTTP GET URL that is
   * publicly accessible and downloads a single .zip file, or an Amazon S3 bucket and prefix.
   */
  sourceUrl?: string;
  /**
   * The type of source specified by the sourceURL. If the value is ZIP, the source is a .zip file.
   * If the value is BUCKET_PREFIX, the source is an Amazon S3 bucket and prefix. If no value is
   * specified, the default is ZIP.
   */
  sourceUrlType?: SourceUrlType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobSummarySchema: Schema<JobSummary> = s.object<JobSummary>(
  {
    jobArn: s.string(),
    jobId: s.string(),
    commitId: s.string(),
    commitMessage: s.string(),
    commitTime: s.dateTime(),
    startTime: s.dateTime(),
    status: statusSchema,
    endTime: s.optional(s.dateTime()),
    jobType: jobTypeSchema,
    sourceUrl: s.optional(s.string()),
    sourceUrlType: s.optional(s.lazy(() => sourceUrlTypeSchema)),
  },
  { additionalProperties: s.json() },
);
