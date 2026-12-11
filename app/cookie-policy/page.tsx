import type { Metadata } from "next"
import Link from "next/link"
import ProtectedEmailLink from "@/components/protected-email-link"

export const metadata: Metadata = {
  alternates: { canonical: '/cookie-policy' },
  title: "Cookie Policy | Bhairav Painting Services",
  description: "Cookie Policy for Bhairav Painting Services — which cookies we use, why, and how to change your choice.",
}

export default function CookiePolicyPage() {
  return (
    <main className="pt-32 pb-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-black" style={{color:"#1B2B8A"}}>Cookie Policy</h1>
        <p className="mt-2 text-sm" style={{color:"#6b7280"}}>Last updated: December 2026</p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed" style={{color:"#374151"}}>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>What Are Cookies?</h2>
            <p>Cookies are small files saved in your browser when you visit a website.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Why We Use Them</h2>
            <p>We use cookies to understand our customers better and to see how people find our website. We only use them after you tap Accept on our cookie banner.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Cookies We Use</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Google Analytics (_ga): counts visits and pages viewed. Up to 2 years.</li>
              <li>Google Ads (_gcl_au, gclid): shows which ad brought a visitor. Up to 90 days.</li>
              <li>Meta (_fbp): measures visits from Facebook and Instagram. Up to 90 days.</li>
              <li>Ad click and landing page details saved in your browser: up to 90 days.</li>
              <li>Your cookie choice (Accept or Reject), so we don&apos;t ask again on every visit.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Your Choice</h2>
            <p className="mb-3">If you tap Reject, or don&apos;t choose, these cookies are not used. The website still works fully: you can call, WhatsApp or fill the form.</p>
            <p>You can change your choice any time with &quot;Cookie Settings&quot; at the bottom of every page. You can also delete cookies in your browser settings.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Contact</h2>
            <p>Questions? Email <ProtectedEmailLink className="underline" style={{color:"#1B2B8A"}} />.</p>
          </div>

          <div>
            <p>Read our <Link href="/privacy-policy" className="underline" style={{color:"#1B2B8A"}}>Privacy Policy</Link> for more details.</p>
          </div>

        </div>
      </div>
    </main>
  )
}
