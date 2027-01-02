type AttemptValueType = { attempt: number; resetAt: number };
type RateLimitResponse =
  | { allowed: true }
  | { allowed: false; retryAfter: number };

const ATTEMPTS = new Map<string, AttemptValueType>();
const MAX_ATTEMPTS: number = 5;
const DELAY: number = 1000 * 60 * 15;

export function checkRateLimit(key: string): RateLimitResponse {
  const currentAttempt = ATTEMPTS.get(key);
  const now = Date.now();
  const fifteenMinsAfter = now + DELAY;

  if (!currentAttempt || now >= currentAttempt.resetAt) {
    ATTEMPTS.set(key, { attempt: 1, resetAt: fifteenMinsAfter });
    return { allowed: true };
  }

  if (currentAttempt.attempt >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfter: Math.ceil((currentAttempt.resetAt - now) / 1000),
    };
  }

  ATTEMPTS.set(key, {
    attempt: currentAttempt.attempt + 1,
    resetAt: currentAttempt.resetAt,
  });

  return { allowed: true };
}
