# Playwright API Test Framework

A **Playwright Test** framework for **REST API testing**, built with TypeScript using a layered service architecture.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Node.js + TypeScript | Runtime & language |
| `@playwright/test` | Test runner & HTTP client |
| `xlsx` | Excel-based test data (if needed) |

---

## Project Structure

```
playwright-api/
├── api/
│   ├── clients/
│   │   └── apiClient.ts          # Base HTTP client (GET/POST/PUT/DELETE)
│   ├── config/
│   │   ├── apiToken.ts           # Token loader (local file → env var fallback)
│   │   └── apiToken.local.ts     # ⚠️ Gitignored — your local token here
│   ├── dtos/
│   │   ├── dashboard.dto.ts      # Dashboard response types
│   │   ├── impact.dto.ts         # Impact request/response types
│   │   ├── kpi.dto.ts            # KPI chart response types
│   │   └── report.dto.ts         # Report response types
│   ├── fixtures/
│   │   └── api.fixture.ts        # Extended test fixture (injects ApiClient)
│   └── services/
│       ├── dashboard.service.ts  # Dashboard API calls
│       ├── impact.service.ts     # Impact API calls
│       ├── kpi.service.ts        # KPI API calls
│       └── report.service.ts     # Report API calls
├── config/
│   ├── env.ts                    # Env selector (dev | prod)
│   ├── env.dev.ts                # Dev environment config
│   └── env.prod.ts               # Prod environment config
├── tests/
│   └── api/
│       ├── impact.api.spec.ts
│       ├── kpi.api.spec.ts
│       ├── report.api.spec.ts
│       ├── search.api.spec.ts
│       └── testData/
│           └── api.testdata.ts   # Shared test input data
├── playwright.config.ts
└── package.json
```

---

## Architecture

### Layer Overview

```
Tests (*.api.spec.ts)
    └── Services (api/services/*.service.ts)
            └── ApiClient (api/clients/apiClient.ts)
                    └── Playwright APIRequestContext
```

- **ApiClient** — thin wrapper around Playwright's `APIRequestContext`. Merges default headers, calls the HTTP method, and asserts `response.ok()` on every call.
- **Services** — one class per API domain. Each method maps to one endpoint, deserializes JSON, and returns a typed DTO.
- **DTOs** — TypeScript types that describe request/response shapes.
- **Fixtures** — `api.fixture.ts` extends Playwright's `test` to inject a pre-configured `ApiClient` (with Bearer token header) into every test.
- **Config** — `config/env.ts` picks the active environment based on `TARGET_ENV`. Env files provide `apiBaseUrl` and any other env-specific values.

---

## Prerequisites

- **Node.js LTS**
- **Git**

```bash
node -v
npm -v
```

---

## Setup

```bash
# 1. Clone
git clone <repo-url>
cd playwright-api

# 2. Install dependencies
npm install

# 3. Install Playwright browsers (optional — not needed for API-only tests)
npx playwright install
```

---

## Authentication

The framework resolves the API token in this order:

1. **Local file** (preferred for local dev): create `api/config/apiToken.local.ts`
   ```ts
   export const API_TOKEN = "your-token-here";
   ```
   This file is gitignored and never committed.

2. **Environment variable** (used in CI):
   ```bash
   export API_TOKEN=your-token-here
   ```

---

## Environment Configuration

Set the target environment via `TARGET_ENV` (defaults to `dev`):

```bash
# Run against dev (default)
npx playwright test

# Run against prod
TARGET_ENV=prod npx playwright test
```

Edit `config/env.dev.ts` or `config/env.prod.ts` to set `apiBaseUrl` and other env-specific values:

```ts
export const env = {
  apiBaseUrl: "https://your-api.example.com",
};
```

---

## Running Tests

```bash
# Run all API tests
npx playwright test

# Run a specific spec
npx playwright test tests/api/kpi.api.spec.ts

# Run with verbose output
npx playwright test --reporter=list

# Open HTML report after run
npx playwright show-report test-results/report
```

---

## Test Data

Shared test inputs live in [tests/api/testData/api.testdata.ts](tests/api/testData/api.testdata.ts). Update the placeholder values with real data for your environment:

```ts
export const impactTestData = {
  ridList: ["#EXAMPLE:1", "#EXAMPLE:2"],
  inDomain: false,
};

export const searchTestData = {
  keyword: "EXAMPLE_LOCATION_NAME",
  expectedKey: "Domain Type",
};

export const reportTestData = {
  locationBasedReportLocation: "EXAMPLE_LOCATION",
};
```

---

## Adding a New API Under Test

1. **Add a DTO** in `api/dtos/` describing the request/response shape.
2. **Add a Service** in `api/services/` with methods for each endpoint.
3. **Add a spec** in `tests/api/` named `*.api.spec.ts`.
4. Use the `api` fixture — it provides a ready-to-use `ApiClient`:

```ts
import { test, expect } from "../../api/fixtures/api.fixture";
import { MyService } from "../../api/services/my.service";

test("my endpoint returns valid data", async ({ api }) => {
  const svc = new MyService(api);
  const body = await svc.getMyData();
  expect(body).toBeTruthy();
});
```

---

## Covered Endpoints

| Spec | Method | Endpoint |
|------|--------|----------|
| `search.api.spec.ts` | GET | `/api/v1/dashboard/get?keyword=` |
| `kpi.api.spec.ts` | GET | `/api/v1/kpi/getAllVendorACharts` |
| `kpi.api.spec.ts` | GET | `/api/v1/kpi/getAllVendorBCharts` |
| `impact.api.spec.ts` | POST | `/api/v1/impact/getImpactedData` |
| `report.api.spec.ts` | GET | `/api/v1/report/general/getLocationBasedReport?location=` |

---

## CI Notes

- Set `API_TOKEN` as a secret/env var in your CI pipeline.
- Set `TARGET_ENV=prod` (or your target) if needed.
- On CI, retries are set to `2` and workers to `1` (see `playwright.config.ts`).
- Test artifacts (HTML report, traces) are written to `test-results/`.
