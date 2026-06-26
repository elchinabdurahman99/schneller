import { Locale, getDictionary, i18n } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!i18n.locales.includes(lang as Locale)) notFound();

  const dict = await getDictionary(lang as Locale);
  const a = dict.about;

  return (
    <div className="min-h-screen bg-white">
      {/* Header — light, clean */}
      <div className="pt-32 pb-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-5"
            style={{ background: "#f3e8ff", color: "#8000ff" }}>
            {a.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tighter text-gray-900 leading-tight mb-5">
            {a.title}
          </h1>
          <p className="text-gray-500 text-base leading-relaxed max-w-xl">{a.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Story */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-8 border border-gray-100"
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-4">
                {lang === "de" ? "Unsere Geschichte" : "Our Story"}
              </h2>
              <p className="text-gray-600 leading-relaxed">{a.story}</p>
            </div>

            <div className="bg-white rounded-2xl p-8 border border-gray-100"
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-4">{a.mission}</h2>
              <p className="text-gray-600 leading-relaxed">{a.missionText}</p>
            </div>

            {/* Image grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src="https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=400&fit=crop" alt="Klempnerarbeit" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square">
                <img src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=400&fit=crop" alt="Heizungsinstallation" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Values */}
            <div className="bg-white rounded-2xl p-7 border border-gray-100"
              style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
              <h3 className="text-lg font-black text-gray-900 tracking-tight mb-5">{a.values}</h3>
              <ul className="space-y-3">
                {a.valuesItems.map((val: string) => (
                  <li key={val} className="flex items-center gap-3">
                    <CheckCircle size={20} weight="fill" color="#8000ff" />
                    <span className="text-gray-700 text-sm font-medium">{val}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Card */}
            <div className="rounded-2xl p-7 text-white" style={{ background: "#8000ff" }}>
              <h3 className="text-lg font-black mb-3">
                {lang === "de" ? "Kontakt aufnehmen" : "Get in Touch"}
              </h3>
              <p className="text-purple-200 text-sm mb-5 leading-relaxed">
                {lang === "de"
                  ? "Haben Sie Fragen? Wir sind rund um die Uhr erreichbar."
                  : "Have questions? We are available around the clock."}
              </p>
              <a
                href="tel:+491726011715"
                className="block text-center bg-white py-3 rounded-xl font-bold text-sm transition-all hover:bg-purple-50 mb-3"
                style={{ color: "#8000ff" }}
              >
                +49 172 6011715
              </a>
              <Link
                href={`/${lang}/contact`}
                className="flex items-center justify-center gap-2 text-center py-3 rounded-xl font-semibold text-sm text-white border border-white/30 hover:bg-white/10 transition-all"
              >
                {lang === "de" ? "Kontaktformular" : "Contact Form"}
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "24/7", label: lang === "de" ? "Notdienst" : "Emergency" },
                { value: "500+", label: lang === "de" ? "Kunden" : "Clients" },
                { value: "15+", label: lang === "de" ? "Jahre" : "Years" },
                { value: "100%", label: lang === "de" ? "Qualität" : "Quality" },
              ].map((s) => (
                <div key={s.value} className="bg-white rounded-2xl p-4 text-center border border-gray-100" style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.04)" }}>
                  <p className="font-black text-2xl text-gray-900">{s.value}</p>
                  <p className="text-gray-400 text-xs">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
