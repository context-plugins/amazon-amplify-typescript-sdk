import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusStepSchema, type StatusStep } from "./status-step.js";

export type Step = {
  /** The name of the execution step. */
  stepName: string;
  /** The start date and time of the execution step. */
  startTime: Date;
  /** The status of the execution step. */
  status: StatusStep;
  /** The end date and time of the execution step. */
  endTime: Date;
  /** The URL to the logs for the execution step. */
  logUrl?: string;
  /** The URL to the build artifact for the execution step. */
  artifactsUrl?: string;
  /** The URL to the test artifact for the execution step. */
  testArtifactsUrl?: string;
  /** The URL to the test configuration for the execution step. */
  testConfigUrl?: string;
  /** The list of screenshot URLs for the execution step, if relevant. */
  screenshots?: Record<string, string>;
  /** The reason for the current step status. */
  statusReason?: string;
  /** The context for the current step. Includes a build image if the step is build. */
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stepSchema: Schema<Step> = s.object<Step>(
  {
    stepName: s.string(),
    startTime: s.dateTime(),
    status: statusStepSchema,
    endTime: s.dateTime(),
    logUrl: s.optional(s.string()),
    artifactsUrl: s.optional(s.string()),
    testArtifactsUrl: s.optional(s.string()),
    testConfigUrl: s.optional(s.string()),
    screenshots: s.optional(s.record(s.string(), s.string())),
    statusReason: s.optional(s.string()),
    context: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
