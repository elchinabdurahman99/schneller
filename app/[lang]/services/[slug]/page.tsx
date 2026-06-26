import React from "react";
import { Locale, getDictionary, i18n } from "@/lib/i18n";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  Envelope,
  CheckCircle,
  Clock,
  CurrencyEur,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";

interface ServiceDetail {
  title: { de: string; en: string };
  description: { de: string; en: string };
  longDesc: { de: string; en: string };
  longDesc2: { de: string; en: string };
  icon: React.ReactElement;
  images: string[];
  steps: { de: string[]; en: string[] };
  includes: { de: string[]; en: string[] };
  faq: { q: { de: string; en: string }; a: { de: string; en: string } }[];
  price: string;
  duration: { de: string; en: string };
}

const serviceData: Record<string, ServiceDetail> = {
  rohrverstopfung: {
    title: { de: "Rohrverstopfung beheben", en: "Drain Blockage Removal" },
    description: {
      de: "Professionelle Entstopfung aller Rohrleitungen in Hamburg und Umgebung. 3 Jahre Garantie, Qualitätsarbeit.",
      en: "Professional unblocking of all pipelines in Hamburg and surroundings. 3-year guarantee, quality workmanship.",
    },
    longDesc: {
      de: "Verstopfte Rohre sind ein häufiges Problem in Haushalten und Gewerbeobjekten. Mit modernster Technik — Rothenberger R-600 und Kamerainspektion bis 20 m — orten und beseitigen wir Verstopfungen schnell und sauber. Kein unnötiger Aufbruch, keine Folgeschäden.",
      en: "Blocked pipes are a common problem in homes and commercial properties. With state-of-the-art technology — Rothenberger R-600 and camera inspection up to 20m — we locate and remove blockages quickly and cleanly. No unnecessary excavation, no consequential damage.",
    },
    longDesc2: {
      de: "In Hamburg, wo Witterung und alte Leitungen täglich zu Verstopfungen führen, ist schnelles Handeln entscheidend. Wir sind rund um die Uhr erreichbar und rücken meist innerhalb einer Stunde aus. Unser Ansatz: Erst genau hinschauen, dann gezielt handeln — das spart Zeit und Geld.",
      en: "In Hamburg, where weather and old pipes cause blockages daily, quick action is crucial. We are available around the clock and usually arrive within an hour. Our approach: first look closely, then act precisely — this saves time and money.",
    },
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M8 12h8M12 8v8" />
      </svg>
    ),
    images: [
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&h=600&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=600&fit=crop",
    ],
    steps: {
      de: ["Telefonische Erstberatung & Terminvereinbarung", "Anfahrt des Technikers — oft innerhalb 1 Stunde", "Kamerainspektion zur genauen Lokalisierung", "Entstopfung mit Spirale oder Hochdruck", "Funktionskontrolle & Protokoll"],
      en: ["Initial phone consultation & appointment", "Technician arrives — often within 1 hour", "Camera inspection for precise location", "Unblocking with spiral or high pressure", "Function check & report"],
    },
    includes: {
      de: ["Kamerainspektion (bis 20 m)", "Spiralreinigung Rothenberger R-600", "Hochdruckreinigung bei Bedarf", "Abschlussprüfung", "Protokoll & Rechnung"],
      en: ["Camera inspection (up to 20m)", "Spiral cleaning Rothenberger R-600", "High-pressure cleaning if needed", "Final test", "Report & invoice"],
    },
    faq: [
      { q: { de: "Wie schnell können Sie kommen?", en: "How quickly can you come?" }, a: { de: "Im Notfall oft innerhalb von 45–60 Minuten, auch nachts und am Wochenende.", en: "In emergencies often within 45–60 minutes, including nights and weekends." } },
      { q: { de: "Was kostet die Entstopfung?", en: "What does unblocking cost?" }, a: { de: "Ab 50 €/Stunde, Mindestpreis 1 Stunde. Ab der 2. Stunde 25 % Rabatt.", en: "From €50/hour, minimum 1 hour. 25% discount from the 2nd hour." } },
      { q: { de: "Kommen Sie auch nachts?", en: "Do you come at night too?" }, a: { de: "Ja, unser Notdienst ist 24 Stunden, 7 Tage die Woche verfügbar.", en: "Yes, our emergency service is available 24 hours, 7 days a week." } },
    ],
    price: "ab 50 €/Stunde",
    duration: { de: "30 Min. – 2 Std.", en: "30 min – 2 hrs" },
  },
  sanitaerinstallation: {
    title: { de: "Sanitärinstallation", en: "Plumbing Installation" },
    description: {
      de: "Installation aller Sanitäranlagen fachmännisch & termingerecht. Von der Wasserhahnmontage bis zur Komplettinstallation.",
      en: "Professional installation of all sanitary facilities on time. From faucet fitting to complete installation.",
    },
    longDesc: {
      de: "Von der einfachen Wasserhahnmontage bis zur kompletten Badezimmerneuinstallation — unser Team übernimmt alle sanitären Installationsarbeiten. Wir installieren Duschen, Badewannen, WCs, Waschmaschinenanschlüsse und mehr.",
      en: "From a simple faucet fitting to a complete bathroom renovation — our team handles all sanitary installation work. We install showers, bathtubs, toilets, washing machine connections and more.",
    },
    longDesc2: {
      de: "Qualität fängt bei der Planung an. Wir beraten Sie vor Ort, erstellen ein detailliertes Angebot und halten Termine ein. Unsere Monteure sind zertifiziert und bringen langjährige Erfahrung mit namhaften Sanitärmarken mit.",
      en: "Quality starts with planning. We advise you on site, prepare a detailed quote and keep appointments. Our fitters are certified and bring years of experience with well-known sanitary brands.",
    },
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    images: [
      "https://images.unsplash.com/photo-1620626011761-996317702519?w=900&h=600&fit=crop",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900&h=600&fit=crop",
    ],
    steps: {
      de: ["Besichtigung & Beratung vor Ort", "Materialplanung & Angebot", "Demontage alter Anlagen (bei Bedarf)", "Fachgerechte Installation", "Dichtigkeitsprüfung & Übergabe"],
      en: ["On-site inspection & consultation", "Material planning & quote", "Removal of old fixtures (if needed)", "Professional installation", "Leak test & handover"],
    },
    includes: {
      de: ["Anschluss aller Sanitärobjekte", "Dicht- & Druckprüfung", "Abdichtungsarbeiten", "Aufräumen & Reinigung", "Abnahmeprotokoll"],
      en: ["Connection of all sanitary objects", "Seal & pressure testing", "Sealing work", "Cleanup", "Acceptance report"],
    },
    faq: [
      { q: { de: "Liefern Sie auch das Material?", en: "Do you also supply the materials?" }, a: { de: "Auf Wunsch ja. Alternativ installieren wir Ihre eigenen Produkte.", en: "Yes on request. Alternatively, we install your own products." } },
      { q: { de: "Wie lange dauert eine Badinstallation?", en: "How long does a bathroom installation take?" }, a: { de: "Je nach Umfang 1–3 Tage.", en: "Depending on scope, 1–3 days." } },
      { q: { de: "Gibt es eine Garantie?", en: "Is there a guarantee?" }, a: { de: "Ja, auf alle Installationsarbeiten geben wir 2 Jahre Garantie.", en: "Yes, we give 2 years guarantee on all installation work." } },
    ],
    price: "ab 50 €/Stunde",
    duration: { de: "1–3 Tage", en: "1–3 days" },
  },
  "heizung-kessel": {
    title: { de: "Heizung & Kesselinstallation", en: "Heating & Boiler Installation" },
    description: {
      de: "Einbau, Wartung und Reparatur aller Heizungsanlagen. 24/7 Notdienst verfügbar.",
      en: "Installation, maintenance and repair of all heating systems. 24/7 emergency service available.",
    },
    longDesc: {
      de: "Ob Gasheizung, Ölkessel oder moderne Wärmepumpe — wir installieren, warten und reparieren alle Heizsysteme. Unser Notdienst ist rund um die Uhr verfügbar, damit Sie im Winter nie frieren müssen.",
      en: "Whether gas heating, oil boiler or modern heat pump — we install, maintain and repair all heating systems. Our emergency service is available around the clock so you never have to freeze in winter.",
    },
    longDesc2: {
      de: "Moderne Heizsysteme erfordern präzise Kenntnisse und Erfahrung. Wir arbeiten mit allen führenden Marken und bieten maßgeschneiderte Lösungen für Wohnungen, Häuser und Gewerbeobjekte. Regelmäßige Wartung verlängert die Lebensdauer Ihrer Anlage deutlich.",
      en: "Modern heating systems require precise knowledge and experience. We work with all leading brands and offer tailor-made solutions for apartments, houses and commercial buildings. Regular maintenance significantly extends the life of your system.",
    },
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=600&fit=crop",
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=900&h=600&fit=crop",
    ],
    steps: {
      de: ["Heizungsinspektion & Fehlerdiagnose", "Angebot & Terminplanung", "Aus- & Einbau der Heizungsanlage", "Einstellung & Druckprüfung", "Einweisung & Wartungsplan"],
      en: ["Heating inspection & fault diagnosis", "Quote & scheduling", "Removal & installation of heating system", "Setup & pressure test", "Briefing & maintenance plan"],
    },
    includes: {
      de: ["Montage Kessel/Heizung", "Alle Anschlüsse & Leitungen", "Erstinbetriebnahme", "Sicherheitscheck", "Wartungsprotokoll"],
      en: ["Boiler/heating installation", "All connections & pipes", "Initial commissioning", "Safety check", "Maintenance log"],
    },
    faq: [
      { q: { de: "Meine Heizung ist ausgefallen — kommen Sie sofort?", en: "My heating has broken down — can you come immediately?" }, a: { de: "Ja, unser Notdienst ist 24/7 verfügbar. Rufen Sie uns jetzt an.", en: "Yes, our emergency service is available 24/7. Call us now." } },
      { q: { de: "Welche Marken installieren Sie?", en: "Which brands do you install?" }, a: { de: "Alle gängigen Marken: Vaillant, Viessmann, Buderus, Wolf und viele mehr.", en: "All common brands: Vaillant, Viessmann, Buderus, Wolf and many more." } },
      { q: { de: "Wie oft sollte die Heizung gewartet werden?", en: "How often should heating be serviced?" }, a: { de: "Mindestens einmal jährlich, idealerweise vor der Heizsaison.", en: "At least once a year, ideally before the heating season." } },
    ],
    price: "ab 50 €/Stunde",
    duration: { de: "Notfall: 1–2 Std. | Neubau: 1–2 Tage", en: "Emergency: 1–2 hrs | New: 1–2 days" },
  },
  hochdruckreinigung: {
    title: { de: "Hochdruckreinigung", en: "High-Pressure Cleaning" },
    description: {
      de: "Druckspülung & Kamerainspektion bis 20 m. Für Abwasserleitungen, Fettabscheider und mehr.",
      en: "Pressure flushing & camera inspection up to 20m. For wastewater pipes, grease traps and more.",
    },
    longDesc: {
      de: "Mit modernster Hochdrucktechnik reinigen wir Abwasserleitungen, Fettabscheider und Sandabscheider effizient und gründlich. Die Kamerainspektion (Rothenberger i2000, bis 20 m) ermöglicht eine präzise Diagnose ohne Aufbrucharbeiten.",
      en: "Using state-of-the-art high-pressure technology, we clean wastewater pipes, grease traps and sand traps efficiently and thoroughly. Camera inspection (Rothenberger i2000, up to 20m) enables precise diagnosis without excavation work.",
    },
    longDesc2: {
      de: "Besonders für Restaurants, Hotels und Gewerbebetriebe ist regelmäßige Hochdruckreinigung unerlässlich. Wir erstellen individuelle Wartungspläne und kommen zuverlässig zum vereinbarten Termin — diskret, professionell und ohne lange Ausfallzeiten.",
      en: "Regular high-pressure cleaning is essential especially for restaurants, hotels and commercial businesses. We create individual maintenance plans and arrive reliably at the agreed time — discreet, professional and with minimal downtime.",
    },
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
      </svg>
    ),
    images: [
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&h=600&fit=crop",
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=900&h=600&fit=crop",
    ],
    steps: {
      de: ["Kamerainspektion zur Lagebestimmung", "Auswahl des Hochdruckverfahrens", "Druckspülung der Leitung", "Abscheider-Reinigung (Fett/Sand)", "Nachkontrolle mit Kamera"],
      en: ["Camera inspection to locate blockage", "Selection of high-pressure method", "Pressure flushing of pipe", "Separator cleaning (grease/sand)", "Post-check with camera"],
    },
    includes: {
      de: ["Kamerainspektion (Rothenberger i2000)", "Hochdruckreinigung", "Fettabscheider-Entleerung", "Entsorgung (zzgl. 95 €/m³)", "Reinigungsprotokoll"],
      en: ["Camera inspection (Rothenberger i2000)", "High-pressure cleaning", "Grease trap emptying", "Disposal (+ €95/m³)", "Cleaning report"],
    },
    faq: [
      { q: { de: "Wie oft sollte ein Fettabscheider gereinigt werden?", en: "How often should a grease trap be cleaned?" }, a: { de: "Mindestens 1× jährlich, in der Gastronomie häufiger.", en: "At least once a year, more frequently in catering." } },
      { q: { de: "Was kostet die Kamerainspektion?", en: "What does camera inspection cost?" }, a: { de: "50 €/Stunde (inklusive im Reinigungsauftrag).", en: "€50/hour (included in cleaning order)." } },
      { q: { de: "Arbeiten Sie auch im Gewerbe?", en: "Do you work in commercial settings too?" }, a: { de: "Ja, wir betreuen Restaurants, Hotels, Krankenhäuser und Industriebetriebe.", en: "Yes, we serve restaurants, hotels, hospitals and industrial businesses." } },
    ],
    price: "ab 105 €/Stunde",
    duration: { de: "1–3 Stunden", en: "1–3 hours" },
  },
};

const slugMap: Record<string, string> = {
  rohrverstopfung: "rohrverstopfung",
  "drain-blockage": "rohrverstopfung",
  sanitaerinstallation: "sanitaerinstallation",
  "plumbing-installation": "sanitaerinstallation",
  "heizung-kessel": "heizung-kessel",
  "heating-boiler": "heizung-kessel",
  hochdruckreinigung: "hochdruckreinigung",
  "high-pressure-cleaning": "hochdruckreinigung",
};

export async function generateStaticParams() {
  const slugs = Object.keys(slugMap);
  return i18n.locales.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!i18n.locales.includes(lang as Locale)) notFound();

  const key = slugMap[slug];
  const service = key ? serviceData[key] : null;
  if (!service) notFound();

  const dict = await getDictionary(lang as Locale);
  const l = lang as "de" | "en";

  const otherServices = Object.entries(serviceData)
    .filter(([k]) => k !== key)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-white">

      {/* TOP HEADER — light, no dark bg */}
      <div className="pt-28 pb-10 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Back link */}
          <Link
            href={`/${lang}/services`}
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors mb-8"
          >
            <ArrowLeft size={16} weight="bold" />
            {l === "de" ? "Zurück" : "Back"}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            {/* Left: Title + Description */}
            <div className="lg:col-span-2">
              {/* Icon + category label */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "#f3e8ff", color: "#8000ff" }}
                >
                  {service.icon}
                </div>
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "#8000ff" }}>
                  SchnellerKlempner
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl xl:text-5xl font-black tracking-tighter text-gray-900 leading-tight mb-4">
                {service.title[l]}
              </h1>
              <p className="text-gray-500 text-base leading-relaxed max-w-xl">
                {service.description[l]}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50">
                  <CurrencyEur size={14} color="#8000ff" weight="fill" />
                  <span className="text-gray-700 text-xs font-semibold">{service.price}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50">
                  <Clock size={14} color="#8000ff" weight="fill" />
                  <span className="text-gray-700 text-xs font-semibold">{service.duration[l]}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 bg-gray-50">
                  <ShieldCheck size={14} color="#8000ff" weight="fill" />
                  <span className="text-gray-700 text-xs font-semibold">24/7 {l === "de" ? "Notdienst" : "Emergency"}</span>
                </div>
              </div>
            </div>

            {/* Right: CTA card */}
            <div className="rounded-2xl border border-gray-200 p-6 bg-white" style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
              <p className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-4">
                {l === "de" ? "Brauchen Sie Hilfe?" : "Need Help Today?"}
              </p>
              <a
                href="tel:+491726011715"
                className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl font-bold text-sm text-white mb-3 transition-all hover:opacity-90 active:scale-95"
                style={{ background: "#8000ff" }}
              >
                <Phone size={16} weight="fill" />
                {l === "de" ? "Anrufen" : "Call Us"}
              </a>
              <a
                href="mailto:info@schnellerklempner.de"
                className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-xl font-semibold text-sm text-gray-700 border border-gray-200 hover:border-purple-300 hover:text-purple-700 transition-all"
              >
                <Envelope size={16} weight="fill" />
                {l === "de" ? "Schreiben Sie uns" : "Write to Us"}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* TWO IMAGES — full width */}
      <div className="grid grid-cols-2 gap-1" style={{ maxHeight: 420 }}>
        {service.images.map((src, i) => (
          <div key={i} className="overflow-hidden" style={{ height: 420 }}>
            <img
              src={src}
              alt={service.title[l]}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left: Content blocks */}
          <div className="lg:col-span-2 space-y-6">

            {/* Description card */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              <p className="text-gray-600 leading-relaxed mb-6">{service.longDesc[l]}</p>

              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-4">
                {l === "de" ? "Professionelle Durchführung & Qualitätssicherung" : "Professional Execution & Quality Assurance"}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">{service.longDesc2[l]}</p>

              <h3 className="text-base font-bold text-gray-900 mb-4">
                {l === "de" ? "Unser Leistungsumfang im Überblick:" : "Our service scope at a glance:"}
              </h3>
              <ul className="space-y-2.5">
                {service.includes[l].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle size={18} weight="fill" color="#8000ff" className="shrink-0" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How it works */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-6">
                {l === "de" ? "So läuft es ab" : "How It Works"}
              </h2>
              <div className="space-y-4">
                {service.steps[l].map((step, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 mt-0.5"
                      style={{ background: "#8000ff" }}
                    >
                      {i + 1}
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed pt-1">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-6">
                {l === "de" ? "Häufig gestellte Fragen" : "Frequently Asked Questions"}
              </h2>
              <div className="space-y-5">
                {service.faq.map((item, i) => (
                  <div key={i} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
                    <h3 className="font-bold text-gray-900 text-sm mb-2">{item.q[l]}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.a[l]}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              <h2 className="text-xl font-black text-gray-900 tracking-tight mb-2">
                {l === "de" ? "Kostenlose Anfrage für diesen Service" : "Request a free quote for this service"}
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                {l === "de"
                  ? "Rufen Sie an, schreiben Sie oder senden Sie eine Anfrage — wir antworten sofort in Hamburg und Umgebung."
                  : "Call, write or send a request — we respond immediately in Hamburg and surroundings."}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+491726011715"
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm text-white transition-all hover:opacity-90 active:scale-95"
                  style={{ background: "#8000ff" }}
                >
                  <Phone size={16} weight="fill" />
                  +49 172 6011715
                </a>
                <a
                  href="mailto:info@schnellerklempner.de"
                  className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-gray-700 border border-gray-200 hover:border-purple-300 hover:text-purple-700 transition-all"
                >
                  <Envelope size={16} weight="fill" />
                  info@schnellerklempner.de
                </a>
                <Link
                  href={`/${lang}/contact`}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm border border-gray-200 text-gray-600 hover:border-purple-300 hover:text-purple-700 transition-all"
                >
                  {l === "de" ? "Anfrage senden" : "Send Request"}
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Right sidebar */}
          <div className="space-y-5">
            {/* Trust */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              {[
                { icon: <Clock size={18} weight="fill" color="#8000ff" />, text: l === "de" ? "24/7 Notdienst" : "24/7 Emergency" },
                { icon: <ShieldCheck size={18} weight="fill" color="#8000ff" />, text: l === "de" ? "2 Jahre Garantie" : "2 Year Guarantee" },
                { icon: <CurrencyEur size={18} weight="fill" color="#8000ff" />, text: l === "de" ? "Faire Festpreise" : "Fair Fixed Prices" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-0">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "#f3e8ff" }}>
                    {item.icon}
                  </div>
                  <span className="text-sm font-semibold text-gray-800">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Other services */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              <h3 className="font-black text-gray-900 text-sm uppercase tracking-wide mb-4">
                {l === "de" ? "Weitere Leistungen" : "Other Services"}
              </h3>
              <div className="space-y-1">
                {otherServices.map(([k, s]) => (
                  <Link
                    key={k}
                    href={`/${lang}/services/${k}`}
                    className="flex items-center justify-between px-3 py-3 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <span className="text-sm text-gray-700 font-medium group-hover:text-purple-700">{s.title[l]}</span>
                    <ArrowRight size={14} color="#8000ff" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
