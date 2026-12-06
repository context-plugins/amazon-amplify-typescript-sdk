import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Apps } from "./resources/apps.js";
import { Backendenvironments } from "./resources/backendenvironments.js";
import { Branches } from "./resources/branches.js";
import { Domains } from "./resources/domains.js";
import { Jobs } from "./resources/jobs.js";
import { Operations } from "./resources/operations.js";
import { Tags } from "./resources/tags.js";
import { Webhooks } from "./resources/webhooks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Amplify. 9 operation(s).
 */
export class AmazonAmplifyClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #apps?: Apps;
  #backendenvironments?: Backendenvironments;
  #branches?: Branches;
  #domains?: Domains;
  #jobs?: Jobs;
  #operations?: Operations;
  #tags?: Tags;
  #webhooks?: Webhooks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_AMPLIFY_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonAmplifyClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get apps(): Apps {
    return (this.#apps ??= new Apps(this.#rawClient, this.#servers, this.#auth));
  }

  get backendenvironments(): Backendenvironments {
    return (this.#backendenvironments ??= new Backendenvironments(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get branches(): Branches {
    return (this.#branches ??= new Branches(this.#rawClient, this.#servers, this.#auth));
  }

  get domains(): Domains {
    return (this.#domains ??= new Domains(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get webhooks(): Webhooks {
    return (this.#webhooks ??= new Webhooks(this.#rawClient, this.#servers, this.#auth));
  }
}
