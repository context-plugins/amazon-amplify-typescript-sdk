import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GenerateAccessLogsResult = {
  /** The pre-signed URL for the requested access logs. */
  logUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generateAccessLogsResultSchema: Schema<GenerateAccessLogsResult> =
  s.object<GenerateAccessLogsResult>(
    {
      logUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
