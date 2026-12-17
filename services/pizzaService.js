import http from 'k6/http';
import { CONFIG } from '../config/env.js';

const defaultHeaders = {
  'Content-Type': 'application/json',
  Authorization: `Token ${CONFIG.API_TOKEN}`,
};

export function getHomePage() {
  return http.get(`${CONFIG.BASE_URL}/`, {
    tags: { name: 'GET_Home' },
  });
}

export function generatePizza(payload) {
  return http.post(`${CONFIG.BASE_URL}/api/pizza`, payload, {
    headers: defaultHeaders,
    tags: { name: 'POST_GeneratePizza' },
  });
}

export function ratePizza(payload) {
  return http.post(`${CONFIG.BASE_URL}/api/ratings`, payload, {
    headers: defaultHeaders,
    tags: { name: 'POST_RatePizza' },
  });
}

export function deleteRating(ratingId) {
  // http.url is a template literal tag function that allows you to construct URLs with dynamic parameters in a safe and readable way. It helps prevent issues like URL encoding and makes it easier to build URLs with variables.
  return http.del(http.url`${CONFIG.BASE_URL}/api/ratings/${ratingId}`, null, {
    headers: defaultHeaders,
    tags: { name: 'DELETE_Rating' },
  });
}
