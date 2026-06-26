"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { List, X, Phone, Globe } from "@phosphor-icons/react";

interface NavbarProps {
  lang: string;
  dict: any;
}

const LANG_OPTIONS = [
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

function LangSwitcher({ lang, otherLangPath, isMobile = false }: { lang: string; otherLangPath: string; isMobile?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const current = LANG_OPTIONS.find((l) => l.code === lang)!;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  if (isMobile) {
    return (
      <Link
        href={otherLangPath}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-700 uppercase tracking-wide hover:border-purple-300 transition-all"
      >
        <span className="text-sm">{LANG_OPTIONS.find((l) => l.code !== lang)?.flag}</span>
        <span>{LANG_OPTIONS.find((l) => l.code !== lang)?.code.toUpperCase()}</span>
      </Link>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-semibold transition-all duration-200 ${
          open
            ? "border-purple-400 bg-purple-50 text-purple-700"
            : "border-gray-200 bg-white text-gray-700 hover:border-purple-300 hover:text-purple-600"
        }`}
        aria-label="Switch language"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="uppercase tracking-wide text-xs">{current.code}</span>
        <Globe size={14} weight="bold" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-44 rounded-2xl border border-gray-100 bg-white py-1.5 shadow-xl z-50 overflow-hidden"
          style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.12)" }}
        >
          {LANG_OPTIONS.map((opt) => (
            <Link
              key={opt.code}
              href={otherLangPath.includes(`/${opt.code}`) ? otherLangPath : opt.code === lang ? "#" : otherLangPath}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm font-medium transition-colors ${
                opt.code === lang
                  ? "text-purple-700 bg-purple-50"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="text-lg leading-none">{opt.flag}</span>
              <span>{opt.label}</span>
              {opt.code === lang && (
                <svg className="ml-auto" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8000ff" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar({ lang, dict }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const otherLang = lang === "de" ? "en" : "de";
  const otherLangPath = pathname.replace(`/${lang}`, `/${otherLang}`);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const links = [
    { href: `/${lang}`, label: dict.nav.home },
    { href: `/${lang}/services`, label: dict.nav.services },
    { href: `/${lang}/about`, label: dict.nav.about },
    { href: `/${lang}/pricelist`, label: dict.nav.pricelist },
    { href: `/${lang}/contact`, label: dict.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === `/${lang}`) return pathname === `/${lang}` || pathname === `/${lang}/`;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(128,0,255,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href={`/${lang}`} className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#8000ff" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </div>
            <div className="leading-tight">
              <span className="font-bold text-lg text-gray-900 tracking-tight">Schneller</span>
              <span className="font-bold text-lg tracking-tight" style={{ color: "#8000ff" }}>Klempner</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? "text-white"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
                style={isActive(link.href) ? { background: "#8000ff" } : {}}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Lang + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <LangSwitcher lang={lang} otherLangPath={otherLangPath} />
            <a
              href="tel:+491726011715"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{ background: "#8000ff" }}
            >
              <Phone size={16} weight="fill" />
              {dict.nav.call}
            </a>
          </div>

          {/* Mobile right */}
          <div className="flex lg:hidden items-center gap-2">
            <LangSwitcher lang={lang} otherLangPath={otherLangPath} isMobile />
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"}`}
        style={{ background: "white" }}
      >
        <div className="px-4 pb-6 pt-2 space-y-1 border-t border-gray-100">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive(link.href) ? "text-white" : "text-gray-700 hover:bg-gray-50"
              }`}
              style={isActive(link.href) ? { background: "#8000ff" } : {}}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+491726011715"
            className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold text-white mt-3"
            style={{ background: "#8000ff" }}
          >
            <Phone size={16} weight="fill" />
            +49 172 6011715
          </a>
        </div>
      </div>
    </header>
  );
}
