/**
 * k6 Staging Load Test
 * Target: Ramp to 500 concurrent virtual users and hold for 5 minutes.
 * Pass criteria: http_req_failed rate < 1% and http_req_duration p(95) < 2000ms.
 *
 * IMPORTANT: Run ONLY against a staging URL after confirming Vercel and Supabase
 * plan limits/quotas and obtaining explicit approval.
 *
 * Usage:
 *   k6 run -e BASE_URL=https://staging.example.com tests/load/k6-staging.js
 */
import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "1m", target: 150 },
    { duration: "1m", target: 500 },
    { duration: "5m", target: 500 },
    { duration: "1m", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<2000"],
  },
};

const BASE_URL = __ENV.BASE_URL || "http://localhost:3000";

export default function runLoadTest() {
  // 1. Public pages
  const homeRes = http.get(`${BASE_URL}/`);
  check(homeRes, {
    "home status 200": (r) => r.status === 200,
  });

  const servicesRes = http.get(`${BASE_URL}/services`);
  check(servicesRes, {
    "services status 200": (r) => r.status === 200,
  });

  sleep(1);

  // 2. Login endpoint check (expects 401/400/503 cleanly without 5xx)
  const loginRes = http.post(
    `${BASE_URL}/api/auth/login`,
    JSON.stringify({
      email: "loadtest@example.com",
      password: "not-a-real-password",
    }),
    { headers: { "Content-Type": "application/json" } }
  );
  check(loginRes, {
    "login no 5xx": (r) => r.status < 500 || r.status === 503,
  });

  sleep(1);

  // 3. Session request form validation/submission endpoint
  const reqRes = http.post(
    `${BASE_URL}/api/session-requests`,
    JSON.stringify({
      fullName: "Load Test Visitor",
      email: "visitor@example.com",
      preferredLanguage: "English",
      preferredWindow: "Weekday mornings",
      briefTopic: "Automated staging load test verification entry.",
      isAdultConfirmed: true,
      consentAccepted: true,
      nonEmergencyAcknowledged: true,
    }),
    { headers: { "Content-Type": "application/json" } }
  );
  check(reqRes, {
    "session-request handled (201 or 429 rate-limit)": (r) =>
      r.status === 201 || r.status === 429,
  });

  sleep(1);
}
