export const loadOptions = {
    stages: [
        { duration: '30s', target: 20 }, //Ramp up to 20 VUs over 30 seconds
        { duration: '40s', target: 20 }, //Stay at 20 VUs for 40 seconds
        { duration: '1m30s', target: 10 }, //Ramp down to 10 VUs over 1 minute and 30 seconds
        { duration: '20s', target: 0 }, //Ramp down to 0 VUs over 20 seconds
    ],
    thresholds: {
        http_req_duration: ['p(95)<400'], // 95% of requests should be below 400ms
        http_req_failed: ['rate<0.01'], // Error rate should be less than 1%
        'http_req_duration{name:GET_Home}': ['p(95)<500'],
        'http_req_duration{name:POST_GeneratePizza}': ['p(95)<1000'],
        'http_req_duration{name:POST_RatePizza}': ['p(95)<800'],
    },
};