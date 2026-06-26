import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

interface Service {
  _id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

interface ServicesSectionProps {
  lang: string;
  dict: any;
  services: Service[];
}

function ServiceIcon({ name }: { name: string }) {
  const icons: Record<string, React.ReactElement> = {
    Pipe: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M8 12h8M12 8v8" />
      </svg>
    ),
    Wrench: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    Flame: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
      </svg>
    ),
    Drop: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
      </svg>
    ),
  };
  return icons[name] || icons.Wrench;
}

export default function ServicesSection({ lang, dict, services }: ServicesSectionProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-4"
              style={{ background: "#f3e8ff", color: "#8000ff" }}>
              {dict.services.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl xl:text-5xl font-black tracking-tighter text-gray-900 leading-tight">
              {dict.services.title}
            </h2>
          </div>
          <p className="text-gray-500 text-base leading-relaxed max-w-md lg:text-right">
            {dict.services.subtitle}
          </p>
        </div>

        {/* Services Grid — 2 col asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const slugMap: Record<string, string> = { Pipe: "rohrverstopfung", Wrench: "sanitaerinstallation", Flame: "heizung-kessel", Drop: "hochdruckreinigung" };
            const slug = slugMap[service.icon] || "rohrverstopfung";
            return (
            <Link
              key={service._id}
              href={`/${lang}/services/${slug}`}
              className="group relative rounded-3xl p-8 border border-gray-100 bg-white hover:border-purple-200 transition-all duration-300 overflow-hidden"
              style={{
                boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
              }}
            >
              {/* Hover bg */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)" }}
              />

              <div className="relative z-10 flex items-start gap-5">
                {/* Icon */}
                <div
                  className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                  style={{ background: "#f3e8ff", color: "#8000ff" }}
                >
                  <ServiceIcon name={service.icon} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h3 className="font-bold text-xl text-gray-900 tracking-tight group-hover:text-purple-900 transition-colors">
                      {service.title}
                    </h3>
                    <div
                      className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0"
                      style={{ background: "#8000ff" }}
                    >
                      <ArrowRight size={14} weight="bold" color="white" />
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Order number */}
              <div className="absolute bottom-4 right-6 text-6xl font-black opacity-[0.04] text-gray-900 leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </div>
            </Link>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href={`/${lang}/services`}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
            style={{ background: "#8000ff" }}
          >
            {lang === "de" ? "Alle Leistungen ansehen" : "View All Services"}
            <ArrowRight size={18} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
}
