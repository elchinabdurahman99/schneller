"use client";

import { useState } from "react";
import { Star, CircleNotch } from "@phosphor-icons/react";
import { writeClient } from "@/lib/sanity";

export default function ReviewForm({ dict, lang }: { dict: any; lang: string }) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [form, setForm] = useState({ name: "", role: "", text: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await writeClient.create({
        _type: "testimonial",
        name: form.name,
        role: form.role || (lang === "de" ? "Kunde" : "Customer"),
        rating,
        text: [
          { _key: lang, lang, value: form.text },
        ],
        approved: false,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-white rounded-3xl p-10 border border-gray-100 text-center"
        style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "#f3e8ff" }}>
          <Star size={28} weight="fill" color="#8000ff" />
        </div>
        <h3 className="text-xl font-black text-gray-900 mb-2">{dict.reviewSuccess}</h3>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 border border-gray-100"
      style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}>
      <div className="mb-6">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-1">{dict.reviewTitle}</h2>
        <p className="text-gray-500 text-sm">{dict.reviewSubtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Star Rating */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">{dict.reviewRating}</label>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                className="transition-transform hover:scale-110 active:scale-95"
                aria-label={`${star} stars`}
              >
                <Star
                  size={28}
                  weight={(hover || rating) >= star ? "fill" : "regular"}
                  color={(hover || rating) >= star ? "#f59e0b" : "#d1d5db"}
                />
              </button>
            ))}
            <span className="ml-2 text-sm text-gray-500 self-center font-medium">{rating}/5</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700" htmlFor="rev-name">
              {dict.reviewName} <span style={{ color: "#8000ff" }}>*</span>
            </label>
            <input
              id="rev-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Maria Müller"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
              style={{ background: "#fafafa" }}
              onFocus={(e) => { e.target.style.borderColor = "#8000ff"; e.target.style.boxShadow = "0 0 0 3px rgba(128,0,255,0.08)"; }}
              onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700" htmlFor="rev-role">
              {dict.reviewRole}
            </label>
            <input
              id="rev-role"
              name="role"
              type="text"
              value={form.role}
              onChange={handleChange}
              placeholder={lang === "de" ? "z.B. Hausbesitzerin" : "e.g. Homeowner"}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
              style={{ background: "#fafafa" }}
              onFocus={(e) => { e.target.style.borderColor = "#8000ff"; e.target.style.boxShadow = "0 0 0 3px rgba(128,0,255,0.08)"; }}
              onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700" htmlFor="rev-text">
            {dict.reviewText} <span style={{ color: "#8000ff" }}>*</span>
          </label>
          <textarea
            id="rev-text"
            name="text"
            required
            rows={4}
            value={form.text}
            onChange={handleChange}
            placeholder={lang === "de" ? "Teilen Sie Ihre Erfahrung..." : "Share your experience..."}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none resize-none"
            style={{ background: "#fafafa" }}
            onFocus={(e) => { e.target.style.borderColor = "#8000ff"; e.target.style.boxShadow = "0 0 0 3px rgba(128,0,255,0.08)"; }}
            onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        {status === "error" && (
          <p className="text-red-600 text-sm">
            {lang === "de" ? "Fehler beim Senden. Bitte versuchen Sie es erneut." : "Error sending. Please try again."}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl font-semibold text-white text-base transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-70"
          style={{ background: "#8000ff" }}
        >
          {status === "loading" ? (
            <>
              <CircleNotch size={20} className="animate-spin" />
              {lang === "de" ? "Wird gesendet..." : "Sending..."}
            </>
          ) : (
            <>
              <Star size={20} weight="fill" />
              {dict.reviewSubmit}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
