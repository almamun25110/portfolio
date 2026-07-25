interface RateLimitRecord {
  count: number;
  resetTime: number;
}

const requests = new Map<
  string,
  RateLimitRecord
>();

const MAX_REQUESTS = 5;

const WINDOW_TIME = 10 * 60 * 1000;

export function checkRateLimit(
  identifier: string
) {
  const now = Date.now();

  const existing =
    requests.get(identifier);

  if (
    !existing ||
    now > existing.resetTime
  ) {
    requests.set(identifier, {
      count: 1,

      resetTime:
        now + WINDOW_TIME,
    });

    return {
      success: true,
      remaining: MAX_REQUESTS - 1,
    };
  }

  if (
    existing.count >= MAX_REQUESTS
  ) {
    return {
      success: false,
      remaining: 0,
    };
  }

  existing.count += 1;

  requests.set(
    identifier,
    existing
  );

  return {
    success: true,

    remaining:
      MAX_REQUESTS -
      existing.count,
  };
}