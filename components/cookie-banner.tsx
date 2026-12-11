'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

type Lang = 'en' | 'hi' | 'mr'

const TEXT: Record<Lang, { msg: [string, string, string]; accept: string; reject: string }> = {
  en: { msg: ['We use cookies to understand our customers better. Read our ', ' and ', '.'], accept: 'Accept', reject: 'Reject' },
  hi: { msg: ['हम अपने ग्राहकों को बेहतर समझने के लिए कुकीज़ का उपयोग करते हैं। हमारी ', ' और ', ' पढ़ें।'], accept: 'स्वीकार करें', reject: 'अस्वीकार करें' },
  mr: { msg: ['आमच्या ग्राहकांना अधिक चांगले समजून घेण्यासाठी आम्ही कुकीज वापरतो. आमची ', ' आणि ', ' वाचा.'], accept: 'स्वीकारा', reject: 'नाकारा' },
}

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  const [lang, setLang] = useState<Lang>('en')

  useEffect(() => {
    try {
      if (!localStorage.getItem('bps_consent')) setShow(true)
    } catch {
      setShow(true)
    }
    const open = () => setShow(true)
    window.addEventListener('bps-open-cookie-settings', open)
    return () => window.removeEventListener('bps-open-cookie-settings', open)
  }, [])

  function choose(accepted: boolean) {
    const v = accepted ? 'granted' : 'denied'
    try {
      localStorage.setItem('bps_consent', JSON.stringify({ accepted, ts: new Date().toISOString(), v: 1 }))
    } catch {}
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any
    w.dataLayer = w.dataLayer || []
    const gtag = w.gtag || function () { w.dataLayer.push(arguments) }
    gtag('consent', 'update', { ad_storage: v, analytics_storage: v, ad_user_data: v, ad_personalization: v })
    w.dataLayer.push({ event: 'bps_consent_update', bps_consent: accepted ? 'accepted' : 'rejected' })
    window.dispatchEvent(new Event('bps-consent-change'))
    setShow(false)
  }

  if (!show) return null
  const t = TEXT[lang]

  return (
    <div role="region" aria-label="Cookie consent" className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 md:flex-row md:items-center">
        <p className="flex-1 text-sm leading-relaxed text-gray-800">
          {t.msg[0]}
          <Link href="/privacy-policy" className="underline">Privacy Policy</Link>
          {t.msg[1]}
          <Link href="/cookie-policy" className="underline">Cookie Policy</Link>
          {t.msg[2]}
        </p>
        <div className="flex items-center gap-2">
          <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} aria-label="Language" className="rounded border border-gray-300 bg-white px-2 py-2 text-sm text-gray-800">
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
          </select>
          <button onClick={() => choose(false)} className="min-w-[110px] flex-1 rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white">{t.reject}</button>
          <button onClick={() => choose(true)} className="min-w-[110px] flex-1 rounded border border-gray-900 bg-gray-900 px-4 py-2 text-sm font-medium text-white">{t.accept}</button>
        </div>
      </div>
    </div>
  )
}
