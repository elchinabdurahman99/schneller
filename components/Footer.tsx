import Link from "next/link";
import { Phone, Envelope, MapPin, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

interface FooterProps {
  lang: string;
  dict: any;
}

export default function Footer({ lang, dict }: FooterProps) {
  const links = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/services`, label: dict.nav.services },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/pricelist`, label: dict.nav.pricelist },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  return (
    <footer className="text-gray-300" style={{ background: "#1a0040" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#8000ff" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="font-bold text-xl text-white">Schneller</span>
                <span className="font-bold text-xl" style={{ color: "#9f33ff" }}>Klempner</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {dict.footer.description}
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="tel:+491726011715"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 hover:bg-purple-600 text-gray-400 hover:text-white transition-all duration-200"
                aria-label="Phone"
              >
                <Phone size={18} weight="fill" />
              </a>
              <a
                href="mailto:info@schnellerklempner.de"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 hover:bg-purple-600 text-gray-400 hover:text-white transition-all duration-200"
                aria-label="Email"
              >
                <Envelope size={18} weight="fill" />
              </a>
              <a
                href="https://wa.me/491726011715"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 hover:bg-green-600 text-gray-400 hover:text-white transition-all duration-200"
                aria-label="WhatsApp"
              >
                <WhatsappLogo size={18} weight="fill" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              {dict.footer.quickLinks}
            </h3>
            <ul className="space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-purple-500 group-hover:w-2 transition-all duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">
              {dict.footer.contact}
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+491726011715"
                  className="flex items-start gap-3 text-gray-400 hover:text-white text-sm transition-colors group"
                >
                  <Phone size={16} weight="fill" className="mt-0.5 shrink-0 text-purple-400" />
                  +49 172 6011715
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@schnellerklempner.de"
                  className="flex items-start gap-3 text-gray-400 hover:text-white text-sm transition-colors group"
                >
                  <Envelope size={16} weight="fill" className="mt-0.5 shrink-0 text-purple-400" />
                  info@schnellerklempner.de
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={16} weight="fill" className="mt-0.5 shrink-0 text-purple-400" />
                <span>Robert-Bosch-Straße 14,<br />21629 Neu Wulmstorf</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <a
            href="https://navalab.ee"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
          >
            Made with ❤️ by Navalab © 2026. All rights reserved.
          </a>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-gray-500 text-xs">24/7 Notdienst aktiv</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
