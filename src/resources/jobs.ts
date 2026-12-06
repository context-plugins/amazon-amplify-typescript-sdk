import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  appsBranchesJobsRequestSchema,
  type AppsBranchesJobsRequest,
} from "../models/apps-branches-jobs-request.js";
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { deleteJobResultSchema, type DeleteJobResult } from "../models/delete-job-result.js";
import { getJobResultSchema, type GetJobResult } from "../models/get-job-result.js";
import {
  internalFailureExceptionSchema,
  type InternalFailureException,
} from "../models/internal-failure-exception.js";
import {
  limitExceededExceptionSchema,
  type LimitExceededException,
} from "../models/limit-exceeded-exception.js";
import { listJobsResultSchema, type ListJobsResult } from "../models/list-jobs-result.js";
import { notFoundExceptionSchema, type NotFoundException } from "../models/not-found-exception.js";
import { startJobResultSchema, type StartJobResult } from "../models/start-job-result.js";
import { unauthorizedExceptionSchema, type UnauthorizedException } from "../models/unauthorized-exception.js";
import type { Servers } from "../servers.js";

export class Jobs {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Job
   *
   * @remarks
   * Deletes a job for a branch of an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Jobs.DeleteJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteJob(
    request: Jobs.DeleteJobRequest,
    options?: RequestOptions,
  ): ApiPromise<DeleteJobResult, Jobs.DeleteJobError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}/jobs/{jobId}"),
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
        success: { kind: "json", schema: deleteJobResultSchema },
        errorFactory: Jobs.DeleteJobError,
      },
      options,
    );
  }

  /**
   * Get Job
   *
   * @remarks
   * Returns a job for a branch of an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Jobs.GetJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getJob(request: Jobs.GetJobRequest, options?: RequestOptions): ApiPromise<GetJobResult, Jobs.GetJobError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}/jobs/{jobId}"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
          { name: "jobId", value: request.jobId, schema: s.string() },
        ],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getJobResultSchema },
        errorFactory: Jobs.GetJobError,
      },
      options,
    );
  }

  /**
   * List Jobs
   *
   * @remarks
   * Lists the jobs for a branch of an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Jobs.ListJobsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listJobs(
    request: Jobs.ListJobsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListJobsResult, Jobs.ListJobsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}/jobs"),
        auth: this.#auth.sigv4,
        pathParams: [
          { name: "appId", value: request.appId, schema: s.string() },
          { name: "branchName", value: request.branchName, schema: s.string() },
        ],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listJobsResultSchema },
        errorFactory: Jobs.ListJobsError,
      },
      options,
    );
  }

  /**
   * Start Job
   *
   * @remarks
   * Starts a new job for a branch of an Amplify app.
   *
   * @returns Success
   *
   * @throws {@link Jobs.StartJobError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonAmplifyError} when no usable response was produced: a connection failure,
   * a timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startJob(
    request: Jobs.StartJobRequest,
    options?: RequestOptions,
  ): ApiPromise<StartJobResult, Jobs.StartJobError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/apps/{appId}/branches/{branchName}/jobs"),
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
          schema: s.optional(s.lazy(() => appsBranchesJobsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startJobResultSchema },
        errorFactory: Jobs.StartJobError,
      },
      options,
    );
  }
}

export namespace Jobs {
  export type DeleteJobRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch to use for the job. */
    branchName: string;
    /** The unique ID for the job. */
    jobId: string;
  };

  export class DeleteJobError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteJobError> = [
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

  export type GetJobRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch to use for the job. */
    branchName: string;
    /** The unique ID for the job. */
    jobId: string;
  };

  export class GetJobError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetJobError> = [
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

  export type ListJobsRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch to use for the request. */
    branchName: string;
    /**
     * A pagination token. Set to null to start listing steps from the start. If a non-null
     * pagination token is returned in a result, pass its value in here to list more steps.
     */
    nextToken?: string;
    /** The maximum number of records to list in a single response. */
    maxResults?: number;
  };

  export class ListJobsError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListJobsError> = [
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

  export type StartJobRequest = {
    /** The unique ID for an Amplify app. */
    appId: string;
    /** The name of the branch to use for the job. */
    branchName: string;
    body?: AppsBranchesJobsRequest;
  };

  export class StartJobError extends ApiError {
    declare readonly payload:
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalFailureException", InternalFailureException>
      | Declared<"limitExceededException", LimitExceededException>
      | Declared<"notFoundException", NotFoundException>
      | Declared<"unauthorizedException", UnauthorizedException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartJobError> = [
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
