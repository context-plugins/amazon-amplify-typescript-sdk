<!-- Generated file — do not edit; regenerated with the SDK. -->

# Domains — operations

Accessor: `client.domains` · Source: `src/resources/domains.ts` · 5 operations · Request and error types: namespace `Domains`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-amplify`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createDomainAssociation2

- **Signature**: `createDomainAssociation2(request: Domains.CreateDomainAssociation2Request, options?: RequestOptions): ApiPromise<CreateDomainAssociationResult, Domains.CreateDomainAssociation2Error>`
- **Wire**: `POST /apps/{appId}/domains`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateDomainAssociationResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Domains.CreateDomainAssociation2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"limitExceededException"` [429] `LimitExceededException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.CreateDomainAssociation2Request` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `body` | `body` | `AppsDomainsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsDomainsRequest` | `appsDomainsRequestSchema` | `src/models/apps-domains-request.ts` |
| `CreateDomainAssociationResult` | `createDomainAssociationResultSchema` | `src/models/create-domain-association-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `LimitExceededException` | `limitExceededExceptionSchema` | `src/models/limit-exceeded-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### deleteDomainAssociation

- **Signature**: `deleteDomainAssociation(request: Domains.DeleteDomainAssociationRequest, options?: RequestOptions): ApiPromise<DeleteDomainAssociationResult, Domains.DeleteDomainAssociationError>`
- **Wire**: `DELETE /apps/{appId}/domains/{domainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteDomainAssociationResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Domains.DeleteDomainAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.DeleteDomainAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `domainName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteDomainAssociationResult` | `deleteDomainAssociationResultSchema` | `src/models/delete-domain-association-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### getDomainAssociation

- **Signature**: `getDomainAssociation(request: Domains.GetDomainAssociationRequest, options?: RequestOptions): ApiPromise<GetDomainAssociationResult, Domains.GetDomainAssociationError>`
- **Wire**: `GET /apps/{appId}/domains/{domainName}`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetDomainAssociationResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Domains.GetDomainAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.GetDomainAssociationRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `domainName` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDomainAssociationResult` | `getDomainAssociationResultSchema` | `src/models/get-domain-association-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### listDomainAssociations2

- **Signature**: `listDomainAssociations2(request: Domains.ListDomainAssociations2Request, options?: RequestOptions): ApiPromise<ListDomainAssociationsResult, Domains.ListDomainAssociations2Error>`
- **Wire**: `GET /apps/{appId}/domains`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListDomainAssociationsResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Domains.ListDomainAssociations2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"internalFailureException"` [500] `InternalFailureException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.ListDomainAssociations2Request` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListDomainAssociationsResult` | `listDomainAssociationsResultSchema` | `src/models/list-domain-associations-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

### updateDomainAssociation

- **Signature**: `updateDomainAssociation(request: Domains.UpdateDomainAssociationRequest, options?: RequestOptions): ApiPromise<UpdateDomainAssociationResult, Domains.UpdateDomainAssociationError>`
- **Wire**: `POST /apps/{appId}/domains/{domainName}`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateDomainAssociationResult`
- **Error**: `AmazonAmplifyError` with `kind: "api"`, an instance of `Domains.UpdateDomainAssociationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"badRequestException"` [400] `BadRequestException` · `"dependentServiceFailureException"` [503] `DependentServiceFailureException` · `"internalFailureException"` [500] `InternalFailureException` · `"notFoundException"` [404] `NotFoundException` · `"unauthorizedException"` [401] `UnauthorizedException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Domains.UpdateDomainAssociationRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `appId` | `path` | `string` | yes |
| `domainName` | `path` | `string` | yes |
| `body` | `body` | `AppsDomainsRequestUpdateDomainAssociation` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AppsDomainsRequestUpdateDomainAssociation` | `appsDomainsRequestUpdateDomainAssociationSchema` | `src/models/apps-domains-request-update-domain-association.ts` |
| `UpdateDomainAssociationResult` | `updateDomainAssociationResultSchema` | `src/models/update-domain-association-result.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `DependentServiceFailureException` | `dependentServiceFailureExceptionSchema` | `src/models/dependent-service-failure-exception.ts` |
| `InternalFailureException` | `internalFailureExceptionSchema` | `src/models/internal-failure-exception.ts` |
| `NotFoundException` | `notFoundExceptionSchema` | `src/models/not-found-exception.ts` |
| `UnauthorizedException` | `unauthorizedExceptionSchema` | `src/models/unauthorized-exception.ts` |

