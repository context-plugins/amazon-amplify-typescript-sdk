import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppsAccesslogsRequest = {
  /**
   * The time at which the logs should start. The time range specified is inclusive of the start
   * time.
   */
  startTime?: Date;
  /**
   * The time at which the logs should end. The time range specified is inclusive of the end time.
   */
  endTime?: Date;
  /** The name of the domain. */
  domainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appsAccesslogsRequestSchema: Schema<AppsAccesslogsRequest> = s.object<AppsAccesslogsRequest>(
  {
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    domainName: s.string(),
  },
  { additionalProperties: s.json() },
);
