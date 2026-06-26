import React from "react";
import { Locale, getDictionary, i18n } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { getServices } from "@/lib/queries";
import { staticServices } from "@/lib/staticData";
import Link from "next/link";
import { ArrowRight, Phone } from "@phosphor-icons/react/dist/ssr";

function ServiceIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactElement> = {
    Pipe: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M8 12h8M12 8v8" />
      </svg>
    ),
    Wrench: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    Flame: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
    Drop: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
      </svg>
    ),
  };
  return icons[name] || icons.Wrench;
}

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!i18n.locales.includes(lang as Locale)) notFound();

  const dict = await getDictionary(lang as Locale);

  let services = [];
  try {
    services = await getServices(lang);
  } catch {}
  if (!services?.length) {
    services = staticServices[lang as keyof typeof staticServices] || staticServices.de;
  }

  const extraServices = [
    {
      _id: "s5",
      title: lang === "de" ? "Badezimmerinstallation" : "Bathroom Installation",
      description: lang === "de"
        ? "Komplette Installation von Duschen, Badewannen, WCs und Waschbecken. Inkl. Wasseranschlüsse, Fliesen und Abdichtung."
        : "Complete installation of showers, bathtubs, toilets and washbasins. Including water connections, tiles and sealing.",
      icon: "Wrench",
      order: 5,
    },
    {
      _id: "s6",
      title: lang === "de" ? "Leckage-Ortung" : "Leak Detection",
      description: lang === "de"
        ? "Mit modernster Kameratechnik und Druckprüfung orten wir Lecks präzise — ohne unnötige Aufbrucharbeiten."
        : "With modern camera technology and pressure testing, we locate leaks precisely — without unnecessary excavation work.",
      icon: "Drop",
      order: 6,
    },
  ];

  const allServices = [...services, ...extraServices];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="pt-32 pb-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-5"
            style={{ background: "#f3e8ff", color: "#8000ff" }}>
            {dict.servicesPage.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-gray-900 leading-tight mb-4">
            {dict.servicesPage.title}
          </h1>
          <p className="text-gray-500 text-base max-w-xl">{dict.servicesPage.subtitle}</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allServices.map((service, i) => (
            <div
              key={service._id}
              className="group rounded-3xl p-8 bg-white border border-gray-100 hover:border-purple-200 transition-all duration-300 relative overflow-hidden"
              style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)" }}
              />
              <div className="relative z-10">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: "#f3e8ff", color: "#8000ff" }}
                >
                  <ServiceIcon name={service.icon} />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3 tracking-tight">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>
                <Link
                  href={`/${lang}/contact`}
                  className="inline-flex items-center gap-2 text-sm font-semibold transition-colors"
                  style={{ color: "#8000ff" }}
                >
                  {dict.servicesPage.cta}
                  <ArrowRight size={14} weight="bold" />
                </Link>
              </div>
              <div className="absolute bottom-4 right-6 text-6xl font-black opacity-[0.04] text-gray-900 leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div
          className="mt-16 rounded-3xl p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: "#8000ff" }}
        >
          <div>
            <h3 className="text-2xl font-black text-white mb-2">
              {lang === "de" ? "Sofort-Hilfe benötigt?" : "Need Immediate Help?"}
            </h3>
            <p className="text-purple-200 text-sm">
              {lang === "de"
                ? "Unser Notdienst ist 24/7 für Sie da — auch an Feiertagen."
                : "Our emergency service is available 24/7 — including holidays."}
            </p>
          </div>
          <a
            href="tel:+491726011715"
            className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white font-bold text-base shrink-0 transition-all hover:bg-purple-50 active:scale-95"
            style={{ color: "#8000ff" }}
          >
            <Phone size={20} weight="fill" />
            +49 172 6011715
          </a>
        </div>
      </div>
    </div>
  );
}
