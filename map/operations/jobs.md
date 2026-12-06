<!-- Generated file — do not edit; regenerated with the SDK. -->

# Jobs — operations

Accessor: `client.jobs` · Source: `src/resources/jobs.ts` · 4 operations · Request and error types: namespace `Jobs`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-amplify`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteJob

- **Signature**: `deleteJob(request: Jobs.DeleteJobRequest, options?: RequestOptions): ApiPromise<DeleteJobResult, Jobs.DeleteJobError>`
- **Wire**: `DELETE /apps/{appId}/branches/{branchName}/jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteJobResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Jobs.DeleteJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.DeleteJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteJobResult` | `deleteJobResultSchema` | `src/models/delete-job-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getJob

- **Signature**: `getJob(request: Jobs.GetJobRequest, options?: RequestOptions): ApiPromise<GetJobResult, Jobs.GetJobError>`
- **Wire**: `GET /apps/{appId}/branches/{branchName}/jobs/{jobId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetJobResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Jobs.GetJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.GetJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetJobResult` | `getJobResultSchema` | `src/models/get-job-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listJobs

- **Signature**: `listJobs(request: Jobs.ListJobsRequest, options?: RequestOptions): ApiPromise<ListJobsResult, Jobs.ListJobsError>`
- **Wire**: `GET /apps/{appId}/branches/{branchName}/jobs`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListJobsResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Jobs.ListJobsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.ListJobsRequest` (4):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListJobsResult` | `listJobsResultSchema` | `src/models/list-jobs-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startJob

- **Signature**: `startJob(request: Jobs.StartJobRequest, options?: RequestOptions): ApiPromise<StartJobResult, Jobs.StartJobError>`
- **Wire**: `POST /apps/{appId}/branches/{branchName}/jobs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartJobResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Jobs.StartJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Jobs.StartJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `body` | `body` | `AppsBranchesJobsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsBranchesJobsRequest` | `appsBranchesJobsRequestSchema` | `src/models/apps-branches-jobs-request.ts` |
| `StartJobResult` | `startJobResultSchema` | `src/models/start-job-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

