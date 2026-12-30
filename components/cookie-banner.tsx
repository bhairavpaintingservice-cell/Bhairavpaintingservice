'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Lang = 'en' | 'hi' | 'mr'

const TEXT: Record<Lang, { msg: [string, string, string]; accept: string; reject: string }> = {
  en: {
    msg: ['We use cookies to understand our customers better and improve our service. We never sell your data. Read our ', ' and ', '.'],
    accept: 'Accept',
    reject: 'Reject',
  },
  hi: {
    msg: ['हम अपने ग्राहकों को बेहतर समझने और अपनी सेवा सुधारने के लिए कुकीज़ का उपयोग करते हैं। हम आपका डेटा कभी नहीं बेचते। हमारी ', ' और ', ' पढ़ें।'],
    accept: 'स्वीकार करें',
    reject: 'अस्वीकार करें',
  },
  mr: {
    msg: ['आमच्या ग्राहकांना अधिक चांगले समजून घेण्यासाठी आणि आमची सेवा सुधारण्यासाठी आम्ही कुकीज वापरतो. आम्ही तुमचा डेटा कधीही विकत नाही. आमची ', ' आणि ', ' वाचा.'],
    accept: 'स्वीकारा',
    reject: 'नाकारा',
  },
}

export default function CookieBanner() {
  const [show, setShow] = useState(false)
  const [lang, setLang] = useState<Lang>('en')
  const pathname = usePathname()
  // Let visitors read the policies before choosing
  const onPolicyPage = pathname === '/privacy-policy' || pathname === '/cookie-policy'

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

  useEffect(() => {
    if (!show || onPolicyPage) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [show, onPolicyPage])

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

  if (!show || onPolicyPage) return null
  const t = TEXT[lang]

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="bps-cookie-title" className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <img src="/images/bhairav-painting-services.jpg" alt="" width={36} height={36} className="h-9 w-9" />
            <span id="bps-cookie-title" className="text-base font-bold" style={{ color: '#1B2B8A' }}>Bhairav Painting Service</span>
          </div>
          <select value={lang} onChange={(e) => setLang(e.target.value as Lang)} aria-label="Language" className="rounded border border-gray-300 bg-white px-2 py-1 text-sm text-gray-800">
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="mr">मराठी</option>
          </select>
        </div>
        <p className="text-sm leading-relaxed text-gray-700">
          {t.msg[0]}
          <Link href="/privacy-policy" className="underline" style={{ color: '#1B2B8A' }}>Privacy Policy</Link>
          {t.msg[1]}
          <Link href="/cookie-policy" className="underline" style={{ color: '#1B2B8A' }}>Cookie Policy</Link>
          {t.msg[2]}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <button onClick={() => choose(false)} className="rounded-lg px-4 py-3 text-sm font-semibold text-white" style={{ backgroundColor: '#1B2B8A' }}>{t.reject}</button>
          <button onClick={() => choose(true)} className="rounded-lg px-4 py-3 text-sm font-semibold text-white" style={{ backgroundColor: '#1B2B8A' }}>{t.accept}</button>
        </div>
      </div>
    </div>
  )
}
