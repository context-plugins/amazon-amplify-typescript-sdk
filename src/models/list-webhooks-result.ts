import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { webhookSchema, type Webhook } from "./webhook.js";

export type ListWebhooksResult = {
  /** A list of webhooks. */
  webhooks: Webhook[];
  /**
   * A pagination token. If non-null, the pagination token is returned in a result. Pass its value
   * in another request to retrieve more entries.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWebhooksResultSchema: Schema<ListWebhooksResult> = s.object<ListWebhooksResult>(
  {
    webhooks: s.array(s.lazy(() => webhookSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
