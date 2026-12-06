import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomRule = {
  /** The source pattern for a URL rewrite or redirect rule. */
  source: string;
  /** The target pattern for a URL rewrite or redirect rule. */
  target: string;
  /**
   * The status code for a URL rewrite or redirect rule. 200 Represents a 200 rewrite rule. 301
   * Represents a 301 (moved permanently) redirect rule. This and all future requests should be
   * directed to the target URL. 302 Represents a 302 temporary redirect rule. 404 Represents a 404
   * redirect rule. 404-200 Represents a 404 rewrite rule.
   */
  status?: string;
  /** The condition for a URL rewrite or redirect rule, such as a country code. */
  condition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customRuleSchema: Schema<CustomRule> = s.object<CustomRule>(
  {
    source: s.string(),
    target: s.string(),
    status: s.optional(s.string()),
    condition: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
