import http from 'k6/http';
import { sleep, check } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.1.0/index.js";

//k6chaijs is a plugin for k6 that allows you to use the Chai assertion library in your k6 test scripts. It provides a set of assertion functions that you can use to validate the responses from your HTTP requests and other test conditions.
// import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js'

export const options = {
  scenarios: {
      shared_iterations: {
        executor: 'shared-iterations',
        vus: 10,
        iterations: 100,
        startTime: '0s',
       // exec: 'shared-iterations', // Function to execute for this scenario
      },
      per_vu_iterations: {
        executor: 'per-vu-iterations',
        vus: 10,
        iterations: 10,
        startTime: '10s',
        //exec: 'per-vu-iterations', // Function to execute for this scenario
      },
      ramping_vus: {
        executor: 'ramping-vus',
        stages: [
          { duration: '30s', target: 20 }, //Ramp up to 20 VUs over 30 seconds
          { duration: '1m30s', target: 10 }, //Ramp down to 10 VUs over 1 minute and 30 seconds
          { duration: '20s', target: 0 }, //Ramp down to 0 VUs over 20 seconds
        ],
       // exec: 'ramping-vus', // Function to execute for this scenario
       // tags: { name: 'test' },
      },
    },
    thresholds: {
          http_req_duration: ['p(95)<400'],
          http_req_failed: ['rate<0.01'],
    },
};

export default function() {
  const res =http.get('https://quickpizza.grafana.com');
  check(res, { "status is 200": (res) => res.status === 200 });
  sleep(1);
}

// Automatically runs after all scenarios complete
export function handleSummary(data) {
  return {
    "summary.html": htmlReport(data),
    stdout: textSummary(data, { indent: " ", enableColors: true }), // Keeps terminal output
  };
}
