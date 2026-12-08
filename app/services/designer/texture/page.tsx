"use client"

import { pushLeadEvent, pushWhatsAppFormEvent } from "@/components/call-tracker"
import { useState } from "react"
import ConsentCheckbox from "@/components/consent-checkbox"
import Link from "next/link"
import Image from "next/image"
import { Phone, MessageCircle, ChevronDown, CheckCircle, Star, Clock, Award, Shield } from "lucide-react"
import type { Metadata } from "next"

const designerServices = [
  { icon: "🎨", title: "Stencil Wall Design", desc: "Custom stencil patterns on feature walls. Geometric, floral, abstract — any design.", tag: "Most Popular", location: "Thane", img: "/images/designer/stencil-wall.jpg", gallery: "/gallery/stencil-wall" },
  { icon: "🖌️", title: "Accent Wall", desc: "Bold single-wall colour or finish to create a focal point in any room.", tag: "Trending", location: "Bhiwandi", img: "/images/designer/accent-wall.jpg", gallery: "/gallery/accent-wall" },
  { icon: "✨", title: "Feature Wall", desc: "Full feature wall treatment — combination of colour, texture & design.", tag: "Premium", location: "Mumbai", img: "/images/designer/feature-wall.jpg", gallery: "/gallery/feature-wall" },
  { icon: "🥇", title: "Metallic Designer Wall", desc: "Gold, silver & copper metallic finishes for a luxury statement wall.", tag: "Luxury", location: "Navi Mumbai", img: "/images/designer/metallic-wall.jpg", gallery: "/gallery/metallic-wall" },
  { icon: "🎭", title: "Combination Finish", desc: "Mix of texture + stencil or designer print + solid colour. Custom-designed to your taste.", tag: "Custom", location: "Navi Mumbai", img: "/images/designer/combination-finish.jpg", gallery: "/gallery/combination-finish" },
]

const textureTypes = [
  { icon: "🏖️", gallery: "/gallery/sand-texture", title: "Sand Texture", desc: "Grainy sand-effect finish that adds warmth & depth to walls. Popular for living rooms & bedrooms.", tag: "Most Popular", img: "/images/designer/texture-sand.jpg" },
  { icon: "🧽", gallery: "/gallery/sponge-texture", title: "Sponge Texture", desc: "Soft sponge-dabbed pattern giving walls a rich, layered look. Great for bedrooms & feature walls.", tag: "Budget-Friendly", img: "/images/designer/texture-sponge.jpg" },
  { icon: "🪨", gallery: "/gallery/rustic-stone-texture", title: "Rustic / Stone Texture", desc: "Earthy stone or brick-effect finish for a raw, natural look. Perfect for accent walls & TV walls.", tag: "Trending", img: "/images/designer/texture-rustic.jpg" },
  { icon: "✨", gallery: "/gallery/metallic-texture", title: "Metallic Texture", desc: "Shiny metallic finish — gold, silver, copper tones. Adds glamour & elegance to living rooms.", tag: "Luxury", img: "/images/designer/texture-metallic.jpg" },
]


const galleryProjects = [
  { title: "Stencil Wall Design", location: "Thane", img: "/images/designer/stencil-project.jpg" },
  { title: "Accent Wall", location: "Bhiwandi", img: "/images/designer/accent-project.jpg" },
  { title: "Feature Wall", location: "Mumbai", img: "/images/designer/feature-project.jpg" },
  { title: "Metallic Designer Wall", location: "Navi Mumbai", img: "/images/designer/metallic-project.jpg" },
  { title: "Texture Finish", location: "Kalyan", img: "/images/designer/texture-project.jpg" },
  { title: "Combination Finish", location: "Thane", img: "/images/designer/combination-project.jpg" },
]

const areaPaint = [
  { title: "Living Room Wall", desc: "Stencil designs, accent walls & texture finishes for living rooms.", img: "/images/designer/area-living-room.jpg", alt: "Designer wall painting in living room Mumbai Thane Bhiwandi" },
  { title: "Bedroom Accent Wall", desc: "Soft accent walls & soothing texture finishes for bedrooms.", img: "/images/designer/area-bedroom.jpg", alt: "Bedroom accent wall painting Thane Bhiwandi" },
  { title: "TV Unit Feature Wall", desc: "Premium feature walls behind TV units — texture + designer finish.", img: "/images/designer/area-tv-wall.jpg", alt: "TV unit feature wall designer painting Mumbai" },
  { title: "Hall / Foyer Wall", desc: "Bold texture finishes for halls & foyers — first impression matters.", img: "/images/designer/area-hall.jpg", alt: "Hall foyer texture wall painting Bhiwandi Thane" },
  { title: "Office Feature Wall", desc: "Professional designer walls for offices & corporate spaces.", img: "/images/designer/area-office.jpg", alt: "Office feature wall designer painting Mumbai Navi Mumbai" },
  { title: "Shop / Showroom Wall", desc: "Attractive designer & texture finishes for shops & showrooms.", img: "/images/designer/area-shop.jpg", alt: "Shop showroom designer wall painting Kalyan Thane" },
  { title: "Kids Room Wall", desc: "Fun & creative wall designs for kids rooms — stencils, themes & colours.", img: "/images/designer/area-kids-room.jpg", alt: "Kids room wall painting designer stencil Mumbai Thane Bhiwandi" },
]
const whyUs = [
  { icon: <Award size={20} />, title: "47+ Years Experience", desc: "Decades of designer & texture painting experience across Mumbai, Thane & Bhiwandi." },
  { icon: <Shield size={20} />, title: "Premium Materials Only", desc: "Asian Paints, Berger & premium texture materials — no cheap alternatives." },
  { icon: <Star size={20} />, title: "Owner Supervised", desc: "Owner personally visits, supervises & inspects every designer/texture job." },
  { icon: <CheckCircle size={20} />, title: "Custom Designs", desc: "Every design is custom — stencil, colour, finish all chosen by you." },
  { icon: <CheckCircle size={20} />, title: "Material + Labour", desc: "Complete package — no need to arrange anything separately." },
  { icon: <Clock size={20} />, title: "On-Time Delivery", desc: "We give timeline before starting and deliver on time — always." },
]

const processSteps = [
  { n: "1", title: "Free Site Visit", desc: "We visit, understand your space & suggest suitable finishes." },
  { n: "2", title: "Design Consultation", desc: "Colour, pattern & finish options shown. Sample patches applied." },
  { n: "3", title: "Written Quote", desc: "Clear quote — area, material, finish, cost — all in writing." },
  { n: "4", title: "Surface Prep", desc: "Sanding, filling & priming for perfect base." },
  { n: "5", title: "Application", desc: "Designer / texture finish applied by expert team." },
  { n: "6", title: "Final Inspection", desc: "Owner inspects & you approve before we close the job." },
]

const faqs = [
  { q: "Designer wall painting kya hoti hai?", a: "Designer wall painting mein stencils, accent colours, feature panels & metallic finishes use karke bold statement wall create ki jaati hai — usually ek wall pe." },
  { q: "Texture painting kya hoti hai?", a: "Texture painting mein sand, sponge, rustic ya metallic finish apply karke wall ko depth aur premium tactile look diya jaata hai." },
  { q: "Designer wall aur texture painting mein kya difference hai?", a: "Designer wall usually ek accent/feature wall pe hoti hai — patterns aur designs ke saath. Texture painting poore room ki walls pe texture finish deta hai." },
  { q: "Kaunsa better hai — designer wall ya texture painting?", a: "Dono different purposes ke liye hain. TV wall ya bedroom accent ke liye designer wall better hai. Poore room ke liye texture painting zyada suitable hai." },
  { q: "Sand texture kya hota hai?", a: "Sand texture ek grainy finish hai jo wall ko natural sand jaisi feel deta hai. Living rooms aur bedrooms ke liye bahut popular hai." },
  { q: "Metallic finish kya hoti hai?", a: "Metallic finish mein gold, silver ya copper tones use hote hain — walls ko glamorous aur luxurious look milta hai." },
  { q: "Designer wall painting kitne din mein hoti hai?", a: "Ek feature/accent wall 1–2 din mein complete ho jaati hai. Poora room 2–4 din le sakta hai depending on design complexity." },
  { q: "Texture painting kitne din mein hoti hai?", a: "Ek room ki texture painting 1–3 din mein complete hoti hai. Multiple rooms ke liye 3–7 din lag sakte hain." },
  { q: "Kya aap sample patch pehle dikhate hain?", a: "Haan, hum design consultation mein sample patches apply karte hain taaki aap final look pehle dekh sakein." },
  { q: "Texture painting ka cost kitna hota hai?", a: "Texture painting ka cost finish type, area aur material ke hisab se vary karta hai. Free site visit ke baad exact written quote milta hai." },
  { q: "Designer wall painting ka cost kitna hai?", a: "Design complexity, stencil type aur area ke hisab se cost vary karti hai. Free consultation ke baad quote confirm hota hai." },
  { q: "Kya aap Asian Paints texture use karte hain?", a: "Haan, Asian Paints, Berger aur premium texture brands use karte hain — quality materials se hi kaam karte hain." },
  { q: "Kya aap Bhiwandi aur Mumbai mein designer texture painting services dete hain?", a: "Haan, hamare designer texture wall experts aur wall texture experts Bhiwandi, Mumbai, Thane sab jagah designer aur textured painting services dete hain. Premium texture painters aur decorative wall painting experts ki team available hai." },
  { q: "Kya monsoon mein bhi texture ya designer wall painting ho sakti hai?", a: "Haan, hum rain-proof aur rain-resistant texture coating use karte hain jo monsoon mein bhi durable rehti hai. Pre-monsoon texture painting recommend karte hain best long-term result ke liye." },
  { q: "Modern aur luxury texture finishes kya options hain?", a: "Luxury texture painting services aur modern designer wall finish options mein Royal Play, metallic texture, sponge texture aur stencil designs shamil hain — apni space ke hisab se choose kar sakte hain." },
  { q: "Agar wall damaged ho toh designer texture se pehle repair hoti hai kya?", a: "Haan, hum wall repair contractors ki tarah pehle Mumbai mein damaged surface ko repair karte hain, phir usi wall pe designer texture ya wall painting apply karte hain — smooth aur long-lasting finish ke liye." },
  { q: "Texture painting service kin areas mein available hai?", a: "Texture painting Thane, Dombivli, Kasheli, Kalyan, Navi Mumbai aur Kalher — sab jagah available hai, designer painting Thane bhi isi team se hoti hai." },
  { q: "Metallic ya modern wall painting finishes bhi milte hain?", a: "Haan, metallic wall finish aur modern wall painting services dono available hain — Mumbai mein designer wall painting projects mein yeh popular choices hain." },
]

const areas = ["Mumbai", "Thane", "Bhiwandi", "Kalyan", "Navi Mumbai", "Dombivli", "Vasai", "Andheri", "Kasheli", "Kalher"]


const schemaData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Designer & Texture Painting",
  "description": "Premium designer wall and texture painting finishes for homes and offices in Mumbai.",
  "provider": {
    "@type": "LocalBusiness",
    "name": "Bhairav Painting Service",
    "telephone": ["+919158800517", "+917387272917"],
    "areaServed": ["Mumbai", "Thane", "Bhiwandi", "Kalyan", "Navi Mumbai"]
  },
  "areaServed": ["Mumbai", "Thane", "Bhiwandi", "Kalyan", "Navi Mumbai"]
}

export default function DesignerTexturePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [form, setForm] = useState({ name: "", phone: "", service: "", area: "", message: "" })
  const [consent, setConsent] = useState(false)

  const handleSubmit = () => {
    if (!consent) { alert("Please tick the box to continue."); return }
    if (!form.name.trim() || !form.phone.trim()) {
      alert("Please enter your name and phone number.")
      return
    }
    const service = form.service && !form.service.startsWith("Select") ? form.service : "Not specified"
    pushLeadEvent("designer_texture_service_page", { service, area: form.area }, false, { phone: form.phone, name: form.name, service, location: form.area, message: form.message })
    const msg = encodeURIComponent(
      `Hi, I need Designer Wall or Texture Painting quote.\nName: ${form.name}\nPhone: ${form.phone}\nService: ${service}\nArea: ${form.area || "Not specified"}\nMessage: ${form.message || "-"}`
    )
    pushWhatsAppFormEvent("designer_texture_service_page")
    window.open(`https://wa.me/919158800517?text=${msg}`, "_blank")
  }

  return (
    <main className="font-sans">

      {/* HERO */}
      <section className="bg-gray-900 py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-orange-500/20 border border-orange-500/30 text-orange-400 text-xs font-bold tracking-widest px-4 py-1 rounded-full uppercase mb-5">
            ✦ Designer Wall & Texture Finishes
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">
            Designer Wall Painting &<br />
            <span className="text-orange-500">Texture Finishes</span><br />
            in Mumbai, Thane, Bhiwandi & Kalyan
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-base leading-relaxed">
            Stencil designs, accent walls, feature walls & premium texture finishes — Sand, Sponge, Rustic & Metallic. 47+ years experience. Free site visit!
          </p>
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {["Free Site Visit", "Designer & Texture Finishes", "Genuine Materials", "Trained Team", "Owner Supervised"].map(p => (
              <span key={p} className="bg-white/10 border border-white/20 text-gray-300 text-xs font-semibold px-3 py-1 rounded-full">✓ {p}</span>
            ))}
          </div>
          <div className="flex gap-3 justify-center flex-wrap mb-10">
            <a href="https://wa.me/919158800517?text=Hi%2C%20I%20need%20Designer%20Wall%20or%20Texture%20Painting%20quote" className="bg-green-500 hover:bg-green-600 text-white font-bold px-7 py-3 rounded-lg flex items-center gap-2 transition">
              <MessageCircle size={16} /> Get Free Quote on WhatsApp
            </a>
            <a href="tel:+919158800517" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3 rounded-lg flex items-center gap-2 transition">
              <Phone size={16} /> Call: 9158800517
            </a>
      <a href="tel:+917387272917" className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3 rounded-lg flex items-center gap-2 transition">
              <Phone size={16} /> Call: 7387272917
            </a>
          </div>
          <div className="flex justify-center gap-10 flex-wrap">
            {[["47+", "Years Experience"], ["FREE", "Site Visit"], ["500+", "Projects Done"], ["9+", "Finish Options"]].map(([val, label]) => (
              <div key={label} className="text-center">
                <span className="block text-2xl font-black text-orange-500">{val}</span>
                <span className="text-xs text-gray-400 uppercase tracking-widest">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Quick Overview</p>
          <h2 className="text-3xl font-black text-gray-900 mb-4">What Are Designer Wall & Texture Finishes?</h2>
          <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Designer wall painting uses stencils, accent colours, feature panels & metallic finishes to create a bold statement wall — usually on one wall of a room. Texture painting applies a textured material such as sand, sponge, rustic or metallic finish across an entire wall to add depth, grain & a premium tactile look. Both can be combined for a fully custom result, and we provide both services across Mumbai, Thane, Bhiwandi, Kalyan & Navi Mumbai with a free site visit.
          </p>
        </div>
      </section>

      {/* COMMON PROBLEMS / WHY DESIGNER WALLS */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Why Designer Walls</p>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Plain Walls Ho Gayi Boring? Yahan Se Shuru Karo</h2>
          <p className="text-sm leading-relaxed text-gray-600 mb-8">Bahut sare beautifully painted interiors bhi plain lagte hain kyunki har wall same colour aur same finish mein hoti hai. Modern homes aur commercial spaces ko sirf ek feature wall chahiye hoti hai jo poore room ka look badal de — bina full renovation kiye. Log usually humse tab contact karte hain jab unhe:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {[
              { icon: "🛋️", title: "Plain Living Room", desc: "Living room ko premium space mein transform karna hai." },
              { icon: "📺", title: "TV Unit Wall", desc: "Stylish TV unit feature wall chahiye." },
              { icon: "🛏️", title: "Master Bedroom", desc: "Bedroom mein elegance add karna hai." },
              { icon: "🏢", title: "Office Reception", desc: "Reception & conference room ko modernise karna hai." },
              { icon: "🍽️", title: "Restaurant / Café", desc: "Ambience improve karke customer experience better banana hai." },
              { icon: "🛍️", title: "Retail Showroom", desc: "Eye-catching showroom design chahiye." },
            ].map((p, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-5 flex gap-3 items-start">
                <span className="text-2xl shrink-0">{p.icon}</span>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">{p.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-orange-50 border border-orange-100 rounded-xl p-5">
            <p className="text-sm text-gray-600 leading-relaxed">Designer wall painting aur texture finishes ek simple tareeka hai unique interior create karne ka — bina poora ghar ya office repaint kiye, sirf apni property ka visual appeal badhaakar.</p>
          </div>
        </div>
      </section>

      {/* DESIGNER SERVICES */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Category 1</p>
          <h2 className="text-3xl font-black text-gray-900 mb-3">🎨 Designer Wall Painting Services</h2>
          <p className="text-gray-500 mb-8">Premium designer wall finishes for homes, flats & commercial spaces.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {designerServices.map(s => (
              <div key={s.title} className="bg-white border rounded-xl overflow-hidden hover:border-orange-400 hover:-translate-y-1 transition-all shadow-sm">
                {s.img ? (
                  <a href={s.gallery} className="block relative h-44 group overflow-hidden">
                    <Image src={s.img} alt={`${s.title} - Designer Wall Painting Mumbai Thane Bhiwandi`} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white text-xs font-bold px-3 py-1.5 rounded-full" style={{color:"#1B2B8A"}}>View More →</span>
                    </div>
                  </a>
                ) : (
                  <div className="w-full h-44 bg-gray-100 flex items-center justify-center text-4xl">{s.icon}</div>
                )}
                <div className="p-5">
                  <h3 className="font-bold text-base text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{s.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="inline-block bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold px-3 py-1 rounded-full">{s.tag}</span>
                    <span className="text-xs text-gray-400">📍 {s.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEXTURE TYPES */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Category 2</p>
          <h2 className="text-3xl font-black text-gray-900 mb-3">🧱 Texture Painting Finishes</h2>
          <p className="text-gray-500 mb-8">Whole room texture finishes — budget to luxury options available.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {textureTypes.map(t => (
              <div key={t.title} className="bg-gray-50 border rounded-xl overflow-hidden hover:border-orange-400 transition shadow-sm">
                {t.img ? (
                  <a href={t.gallery || "/gallery/designer-texture"} className="block relative h-40 group overflow-hidden">
                    <Image src={t.img} alt={`${t.title} - Texture Painting Mumbai Thane Bhiwandi`} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="bg-white text-xs font-bold px-3 py-1.5 rounded-full" style={{color:"#1B2B8A"}}>View More →</span>
                    </div>
                  </a>
                ) : (
                  <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-3xl">{t.icon}</div>
                )}
                <div className="p-4">
                  <span className="text-xs bg-orange-50 text-orange-600 font-bold px-2 py-0.5 rounded-full mb-2 inline-block">{t.tag}</span>
                  <h3 className="font-bold text-sm text-gray-900 mb-2">{t.title}</h3>
                  <p className="text-xs text-gray-500">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2 text-center">Compare Options</p>
          <h2 className="text-3xl font-black text-gray-900 mb-3 text-center">Designer Wall vs Texture Painting</h2>
          <p className="text-gray-500 text-center mb-8">Which is right for you?</p>
          <div className="overflow-x-auto">
            <table className="w-full bg-white border rounded-xl overflow-hidden shadow-sm">
              <thead className="bg-orange-500 text-white">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-bold">Feature</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">Designer Wall Painting</th>
                  <th className="px-4 py-3 text-left text-sm font-bold">Texture Painting</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {[
                  ["Style", "Decorative Design", "Surface Finish"],
                  ["Best For", "One feature / accent wall", "Whole room / all walls"],
                  ["Look", "Stencil Patterns, Feature Wall", "Sand, Rustic, Premium Texture"],
                  ["Budget Range", "Mid to Premium", "Budget to Premium"],
                  ["Time to Complete", "1–2 days per wall", "1–3 days per room"],
                  ["Custom Colours", "✅ Any colour / design", "✅ Any colour"],
                  ["Popular Rooms", "TV Wall, Bedroom Accent", "Bedrooms, Living Rooms"],
                ].map(([f, d, t], i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-700">{f}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{d}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{t}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Why Choose Us</p>
          <h2 className="text-3xl font-black text-gray-900 mb-8">Why Choose Bhairav for Designer & Texture Work</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {whyUs.map((w, i) => (
              <div key={i} className="flex gap-3 items-start bg-gray-50 rounded-xl p-5">
                <div className="text-orange-500 mt-1 flex-shrink-0">{w.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">{w.title}</h3>
                  <p className="text-gray-500 text-xs mt-1">{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Our Process</p>
          <h2 className="text-3xl font-black text-gray-900 mb-8">How We Work — Step by Step</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {processSteps.map(s => (
              <div key={s.n} className="bg-white border rounded-xl p-5 shadow-sm">
                <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-black text-lg mb-3">{s.n}</div>
                <h3 className="font-bold text-sm text-gray-900 mb-1">{s.title}</h3>
                <p className="text-xs text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Service Areas</p>
          <h2 className="text-3xl font-black text-gray-900 mb-6">Areas We Serve</h2>
          <div className="flex flex-wrap gap-3 mb-6">
            {areas.map(a => (
              <span key={a} className="bg-orange-50 border border-orange-200 text-orange-700 font-semibold text-sm px-4 py-2 rounded-full">{a}</span>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Our Work</p>
          <h2 className="text-3xl font-black text-gray-900 mb-3">Recent Projects</h2>
          <p className="text-gray-500 mb-8">Real projects done by us across Mumbai, Thane, Bhiwandi & nearby areas.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryProjects.map((p, i) => (
              p.img ? (
                <div key={i} className="relative group overflow-hidden rounded-xl shadow-sm">
                  <img src={p.img} alt={`${p.title} - Designer Texture Painting ${p.location} Mumbai Thane`} title={p.title} loading="lazy" className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-[#1B2B8A]/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-bold">View More →</span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-3">
                    <p className="text-white text-xs font-bold">{p.title}</p>
                    <p className="text-gray-300 text-xs">📍 {p.location}</p>
                  </div>
                </div>
              ) : null
            ))}
          </div>
        </div>
      </section>


      {/* AREAS WE PAINT */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Where We Work</p>
          <h2 className="text-3xl font-black text-gray-900 mb-3">Areas We Paint</h2>
          <p className="text-gray-500 mb-8">Designer wall & texture painting for every room — homes, offices & commercial spaces.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {areaPaint.map((a, i) => (
              <div key={i} className="bg-white border rounded-xl overflow-hidden shadow-sm hover:border-orange-400 hover:-translate-y-1 transition-all">
                <img src={a.img} alt={a.alt} title={a.title} className="w-full h-44 object-cover" loading="lazy" />
                <div className="p-4">
                  <h3 className="font-bold text-sm text-gray-900 mb-1">{a.title}</h3>
                  <p className="text-xs text-gray-500">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* CHOOSING THE RIGHT FINISH */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Decision Guide</p>
          <h2 className="text-3xl font-black text-gray-900 mb-3">Apni Space Ke Liye Sahi Finish Kaise Chuney</h2>
          <p className="text-gray-500 mb-8 text-sm">Har space ka design goal alag hota hai — room size, lighting aur furniture ke hisaab se hum right finish recommend karte hain.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { icon: "🖌️", title: "Accent Walls", desc: "Modern living rooms aur bedrooms ke liye ideal." },
              { icon: "✨", title: "Feature Walls", desc: "TV units aur entrance areas ke liye best." },
              { icon: "🥇", title: "Metallic Finishes", desc: "Luxury homes, offices aur hotels ke liye suitable." },
              { icon: "🪨", title: "Stone & Rustic Textures", desc: "Contemporary aur industrial interiors ke liye perfect." },
              { icon: "🎨", title: "Stencil Designs", desc: "Kids rooms, cafés aur creative spaces ke liye great." },
              { icon: "🎭", title: "Combination Finishes", desc: "Premium residential aur commercial interiors ke liye recommended." },
            ].map((g, i) => (
              <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-5 flex gap-3 items-start">
                <span className="text-2xl shrink-0">{g.icon}</span>
                <div>
                  <h3 className="font-bold text-sm text-gray-900">{g.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2 text-center">FAQs</p>
          <h2 className="text-3xl font-black text-gray-900 mb-3 text-center">Frequently Asked Questions</h2>
          <p className="text-gray-500 text-center mb-8">Common questions about designer wall & texture painting.</p>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-gray-50 border rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center p-5 text-left font-semibold text-gray-900 hover:bg-gray-100 transition"
                >
                  {faq.q}
                  <ChevronDown size={18} className={`text-orange-500 transition-transform flex-shrink-0 ml-3 ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <p className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">Related Services</p>
          <h2 className="text-2xl font-black text-gray-900 mb-6">Other Services We Offer</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              ["Residential Painting", "/services/residential", "/images/residential.webp"],
              ["Interior Painting", "/services/interior", "/images/portfolio-bedroom.webp"],
              ["Exterior Painting", "/services/exterior", "/images/exterior-new.jpg"],
              ["Waterproofing", "/services/waterproofing", "/images/waterproofing.jpg"],
              ["Commercial Painting", "/services/commercial", "/images/commercial.webp"],
              ["Building Painting", "/services/building", "/images/portfolio-building.webp"],
            ].map(([label, href, img]) => (
              <Link key={href} href={href} className="group block bg-gray-50 border rounded-xl overflow-hidden hover:border-orange-400 transition shadow-sm">
                <img src={img} alt={`${label} Mumbai Thane Bhiwandi`} loading="lazy" className="w-full h-28 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="p-2 text-center">
                  <span className="text-xs font-bold text-gray-700 group-hover:text-orange-600 transition">{label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM + CTA - Combined Orange Section */}
      <section className="bg-orange-500 py-16 px-4 text-center" id="contact">
        <h2 className="text-3xl md:text-4xl font-black text-white mb-3">Get A Free Designer & Texture Painting Quote</h2>
        <p className="text-orange-100 mb-8">Serving Mumbai, Thane, Bhiwandi, Kalyan &amp; Navi Mumbai. Free site visit — no obligation.</p>
        <div className="flex gap-4 justify-center flex-wrap mb-10">
          <a href="tel:+919158800517" className="bg-white text-orange-600 font-bold px-8 py-3 rounded-lg flex items-center gap-2 hover:bg-orange-50 transition">
            <Phone size={18} /> Call Now: 9158800517
          </a>
      <a href="tel:+917387272917" className="bg-white text-orange-600 font-bold px-8 py-3 rounded-lg flex items-center gap-2 hover:bg-orange-50 transition">
            <Phone size={18} /> Call Now: 7387272917
          </a>
          <a href="https://wa.me/919158800517?text=Hi%2C%20I%20need%20Designer%20Wall%20or%20Texture%20Painting%20quote" className="border-2 border-white text-white font-bold px-8 py-3 rounded-lg flex items-center gap-2 hover:bg-white hover:text-orange-600 transition">
            <MessageCircle size={18} /> WhatsApp Now
          </a>
        </div>
        <div className="max-w-2xl mx-auto bg-orange-600 rounded-2xl p-8 shadow-lg text-left">
          <h3 className="text-white font-bold text-lg text-center mb-6">📋 Free Quote — Fill Form Below</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-orange-200 uppercase tracking-widest mb-1">Your Name *</label>
              <input type="text" placeholder="Enter your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-lg px-4 py-3 text-sm focus:outline-none bg-white text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-orange-200 uppercase tracking-widest mb-1">Phone Number *</label>
              <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-lg px-4 py-3 text-sm focus:outline-none bg-white text-gray-800" />
            </div>
            <div>
              <label className="block text-xs font-bold text-orange-200 uppercase tracking-widest mb-1">Service Type</label>
              <select aria-label="Service Type" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full rounded-lg px-4 py-3 text-sm focus:outline-none bg-white text-gray-800">
                <option>Select Service</option>
                <option>Stencil Wall Design</option>
                <option>Accent Wall</option>
                <option>Feature Wall</option>
                <option>Metallic Designer Wall</option>
                <option>Combination Finish</option>
                <option>Sand Texture</option>
                <option>Sponge Texture</option>
                <option>Rustic / Stone Texture</option>
                <option>Metallic Texture</option>
                <option>Not Sure / Need Suggestion</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-orange-200 uppercase tracking-widest mb-1">Your Area</label>
              <input type="text" placeholder="e.g. Bhiwandi, Thane, Kalyan..." value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className="w-full rounded-lg px-4 py-3 text-sm focus:outline-none bg-white text-gray-800" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-orange-200 uppercase tracking-widest mb-1">Message (Optional)</label>
              <textarea placeholder="e.g. Bedroom accent wall, living room texture..." rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-lg px-4 py-3 text-sm focus:outline-none bg-white text-gray-800 resize-none" />
            </div>
            <div className="md:col-span-2">
              <ConsentCheckbox checked={consent} onChange={setConsent} />
<button
                type="button"
                onClick={handleSubmit}
                className="block w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-lg text-center transition text-lg cursor-pointer"
              >
                🚀 Send Enquiry on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Buttons */}
      <a href="https://wa.me/919158800517?text=Hi%2C%20I%20need%20Designer%20Wall%20or%20Texture%20Painting%20quote" target="_blank" rel="noopener noreferrer" className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg"><MessageCircle className="h-7 w-7"/></a>
      <a href="tel:+919158800517" className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-white shadow-lg"><Phone className="h-7 w-7"/></a>
      <a href="tel:+917387272917" className="fixed bottom-[10.5rem] right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-red-500 text-white shadow-lg"><Phone className="h-7 w-7"/></a>
    </main>
  )
}
