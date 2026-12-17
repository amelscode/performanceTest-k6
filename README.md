# k6 QuickPizza Performance Tests

This repository contains k6 performance test scripts for the public
[Grafana QuickPizza](https://quickpizza.grafana.com) demo service. It includes a
smoke test, a reusable user journey, load options, and HTML report generation.

## Test Coverage

The primary user journey:

1. Opens the QuickPizza home page.
2. Requests a pizza recommendation.
3. Creates a rating for the recommended pizza.
4. Deletes the created rating.

Checks validate response statuses and the generated pizza data. The test also
tracks request duration and failure-rate thresholds.

## Prerequisites

- [k6](https://k6.io/docs/get-started/installation/) installed locally
- Network access to `https://quickpizza.grafana.com`

On macOS, k6 can be installed with Homebrew:

```bash
brew install k6
```

## Configuration

Configuration is defined in `config/env.js`.

## Running the Tests

Run a smoke test with one virtual user for 10 seconds:

```bash
k6 run tests/smoke_test.js
```

Run the load test:

```bash
k6 run main.js
```

## Load Profile

The load test in `main.js` uses ramping virtual users:

| Duration | VUs |
| --- | --- |
| 30 seconds | Ramp from 0 to 20 |
| 40 seconds | Stay at 20 |
| 90 seconds | Ramp down to 10 |
| 20 seconds | Ramp down to 0 |

Configured thresholds include:

- 95th percentile HTTP request duration below 400 ms
- HTTP failure rate below 1%
- `GET /` duration: p(95) below 500 ms
- Pizza generation duration: p(95) below 1000 ms
- Rating creation duration: p(95) below 800 ms

The smoke test has a stricter failure threshold: `http_req_failed` must equal 0.

## HTML Reports

Tests using `handleSummary` create timestamped HTML reports in `reports/`.

```text
reports/load-test-<timestamp>.html
```

Open a generated report in a browser:

```bash
open reports/load-test-*.html
```

## Project Structure

```text
.
├── config/
│   ├── env.js       # Base URL and API token
│   └── options.js   # Shared load profile and thresholds
├── data/
│   └── pizzaPayload.js
├── helpers/
│   └── helper.js    # Console summary and HTML report helper
├── reports/
├── scenarios/
│   └── orderFlow.js # Main QuickPizza user journey
├── services/
│   └── pizzaService.js
├── tests/
│   └── smoke_test.js
├── main.js          # Main staged load test
├── my-first-test.js # Basic k6 example
└── script.js        # Multiple k6 executors example
```