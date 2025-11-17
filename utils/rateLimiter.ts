export class RateLimitError extends Error {
    public retryAfter: number;
    constructor(message: string, retryAfter: number) {
        super(message);
        this.name = 'RateLimitError';
        this.retryAfter = retryAfter;
    }
}

const RATE_LIMIT_COUNT = 15;
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute

export const checkAndRecordApiRequest = (userId: string): { allowed: boolean; retryAfter?: number } => {
    if (!userId) {
        // This should not happen if called after an auth check, but it's a safeguard.
        return { allowed: false, retryAfter: 60 };
    }
    const key = `api-requests-${userId}`;
    const now = Date.now();
    
    let requestTimestamps: number[] = [];
    try {
        const storedTimestamps = localStorage.getItem(key);
        if (storedTimestamps) {
            requestTimestamps = JSON.parse(storedTimestamps);
        }
    } catch (e) {
        console.error("Error reading from localStorage for rate limiting:", e);
        // Fail open if localStorage is broken, but log the error.
        return { allowed: true };
    }
    
    // Filter out requests that are outside the time window.
    const recentTimestamps = requestTimestamps.filter(
        timestamp => now - timestamp < RATE_LIMIT_WINDOW_MS
    );
    
    if (recentTimestamps.length >= RATE_LIMIT_COUNT) {
        const oldestRequestInWindow = recentTimestamps[0];
        const retryAfter = Math.ceil((oldestRequestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000);
        return { allowed: false, retryAfter: retryAfter > 0 ? retryAfter : 1 };
    }
    
    // Add the new request timestamp.
    recentTimestamps.push(now);
    
    try {
        localStorage.setItem(key, JSON.stringify(recentTimestamps));
    } catch (e) {
        console.error("Error writing to localStorage for rate limiting:", e);
        // If we can't write, still allow the request but log the issue.
    }

    return { allowed: true };
};
