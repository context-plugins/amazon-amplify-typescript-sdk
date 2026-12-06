<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 6 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-amplify`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDeployment

- **Signature**: `createDeployment(request: Operations.CreateDeploymentRequest, options?: RequestOptions): ApiPromise<CreateDeploymentResult, Operations.CreateDeploymentError>`
- **Wire**: `POST /apps/{appId}/branches/{branchName}/deployments`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDeploymentResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Operations.CreateDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateDeploymentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `body` | `body` | `AppsBranchesDeploymentsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsBranchesDeploymentsRequest` | `appsBranchesDeploymentsRequestSchema` | `src/models/apps-branches-deployments-request.ts` |
| `CreateDeploymentResult` | `createDeploymentResultSchema` | `src/models/create-deployment-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### generateAccessLogs

- **Signature**: `generateAccessLogs(request: Operations.GenerateAccessLogsRequest, options?: RequestOptions): ApiPromise<GenerateAccessLogsResult, Operations.GenerateAccessLogsError>`
- **Wire**: `POST /apps/{appId}/accesslogs`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GenerateAccessLogsResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Operations.GenerateAccessLogsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GenerateAccessLogsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `body` | `body` | `AppsAccesslogsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsAccesslogsRequest` | `appsAccesslogsRequestSchema` | `src/models/apps-accesslogs-request.ts` |
| `GenerateAccessLogsResult` | `generateAccessLogsResultSchema` | `src/models/generate-access-logs-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getArtifactUrl

- **Signature**: `getArtifactUrl(request: Operations.GetArtifactUrlRequest, options?: RequestOptions): ApiPromise<GetArtifactUrlResult, Operations.GetArtifactUrlError>`
- **Wire**: `GET /artifacts/{artifactId}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetArtifactUrlResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Operations.GetArtifactUrlError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetArtifactUrlRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `artifactId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetArtifactUrlResult` | `getArtifactUrlResultSchema` | `src/models/get-artifact-url-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listArtifacts

- **Signature**: `listArtifacts(request: Operations.ListArtifactsRequest, options?: RequestOptions): ApiPromise<ListArtifactsResult, Operations.ListArtifactsError>`
- **Wire**: `GET /apps/{appId}/branches/{branchName}/jobs/{jobId}/artifacts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListArtifactsResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Operations.ListArtifactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListArtifactsRequest` (5):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListArtifactsResult` | `listArtifactsResultSchema` | `src/models/list-artifacts-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### startDeployment

- **Signature**: `startDeployment(request: Operations.StartDeploymentRequest, options?: RequestOptions): ApiPromise<StartDeploymentResult, Operations.StartDeploymentError>`
- **Wire**: `POST /apps/{appId}/branches/{branchName}/deployments/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartDeploymentResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Operations.StartDeploymentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StartDeploymentRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `body` | `body` | `AppsBranchesDeploymentsStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsBranchesDeploymentsStartRequest` | `appsBranchesDeploymentsStartRequestSchema` | `src/models/apps-branches-deployments-start-request.ts` |
| `StartDeploymentResult` | `startDeploymentResultSchema` | `src/models/start-deployment-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### stopJob

- **Signature**: `stopJob(request: Operations.StopJobRequest, options?: RequestOptions): ApiPromise<StopJobResult, Operations.StopJobError>`
- **Wire**: `DELETE /apps/{appId}/branches/{branchName}/jobs/{jobId}/stop`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StopJobResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Operations.StopJobError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.StopJobRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `branchName` | `path` | `string` | yes |
| `jobId` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `StopJobResult` | `stopJobResultSchema` | `src/models/stop-job-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

