import { Locale, getDictionary, i18n } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { Phone, Envelope, MapPin, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import ContactForm from "@/components/ContactForm";
import ReviewForm from "@/components/ReviewForm";

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function ContactPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!i18n.locales.includes(lang as Locale)) notFound();

  const dict = await getDictionary(lang as Locale);
  const c = dict.contact;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="pt-32 pb-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-5"
            style={{ background: "#f3e8ff", color: "#8000ff" }}>
            {c.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-gray-900 leading-tight mb-4">
            {c.title}
          </h1>
          <p className="text-gray-500 text-base">{c.subtitle}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Contact Info */}
          <div className="space-y-5">
            {[
              { icon: <Phone size={22} weight="fill" color="#8000ff" />, label: c.phone, value: "+49 172 6011715", href: "tel:+491726011715" },
              { icon: <WhatsappLogo size={22} weight="fill" color="#8000ff" />, label: c.whatsapp, value: "+49 172 6011715", href: "https://wa.me/491726011715" },
              { icon: <Envelope size={22} weight="fill" color="#8000ff" />, label: c.email, value: "info@schnellerklempner.de", href: "mailto:info@schnellerklempner.de" },
              { icon: <MapPin size={22} weight="fill" color="#8000ff" />, label: c.address, value: "Robert-Bosch-Str. 14, 21629 Neu Wulmstorf", href: null },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 flex items-start gap-4"
                style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.04)" }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#f3e8ff" }}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-0.5">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-gray-900 font-semibold text-sm hover:text-purple-700 transition-colors">{item.value}</a>
                  ) : (
                    <p className="text-gray-900 font-semibold text-sm">{item.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="rounded-2xl p-6 text-white" style={{ background: "#8000ff" }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-bold tracking-widest text-purple-200 uppercase">
                  {lang === "de" ? "Notdienst Aktiv" : "Emergency Active"}
                </span>
              </div>
              <p className="font-black text-xl mb-1">24/7</p>
              <p className="text-purple-200 text-sm mb-4">
                {lang === "de" ? "Für Notfälle rufen Sie sofort an." : "For emergencies, call immediately."}
              </p>
              <a href="tel:+491726011715" className="block text-center bg-white py-3 rounded-xl font-bold text-sm" style={{ color: "#8000ff" }}>
                +49 172 6011715
              </a>
            </div>
          </div>

          {/* Right: Forms */}
          <div className="lg:col-span-2 space-y-8">
            <ContactForm dict={c} lang={lang} />
            <ReviewForm dict={c} lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
}
