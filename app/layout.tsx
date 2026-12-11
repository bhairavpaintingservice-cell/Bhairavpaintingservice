import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import PaymentNotice from '@/components/payment-notice'
import CallTracker from '@/components/call-tracker'
import CallNumber from '@/components/call-number'
import CookieBanner from '@/components/cookie-banner'

const inter = { variable: '--font-inter', className: 'font-inter' }
const playfair = { variable: '--font-playfair', className: 'font-playfair' }

export const metadata: Metadata = {
  metadataBase: new URL('https://bhairavpaintingservice.vercel.app'),
  alternates: { canonical: '/' },
  title: 'Bhairav Painting Service | Mumbai, Thane & Bhiwandi',
  description: 'Trusted painting contractors in Mumbai & Bhiwandi. Residential, Commercial & Texture painting. 47+ years experience. Free site visit!',
  keywords: [
    'painting service mumbai',
    'painting contractor bhiwandi',
    'house painting virar vasai',
    'exterior painting mumbai',
    'texture paint contractor mumbai',
    'commercial painting borivali',
    'interior painting thane',
    'building painting kalyan',
    'painter near me mumbai',
    'bhairav painting service'
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Bhairav Painting Service | Mumbai, Thane & Bhiwandi',
    description: 'Professional painting services — Residential, Commercial, Exterior & Designer finishes. 47+ years experience.',
    url: 'https://bhairavpaintingservice.vercel.app',
    siteName: 'Bhairav Painting Service',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Bhairav Painting Service - Professional Painters in Mumbai',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bhairav Painting Service | Mumbai, Thane & Bhiwandi',
    description: 'Professional painting services — Residential, Commercial, Exterior & Designer finishes. 47+ years experience.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}


const schemaMarkup = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Bhairav Painting Service",
  "description": "Professional painting services in Mumbai & Bhiwandi — Residential, Commercial, Exterior & Texture painting.",
  "url": "https://bhairavpaintingservice.vercel.app",
  "telephone": ["+919158800517", "+917387272917"],
  "email": "bhairavpaintingservice@gmail.com",
  "sameAs": ["https://www.facebook.com/profile.php?id=61589093235759", "https://www.instagram.com/bhairavpaintingservice/", "https://www.youtube.com/@BhaviravEnterprise", "https://www.linkedin.com/in/bhavirav-enterprise-918a36369/", "https://x.com/bhairavpainting"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Shop No. 03, H. No. 167/4, Gr. floor, Near Devji Nagar Bus Stop, Opp. Muthoot Finance, Narpoli",
    "addressLocality": "Bhiwandi",
    "addressRegion": "Maharashtra",
    "postalCode": "421302",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "19.3024",
    "longitude": "73.0596"
  },
  "areaServed": ["Mumbai", "Bhiwandi", "Thane", "Kalyan", "Navi Mumbai", "Virar", "Vasai", "Borivali", "Dombivli"],
  "serviceType": [
    "Interior Painting",
    "Exterior Painting",
    "Texture Painting",
    "Commercial Painting",
    "Waterproofing",
    "False Ceiling",
    "Designer Painting"
  ],
  "image": "https://bhairavpaintingservice.vercel.app/og-image.jpg",
  "priceRange": "₹₹",
  "openingHours": "Mo-Su 08:00-20:00"
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Consent Mode v2 (Advanced + Redaction). Must stay ABOVE Google Tag Manager. */}
        <script dangerouslySetInnerHTML={{__html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            ad_storage: 'denied',
            analytics_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            wait_for_update: 500
          });
          gtag('set', 'ads_data_redaction', true);
          gtag('set', 'url_passthrough', true);
          try {
            var c = JSON.parse(localStorage.getItem('bps_consent'));
            if (c) {
              var v = c.accepted ? 'granted' : 'denied';
              gtag('consent', 'update', { ad_storage: v, analytics_storage: v, ad_user_data: v, ad_personalization: v });
            }
          } catch (e) {}
        `}} />
        {/* Google Tag Manager */}
        <script dangerouslySetInnerHTML={{__html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-K58KMSPL');`}} />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-JP7MH6N3NC"></script>
        <script dangerouslySetInnerHTML={{__html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-JP7MH6N3NC');
        `}} />
        {/* Google Ads website call conversion (phone snippet) - main number only.
            The callback only stores the forwarding number; <CallNumber /> applies it after hydration. */}
        <script dangerouslySetInnerHTML={{__html: `
          gtag('config', 'AW-17375259261/_an5CJ3R5sAdEP3Uld1A', {
            'phone_conversion_number': '9158800517',
            'phone_conversion_callback': function (formatted_number, mobile_number) {
              window.bpsCallNumber = { formatted: formatted_number, mobile: mobile_number };
              if (window.bpsApplyCallNumber) window.bpsApplyCallNumber();
            }
          });
        `}} />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {/* Google Tag Manager noscript */}
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-K58KMSPL" height="0" width="0" style={{display:"none", visibility:"hidden"}}></iframe></noscript>
        <PaymentNotice />
        <Header />
        <CallTracker />
        <CallNumber />
        <main className="pt-[100px]">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </body>
    </html>
  )
}
