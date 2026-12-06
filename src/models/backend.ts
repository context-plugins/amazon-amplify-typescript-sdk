import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Backend = {
  /** The Amazon Resource Name (ARN) for the CloudFormation stack. */
  stackArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const backendSchema: Schema<Backend> = s.object<Backend>(
  {
    stackArn: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
