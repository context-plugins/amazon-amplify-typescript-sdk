import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WebhooksRequest = {
  /** The name for a branch that is part of an Amplify app. */
  branchName?: string;
  /** The description for a webhook. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhooksRequestSchema: Schema<WebhooksRequest> = s.object<WebhooksRequest>(
  {
    branchName: s.optional(s.string()),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
