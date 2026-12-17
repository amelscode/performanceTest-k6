import { check, group, sleep } from 'k6';
import { getPizzaRequestPayload, getRatingPayload } from '../data/pizzaPayload.js';
import {
  getHomePage,
  generatePizza,
  ratePizza,
  deleteRating,
} from '../services/pizzaService.js';

export function quickPizzaJourney() {
  let pizzaId;
  let ratingId;

  group('01. Open Home Page', () => {
    const res = getHomePage();
    check(res, {
      'Home status 200': (r) => r.status === 200,
    });
  });

  sleep(1);

  group('02. Request Pizza Recommendation', () => {
    const res = generatePizza(getPizzaRequestPayload());
    const isOk = check(res, {
      'Generate pizza status 200': (r) => r.status === 200,
      'Has pizza name': (r) => r.json('pizza.name') !== undefined,
    });

    if (isOk) {
      pizzaId = res.json('pizza.id');
    }
  });

  sleep(1);

  if (pizzaId) {
    group('03. Give Rating & Delete Rating', () => {
      const rateRes = ratePizza(getRatingPayload(pizzaId, 5));
      const rated = check(rateRes, {
        'Rating created successfully (201)': (r) => r.status === 201,
      });

      if (rated) {
        ratingId = rateRes.json('id');
        const delRes = deleteRating(ratingId);
        check(delRes, {
          'Rating deleted successfully (204)': (r) => r.status === 204,
        });
      }
    });
  }

  sleep(1);
}