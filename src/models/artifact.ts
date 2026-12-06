import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Artifact = {
  /** The file name for the artifact. */
  artifactFileName: string;
  /** The unique ID for the artifact. */
  artifactId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const artifactSchema: Schema<Artifact> = s.object<Artifact>(
  {
    artifactFileName: s.string(),
    artifactId: s.string(),
  },
  { additionalProperties: s.json() },
);
