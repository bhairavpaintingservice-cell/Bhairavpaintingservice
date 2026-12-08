import type { Metadata } from "next"
import Link from "next/link"
import ProtectedEmailLink from "@/components/protected-email-link"

export const metadata: Metadata = {
  alternates: { canonical: '/privacy-policy' },
  title: "Privacy Policy | Bhairav Painting Services",
  description: "Privacy Policy for Bhairav Painting Services — what information we collect, why, and how to reach us.",
}

export default function PrivacyPolicyPage() {
  return (
    <main className="pt-32 pb-20">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <h1 className="text-3xl font-black" style={{color:"#1B2B8A"}}>Privacy Policy</h1>
        <p className="mt-2 text-sm" style={{color:"#6b7280"}}>Last updated: December 2026</p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed" style={{color:"#374151"}}>

          <div>
            <p>This page explains what information Bhairav Painting Services collects on this website and why.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>What We Collect</h2>
            <p className="mb-2 font-semibold">From you:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Phone number</li>
              <li>Your message (what you need, which service)</li>
              <li>Your location</li>
            </ul>
            <p className="mb-2 font-semibold">About your enquiry:</p>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Enquiry number, date and time</li>
              <li>Status of your enquiry (site visit done, WhatsApp or call done, work started)</li>
              <li>Whether it became a confirmed lead, and the type of lead</li>
              <li>Service and page you enquired from</li>
            </ul>
            <p className="mb-2 font-semibold">How you found us:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Source and channel (Google search, Google ad, direct visit, etc.)</li>
              <li>Ad campaign details, landing page, referring page and UTM tags</li>
              <li>The same details from your first visit, kept separately</li>
              <li>Google ad click ID (stored in your browser for up to 90 days)</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Why We Collect It</h2>
            <p>To reply to your enquiry, fix a site visit, give you a quote, and see which of our ads and pages bring customers.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Who Else Sees It</h2>
            <p>We never sell your information. We use Google (Analytics, Ads, Tag Manager, Sheets) and Vercel (website hosting). They handle some of your data under their own privacy policies. We share it with nobody else, unless the law asks us to.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>How Long We Keep It</h2>
            <p>Enquiry details: up to 24 months after we last spoke, then deleted. Ad click ID in your browser: up to 90 days.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Your Rights and Help</h2>
            <p className="mb-3">You can ask us to show, correct or delete your information, withdraw your consent, or name a nominee to act for you.</p>
            <p>For any help or complaint, message us on WhatsApp: <a href="https://wa.me/918237111229" className="underline" style={{color:"#1B2B8A"}}>+91 8237111229</a> (WhatsApp only, no calls). If the number doesn&apos;t work, email <ProtectedEmailLink className="underline" style={{color:"#1B2B8A"}} />. We will reply within 30 days.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Grievance Officer</h2>
            <p>Name: Parbhat</p>
            <p>Designation: Manager</p>
            <p>Business: Bhairav Painting Services</p>
            <p>WhatsApp: <a href="https://wa.me/918237111229" className="underline" style={{color:"#1B2B8A"}}>+91 8237111229</a> (WhatsApp only, no calls)</p>
            <p>Email: <ProtectedEmailLink className="underline" style={{color:"#1B2B8A"}} /></p>
          </div>

          <div>
            <h2 className="text-lg font-bold mb-3" style={{color:"#1B2B8A"}}>Contact</h2>
            <p>Bhairav Painting Services</p>
            <p>Shop No. 03, H. No. 167/4, Gr. Floor, Near Devji Nagar Bus Stop, Opp Muthoot Finance, Narpoli, Bhiwandi - 421302, Maharashtra</p>
            <p>Phone: <a href="tel:+919158800517" className="underline" style={{color:"#1B2B8A"}}>+91 9158800517</a> / <a href="tel:+917387272917" className="underline" style={{color:"#1B2B8A"}}>+91 7387272917</a></p>
            <p>Email: <ProtectedEmailLink className="underline" style={{color:"#1B2B8A"}} /></p>
          </div>

        </div>

        <div className="mt-10">
          <Link href="/" className="text-sm font-semibold" style={{color:"#1B2B8A"}}>← Back to Home</Link>
        </div>
      </div>
    </main>
  )
}
