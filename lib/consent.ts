// Reads the visitor's cookie banner choice (saved by components/cookie-banner.tsx).
export function hasAdsConsent(): boolean {
  if (typeof window === "undefined") return false
  try {
    const c = JSON.parse(localStorage.getItem("bps_consent") || "null")
    return !!(c && c.accepted)
  } catch {
    return false
  }
}
