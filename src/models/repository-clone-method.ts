import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This is for internal use. The Amplify service uses this parameter to specify the authentication
 * protocol to use to access the Git repository for an Amplify app. Amplify specifies TOKEN for a
 * GitHub repository, SIGV4 for an Amazon Web Services CodeCommit repository, and SSH for GitLab and
 * Bitbucket repositories.
 */
export const RepositoryCloneMethod = {
  Ssh: "SSH",
  Token: "TOKEN",
  Sigv4: "SIGV4",
} as const;
export type RepositoryCloneMethod =
  | (typeof RepositoryCloneMethod)[keyof typeof RepositoryCloneMethod]
  | (string & {});

export const repositoryCloneMethodSchema: EnumSchema<RepositoryCloneMethod> =
  s.enumOf<RepositoryCloneMethod>(RepositoryCloneMethod);
