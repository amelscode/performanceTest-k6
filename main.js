//run all tests in this file
import { loadOptions } from './config/options.js';
import { quickPizzaJourney } from './scenarios/orderFlow.js';
import { createHandleSummary } from './helpers/helper.js';

export const options = loadOptions;

export default function () {
  quickPizzaJourney();
}

// Otomatis menyimpan report ke reports/load-test-<timestamp>.html
export const handleSummary = createHandleSummary('load-test');