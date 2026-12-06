import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Webhook = {
  /** The Amazon Resource Name (ARN) for the webhook. */
  webhookArn: string;
  /** The ID of the webhook. */
  webhookId: string;
  /** The URL of the webhook. */
  webhookUrl: string;
  /** The unique ID of an Amplify app. */
  appId?: string;
  /** The name for a branch that is part of an Amplify app. */
  branchName: string;
  /** The description for a webhook. */
  description: string;
  /** A timestamp of when Amplify created the webhook in your Git repository. */
  createTime: Date;
  /** A timestamp of when Amplify updated the webhook in your Git repository. */
  updateTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookSchema: Schema<Webhook> = s.object<Webhook>(
  {
    webhookArn: s.string(),
    webhookId: s.string(),
    webhookUrl: s.string(),
    appId: s.optional(s.string()),
    branchName: s.string(),
    description: s.string(),
    createTime: s.dateTime(),
    updateTime: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
