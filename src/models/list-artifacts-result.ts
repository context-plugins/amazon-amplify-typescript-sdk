import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { artifactSchema, type Artifact } from "./artifact.js";

export type ListArtifactsResult = {
  /** A list of artifacts. */
  artifacts: Artifact[];
  /**
   * A pagination token. If a non-null pagination token is returned in a result, pass its value in
   * another request to retrieve more entries.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listArtifactsResultSchema: Schema<ListArtifactsResult> = s.object<ListArtifactsResult>(
  {
    artifacts: s.array(s.lazy(() => artifactSchema)),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
