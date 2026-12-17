import { quickPizzaJourney } from '../scenarios/orderFlow.js';
import { createHandleSummary } from '../helpers/helper.js';

// This script is a smoke test that runs the quickPizzaJourney scenario with a single virtual user (VU) for 10 seconds. It checks that there are no failed HTTP requests during the test.
export const options = {
  vus: 1,
  duration: '10s',
  thresholds: {
    http_req_failed: ['rate==0'],
  },
};

export default function () {
  quickPizzaJourney();
}

// Otomatis menyimpan report ke reports/load-test-<timestamp>.html
export const handleSummary = createHandleSummary('load-test');
