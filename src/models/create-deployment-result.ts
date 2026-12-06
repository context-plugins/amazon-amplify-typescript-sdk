import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDeploymentResult = {
  /** The job ID for this deployment. will supply to start deployment api. */
  jobId?: string;
  /**
   * When the fileMap argument is provided in the request, fileUploadUrls will contain a map of file
   * names to upload URLs.
   */
  fileUploadUrls: Record<string, string>;
  /** When the fileMap argument is not provided in the request, this zipUploadUrl is returned. */
  zipUploadUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDeploymentResultSchema: Schema<CreateDeploymentResult> = s.object<CreateDeploymentResult>(
  {
    jobId: s.optional(s.string()),
    fileUploadUrls: s.record(s.string(), s.string()),
    zipUploadUrl: s.string(),
  },
  { additionalProperties: s.json() },
);
