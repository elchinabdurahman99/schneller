"use client";

import { useState } from "react";
import { CaretLeft, CaretRight, Star } from "@phosphor-icons/react";

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  rating: number;
  textDe: string;
  textEn: string;
  approved: boolean;
}

interface TestimonialsProps {
  lang: string;
  dict: any;
  testimonials: Testimonial[];
}

export default function Testimonials({ lang, dict, testimonials }: TestimonialsProps) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const getVisible = () => {
    const items = [];
    for (let i = 0; i < Math.min(3, testimonials.length); i++) {
      items.push(testimonials[(current + i) % testimonials.length]);
    }
    return items;
  };

  if (!testimonials.length) return null;

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-4"
              style={{ background: "#f3e8ff", color: "#8000ff" }}>
              {dict.testimonials.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tighter text-gray-900 leading-tight">
              {dict.testimonials.title}
            </h2>
            <p className="text-gray-500 text-sm mt-2">{dict.testimonials.subtitle}</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:border-purple-500 hover:text-purple-600 transition-all active:scale-95"
              aria-label="Previous"
            >
              <CaretLeft size={18} weight="bold" />
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:border-purple-500 hover:text-purple-600 transition-all active:scale-95"
              aria-label="Next"
            >
              <CaretRight size={18} weight="bold" />
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getVisible().map((t, i) => (
            <div
              key={`${t._id}-${i}`}
              className="rounded-3xl p-8 border border-gray-100 bg-white transition-all duration-300 flex flex-col"
              style={{
                boxShadow: i === 0 ? "0 4px 30px rgba(128,0,255,0.1)" : "0 2px 16px rgba(0,0,0,0.04)",
                borderColor: i === 0 ? "#e9d5ff" : "#f3f4f6",
              }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, si) => (
                  <Star key={si} size={16} weight="fill" color="#f59e0b" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-sm leading-relaxed flex-1 mb-6 italic">
                "{lang === "en" ? t.textEn : t.textDe}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ background: i === 0 ? "#8000ff" : "#6b7280" }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
                {i === 0 && (
                  <div className="ml-auto">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "#8000ff" }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? 24 : 8,
                height: 8,
                background: i === current ? "#8000ff" : "#e5e7eb",
              }}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
