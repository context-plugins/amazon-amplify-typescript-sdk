import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainAssociationSchema, type DomainAssociation } from "./domain-association.js";

export type ListDomainAssociationsResult = {
  /** A list of domain associations. */
  domainAssociations: DomainAssociation[];
  /**
   * A pagination token. If non-null, a pagination token is returned in a result. Pass its value in
   * another request to retrieve more entries.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDomainAssociationsResultSchema: Schema<ListDomainAssociationsResult> =
  s.object<ListDomainAssociationsResult>(
    {
      domainAssociations: s.array(s.lazy(() => domainAssociationSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
