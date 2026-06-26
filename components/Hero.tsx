"use client";

import { useState, useEffect, useCallback } from "react";
import { Phone, ArrowRight, CaretLeft, CaretRight } from "@phosphor-icons/react";
import Link from "next/link";

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&h=700&fit=crop",
  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900&h=700&fit=crop",
  "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900&h=700&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&h=700&fit=crop",
];

interface HeroProps {
  lang: string;
  dict: any;
}

export default function Hero({ lang, dict }: HeroProps) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = useCallback(
    (dir: number) => {
      if (animating) return;
      setAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + dir + HERO_IMAGES.length) % HERO_IMAGES.length);
        setAnimating(false);
      }, 300);
    },
    [animating]
  );

  useEffect(() => {
    const id = setInterval(() => go(1), 5000);
    return () => clearInterval(id);
  }, [go]);

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden" style={{ background: "#f8f8f8" }}>
      {/* Background decoration */}
      <div
        className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        style={{ background: "linear-gradient(135deg, #f3e8ff 0%, #f8f0ff 100%)", opacity: 0.4 }}
      />
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(128,0,255,0.12) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-7">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full font-semibold text-xs tracking-widest text-white"
              style={{ background: "#8000ff" }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#8000ff" }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#8000ff" }} />
              </span>
              {dict.hero.badge}
            </div>

            {/* Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tighter text-gray-900 leading-none">
                {dict.hero.title}
              </h1>
              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tighter leading-none"
                style={{ color: "#8000ff" }}>
                {dict.hero.titleHighlight}
              </h1>
              <div className="h-1.5 w-24 rounded-full mt-3" style={{ background: "#8000ff" }} />
            </div>

            {/* Subtitle */}
            <p className="text-gray-500 text-base sm:text-lg leading-relaxed max-w-lg">
              {dict.hero.subtitle}
            </p>

            {/* Service Tags */}
            <div className="flex flex-wrap gap-2">
              {dict.hero.tags.map((tag: string) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full border text-sm font-medium text-gray-700 bg-white hover:border-purple-400 hover:text-purple-700 transition-colors cursor-default"
                  style={{ borderColor: "#e5e7eb" }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+491726011715"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-semibold text-white text-base transition-all duration-200 hover:opacity-90 active:scale-95 shadow-lg"
                style={{ background: "#8000ff", boxShadow: "0 8px 30px rgba(128,0,255,0.25)" }}
              >
                <Phone size={20} weight="fill" />
                {dict.hero.ctaCall}
              </a>
              <Link
                href={`/${lang}/contact`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-semibold text-gray-900 text-base border-2 transition-all duration-200 hover:border-purple-500 hover:text-purple-700 bg-white"
                style={{ borderColor: "#d1d5db" }}
              >
                {dict.hero.ctaQuote}
                <ArrowRight size={20} weight="bold" />
              </Link>
            </div>

            {/* Trust signals */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex -space-x-2">
                {[
                  { initials: "AS", bg: "#8000ff" },
                  { initials: "EH", bg: "#6600cc" },
                  { initials: "HB", bg: "#4400aa" },
                ].map((av, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ background: av.bg }}
                  >
                    {av.initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-gray-500 font-medium">500+ zufriedene Kunden</p>
              </div>
            </div>
          </div>

          {/* Right: Image Carousel */}
          <div className="relative">
            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]"
              style={{ boxShadow: "0 25px 60px rgba(128,0,255,0.15)" }}
            >
              {/* Images */}
              {HERO_IMAGES.map((src, i) => (
                <div
                  key={i}
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{ opacity: i === current && !animating ? 1 : 0 }}
                >
                  <img
                    src={src}
                    alt="SchnellerKlempner service"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

              {/* Nav Arrows */}
              <button
                onClick={() => go(-1)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-gray-800 hover:bg-white transition-all shadow-lg active:scale-95"
                aria-label="Previous"
              >
                <CaretLeft size={20} weight="bold" />
              </button>
              <button
                onClick={() => go(1)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-gray-800 hover:bg-white transition-all shadow-lg active:scale-95"
                aria-label="Next"
              >
                <CaretRight size={20} weight="bold" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {HERO_IMAGES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === current ? 24 : 8,
                      height: 8,
                      background: i === current ? "#8000ff" : "rgba(255,255,255,0.7)",
                    }}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>

              {/* Badge overlay */}
              <div className="absolute top-4 right-4 px-3 py-2 rounded-xl bg-white/95 backdrop-blur shadow-lg">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold text-gray-800">24/7 Notdienst</span>
                </div>
              </div>
            </div>

            {/* Floating stat card */}
            <div
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 hidden sm:block"
              style={{ boxShadow: "0 10px 40px rgba(0,0,0,0.1)" }}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "#f3e8ff" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8000ff" strokeWidth="2.5">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <p className="font-black text-gray-900 text-lg leading-none">15 Jahre</p>
                  <p className="text-gray-500 text-xs font-medium">Erfahrung</p>
                </div>
              </div>
            </div>

            {/* Decoration dot */}
            <div
              className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-20 pointer-events-none"
              style={{ background: "#8000ff" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
