import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceNotFoundException = {
  code: string;
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceNotFoundExceptionSchema: Schema<ResourceNotFoundException> =
  s.object<ResourceNotFoundException>(
    {
      code: s.string(),
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
