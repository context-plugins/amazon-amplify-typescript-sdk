import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookSchema, type Webhook } from "./webhook.js";

export type GetWebhookResult = {
  webhook: Webhook;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getWebhookResultSchema: Schema<GetWebhookResult> = s.object<GetWebhookResult>(
  {
    webhook: webhookSchema,
  },
  { additionalProperties: s.json() },
);
