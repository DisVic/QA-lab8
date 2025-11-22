import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 100,           // 10 виртуальных пользователей
  duration: '20s',   // Продолжительность теста: 30 секунд
  thresholds: {
    http_req_failed: ['rate<0.05'],    // Менее 5% ошибок
    http_req_duration: ['p(95)<1000'], // 95% запросов быстрее 1000ms
  },
};

export default function () {
  const url = 'https://httpbin.org/get';
  
  const params = {
    timeout: '10s',
    tags: { name: 'api_test' },
  };
  
  const response = http.get(url, params);
  
  check(response, {
    'status is 200': (r) => r.status === 200,
    'response received': (r) => r.timings.duration > 0,
    'response time acceptable': (r) => r.timings.duration < 2000,
  });
  
  // Пауза между запросами (1-3 секунды)
  sleep(Math.random() * 2 + 1);
}