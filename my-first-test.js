// Import the http module to make HTTP requests. From this point, you can use `http` methods to make HTTP requests.
import http from 'k6/http';

// Import the sleep function to introduce delays. From this point, you can use the `sleep` function to introduce delays in your test script.
import { check, sleep } from 'k6';

export const options = {
  // Define the number of iterations for the test
  //iterations: 10,
//   vus: 10,
//   duration: '30s'
stages: [
    { duration: '30s', target: 20 },
    { duration: '1m30s', target: 10 },
    { duration: '20s', target: 0 },
  ],
};

// The default exported function is gonna be picked up by k6 as the entry point for the test script. It will be executed repeatedly in "iterations" for the whole duration of the test.
export default function () {
  // Make a GET request to the target URL
  const res = http.get('https://quickpizza.grafana.com');

  check(res, { 'status was 200': (r) => r.status == 200 });

  // Sleep for 1 second to simulate real-world usage
  sleep(1);
}