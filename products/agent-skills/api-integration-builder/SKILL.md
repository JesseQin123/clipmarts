# API Integration Builder Skill

A skill for building reliable API integrations. Every integration follows a structured protocol covering authentication, error handling, rate limiting, and production-readiness.

## Integration Protocol

### 1. API Discovery
Before writing any code:
- Read the API documentation fully (endpoints, auth, rate limits, versioning)
- Identify the API version and stability (GA, beta, deprecated)
- Check for official SDKs or client libraries (prefer these over raw HTTP)
- Note rate limits, pagination patterns, and webhook support
- Test the API manually first (Postman, curl, or httpie)

### 2. Protocol Decision: REST vs GraphQL

#### Choose REST when:
- The API only offers REST
- You need simple CRUD operations on well-defined resources
- Caching is important (REST leverages HTTP caching natively)
- You need broad client compatibility

#### Choose GraphQL when:
- The API offers GraphQL and your queries need flexible field selection
- You need data from multiple related resources in a single request
- Over-fetching is a concern (mobile clients, bandwidth-constrained environments)
- The API schema is well-documented with introspection support

### 3. Authentication

#### API Keys
- Store in environment variables, never hardcode
- Send via header (`X-API-Key` or `Authorization: Bearer <key>`) not query params
- Rotate keys on a schedule and after any suspected compromise

#### OAuth 2.0
- Implement the correct flow for your use case:
  - **Authorization Code + PKCE**: user-facing web/mobile apps
  - **Client Credentials**: server-to-server communication
  - **Device Code**: CLI tools and IoT devices
- Store refresh tokens securely (encrypted at rest)
- Implement automatic token refresh before expiration
- Handle token revocation gracefully

#### JWT
- Validate signature, issuer, audience, and expiration on every request
- Never store JWTs in localStorage (use httpOnly cookies)
- Implement token refresh before expiration, not after failure

### 4. Error Handling Patterns

Classify and handle every error response:

```
2xx -- Success: process the response
400 -- Bad Request: log the request payload, fix the client-side issue
401 -- Unauthorized: refresh token and retry once, then fail
403 -- Forbidden: check permissions, do not retry
404 -- Not Found: handle gracefully, do not retry
409 -- Conflict: handle idempotency, may retry with corrected payload
429 -- Rate Limited: back off and retry (see rate limiting section)
500 -- Server Error: retry with backoff (see retry section)
502/503/504 -- Temporary failure: retry with backoff
```

Always:
- Log the full error response (status, body, headers) for debugging
- Map API errors to user-friendly messages (never expose raw API errors to end users)
- Set a maximum timeout per request (10-30 seconds depending on the API)

### 5. Rate Limiting Strategies

- **Read headers**: check `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `Retry-After`
- **Client-side throttling**: implement a token bucket or sliding window limiter
- **Queue requests**: batch non-urgent requests and send during low-traffic windows
- **Cache responses**: reduce API calls by caching GET responses with appropriate TTLs

### 6. Retry Logic with Exponential Backoff

```
attempt = 1
max_attempts = 5
base_delay = 1 second

while attempt <= max_attempts:
    response = make_request()
    if response.status in [429, 500, 502, 503, 504]:
        delay = base_delay * (2 ^ (attempt - 1)) + random_jitter(0, 1s)
        sleep(delay)
        attempt += 1
    else:
        return response

raise MaxRetriesExceeded
```

Rules:
- Always add random jitter to prevent thundering herd
- Respect `Retry-After` header when present (override calculated delay)
- Never retry 4xx errors (except 429 and 408)
- Log every retry with attempt number and delay

### 7. Webhook Setup and Verification

#### Receiving Webhooks
- Expose a dedicated endpoint (`POST /webhooks/<provider>`)
- Verify the webhook signature on every request:
  - HMAC-SHA256: compute `HMAC(secret, raw_body)` and compare to the signature header
  - Use constant-time comparison to prevent timing attacks
- Return 200 immediately, process the payload asynchronously
- Implement idempotency: store and check event IDs to handle redeliveries

#### Webhook Reliability
- Log every received webhook with timestamp and event type
- Set up a dead letter queue for failed processing
- Monitor for gaps in expected events (missing webhook detection)
- Implement a fallback polling mechanism for critical integrations

## Code Templates

### HTTP Client Setup (TypeScript)
```typescript
const client = {
  baseURL: process.env.API_BASE_URL,
  timeout: 15000,
  headers: {
    'Authorization': `Bearer ${process.env.API_KEY}`,
    'Content-Type': 'application/json',
    'User-Agent': 'MyApp/1.0',
  },
  retries: 3,
  retryDelay: (attempt: number) => Math.pow(2, attempt) * 1000,
  retryCondition: (error: any) => [429, 500, 502, 503, 504].includes(error.response?.status),
};
```

### HTTP Client Setup (Python)
```python
import httpx
from tenacity import retry, stop_after_attempt, wait_exponential

client = httpx.Client(
    base_url=os.environ["API_BASE_URL"],
    headers={"Authorization": f"Bearer {os.environ['API_KEY']}"},
    timeout=15.0,
)

@retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, max=30))
def make_request(method, path, **kwargs):
    response = client.request(method, path, **kwargs)
    response.raise_for_status()
    return response.json()
```

## Rules

- Every integration must have a health check endpoint or connectivity test
- Log all API calls with method, URL, status code, and response time
- Never store API responses containing PII without encryption
- Pin API versions explicitly -- never call unversioned endpoints
- Write integration tests that run against a sandbox/staging environment

## Anti-Patterns to Avoid

- Hardcoding API keys or base URLs in source code
- Retrying indefinitely without a maximum attempt count
- Ignoring rate limit headers and hammering the API until blocked
- Parsing webhook payloads without verifying the signature first
- Building on beta/undocumented endpoints for production features
- Swallowing API errors silently (always log, always handle)
