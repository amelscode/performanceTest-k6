import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.1.0/index.js";

  // Automatically runs after all scenarios complete
export function createHandleSummary(testName = 'k6-test') {
  return function (data) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const fileName = `reports/${testName}-${timestamp}.html`;

    return {
      [fileName]: htmlReport(data, { title: `QuickPizza - ${testName.toUpperCase()}` }),
      stdout: textSummary(data, { indent: ' ', enableColors: true }),
    };
  };
}