import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  appsAccesslogsRequestSchema,
  type AppsAccesslogsRequest,
} from "../models/apps-accesslogs-request.js";
import {
  appsBranchesDeploymentsRequestSchema,
  type AppsBranchesDeploymentsRequest,
} from "../models/apps-branches-deployments-request.js";
import {
  appsBranchesDeploymentsStartRequestSchema,
  type AppsBranchesDeploymentsStartRequest,
} from "../models/apps-branches-deployments-start-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import {
  createDeploymentResultSchema,
  type CreateDeploymentResult,
} from "../models/create-deployment-result.js";
import {
  generateAccessLogsResultSchema,
  type GenerateAccessLogsResult,
} from "../models/generate-access-logs-result.js";
import { getArtifactUrlResultSchema, type GetArtifactUrlResult } from "../models/get-artifact-url-result.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { listArtifactsResultSchema, type ListArtifactsResult } from "../models/list-artifacts-result.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import {
  startDeploymentResultSchema,
  type StartDeploymentResult,
} from "../models/start-deployment-result.js";
import { stopJobResultSchema, type StopJobResult } from "../models/stop-job-result.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Deployment
   *
   * @remarks
   * Creates a deployment for a manually deployed Amplify app. Manually deployed apps are not
   * connected to a Git repository. The maximum duration between the CreateDeployment call and the
   * StartDeployment call cannot exceed 8 hours. If the duration exceeds 8 hours, the
   * StartDeployment call and the associated Job will fail.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDeployment(
    request: Operations.CreateDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateDeploymentResult, Operations.CreateDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}/deployments"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsBranchesDeploymentsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createDeploymentResultSchema },
        errorFactory: Operations.CreateDeploymentError,
      },
      options,
    );
  }

  /**
   * Generate Access Logs
   *
   * @remarks
   * Returns the website access logs for a specific time range using a presigned URL.
   *
   * @returns Success
   *
   * @throws {@link Operations.GenerateAccessLogsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  generateAccessLogs(
    request: Operations.GenerateAccessLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<GenerateAccessLogsResult, Operations.GenerateAccessLogsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/accesslogs"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "appId", value: request.appId, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsAccesslogsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: generateAccessLogsResultSchema },
        errorFactory: Operations.GenerateAccessLogsError,
      },
      options,
    );
  }

  /**
   * Get Artifact Url
   *
   * @remarks
   * Returns the artifact info that corresponds to an artifact id.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetArtifactUrlError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getArtifactUrl(
    request: Operations.GetArtifactUrlRequest,
    options?: RequestOptions,
  ): ApiPromise<GetArtifactUrlResult, Operations.GetArtifactUrlError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/artifacts/{artifactId}"),
        auth: this.#auth.sigv4,
        pathParams: [{ name: "artifactId", value: request.artifactId, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getArtifactUrlResultSchema },
        errorFactory: Operations.GetArtifactUrlError,
      },
      options,
    );
  }

  /**
   * List Artifacts
   *
   * @remarks
   * Returns a list of end-to-end testing artifacts for a specified app, branch, and job. To return
   * the build artifacts, use the GetJob API. For more information about Amplify testing support,
   * see Setting up end-to-end Cypress tests for your Amplify application in the Amplify Hosting
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListArtifactsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listArtifacts(
    request: Operations.ListArtifactsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListArtifactsResult, Operations.ListArtifactsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}/jobs/{jobId}/artifacts"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listArtifactsResultSchema },
        errorFactory: Operations.ListArtifactsError,
      },
      options,
    );
  }

  /**
   * Start Deployment
   *
   * @remarks
   * Starts a deployment for a manually deployed app. Manually deployed apps are not connected to a
   * Git repository. The maximum duration between the CreateDeployment call and the StartDeployment
   * call cannot exceed 8 hours. If the duration exceeds 8 hours, the StartDeployment call and the
   * associated Job will fail.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartDeploymentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startDeployment(
    request: Operations.StartDeploymentRequest,
    options?: RequestOptions,
  ): ApiPromise<StartDeploymentResult, Operations.StartDeploymentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}/deployments/start"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => appsBranchesDeploymentsStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startDeploymentResultSchema },
        errorFactory: Operations.StartDeploymentError,
      },
      options,
    );
  }

  /**
   * Stop Job
   *
   * @remarks
   * Stops a job that is in progress for a branch of an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Operations.StopJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopJob(
    request: Operations.StopJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StopJobResult, Operations.StopJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}/jobs/{jobId}/stop"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: stopJobResultSchema },
        errorFactory: Operations.StopJobError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateDeploymentRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch to use for the job. */
    branchName: string;
    body?: AppsBranchesDeploymentsRequest;
  };

  export class CreateDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GenerateAccessLogsRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    body?: AppsAccesslogsRequest;
  };

  export class GenerateAccessLogsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateAccessLogsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type GetArtifactUrlRequest = {
    /** The unique ID for an artifact. */
    artifactId: string;
  };

  export class GetArtifactUrlError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetArtifactUrlError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type ListArtifactsRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of a branch that is part of an Amplify app. */
    branchName: string;
    /** The unique ID for a job. */
    jobId: string;
    /**
     * A pagination token. Set to null to start listing artifacts from start. If a non-null
     * pagination token is returned in a result, pass its value in here to list more artifacts.
     */
    nextToken?: string;
    /** The maximum number of records to list in a single response. */
    maxResults?: number;
  };

  export class ListArtifactsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListArtifactsError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type StartDeploymentRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch to use for the deployment job. */
    branchName: string;
    body?: AppsBranchesDeploymentsStartRequest;
  };

  export class StartDeploymentError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDeploymentError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }

  export type StopJobRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch to use for the stop job request. */
    branchName: string;
    /** The unique id for the job. */
    jobId: string;
  };

  export class StopJobError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopJobError> = [
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
      {
        on: 500,
        kind: "internalFailureException",
        decode: { kind: "json", schema: internalFailureExceptionSchema },
      },
      {
        on: 429,
        kind: "limitExceededException",
        decode: { kind: "json", schema: limitExceededExceptionSchema },
      },
      { on: 404, kind: "notFoundException", decode: { kind: "json", schema: notFoundExceptionSchema } },
      {
        on: 401,
        kind: "unauthorizedException",
        decode: { kind: "json", schema: unauthorizedExceptionSchema },
      },
    ];
  }
}
