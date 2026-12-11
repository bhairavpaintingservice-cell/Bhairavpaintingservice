'use client'

export default function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('bps-open-cookie-settings'))}
      className="text-sm text-white/70 hover:text-white transition-colors"
    >
      Cookie Settings
    </button>
  )
}
