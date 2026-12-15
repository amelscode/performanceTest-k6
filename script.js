import http from 'k6/http';
import { sleep, check } from 'k6';
//k6chaijs is a plugin for k6 that allows you to use the Chai assertion library in your k6 test scripts. It provides a set of assertion functions that you can use to validate the responses from your HTTP requests and other test conditions.
// import { describe, expect } from 'https://jslib.k6.io/k6chaijs/4.5.0.1/index.js'

export const options = {
  scenarios: {
    shared_iterations: {
      executor: 'shared-iterations',
      vus: 10,
      iterations: 100,
      startTime: '0s',
    },
    per_vu_iterations: {
      executor: 'per-vu-iterations',
      vus: 10,
      iterations: 10,
      startTime: '10s',
    }
  }
};

export default function() {
  http.get('https://quickpizza.grafana.com');
  //check(res, { "status is 200": (res) => res.status === 200 });
  sleep(1);
}
