export interface ConsentState {
  v: 1;
  analytics: boolean;
  ads: boolean;
  ts: string;
}
export const CONSENT_COOKIE = "yt_consent";
export const CONSENT_EVENT = "yt:open-consent";

export function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
  if (!m) return null;
  try {
    const c = JSON.parse(decodeURIComponent(m[1])) as ConsentState;
    return c.v === 1 ? c : null;
  } catch {
    return null;
  }
}

export function writeConsent(c: Omit<ConsentState, "v" | "ts">): ConsentState {
  const state: ConsentState = { v: 1, ts: new Date().toISOString(), ...c };
  document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(state))}; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax; secure`;
  return state;
}
