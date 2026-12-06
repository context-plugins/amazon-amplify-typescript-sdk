import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookSchema, type Webhook } from "./webhook.js";

export type CreateWebhookResult = {
  webhook: Webhook;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createWebhookResultSchema: Schema<CreateWebhookResult> = s.object<CreateWebhookResult>(
  {
    webhook: webhookSchema,
  },
  { additionalProperties: s.json() },
);
