import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookSchema, type Webhook } from "./webhook.js";

export type UpdateWebhookResult = {
  webhook: Webhook;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWebhookResultSchema: Schema<UpdateWebhookResult> = s.object<UpdateWebhookResult>(
  {
    webhook: webhookSchema,
  },
  { additionalProperties: s.json() },
);
