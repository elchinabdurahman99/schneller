"use client";

import { useState } from "react";
import { PaperPlaneTilt, CircleNotch } from "@phosphor-icons/react";

export default function ContactForm({ dict, lang }: { dict: any; lang: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
  };

  const services = lang === "de"
    ? ["Rohrverstopfung", "Sanitärinstallation", "Heizung & Kessel", "Hochdruckreinigung", "Sonstiges"]
    : ["Drain Blockage", "Plumbing Installation", "Heating & Boiler", "High-Pressure Cleaning", "Other"];

  if (status === "success") {
    return (
      <div className="bg-white rounded-3xl p-10 border border-gray-100 text-center"
        style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ background: "#f3e8ff" }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#8000ff" strokeWidth="2.5">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="text-xl font-black text-gray-900 mb-2">{dict.formSuccess}</h3>
        <p className="text-gray-500 text-sm">
          {lang === "de" ? "Wir antworten so schnell wie möglich." : "We will respond as quickly as possible."}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 border border-gray-100"
      style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}>
      <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-6">
        {lang === "de" ? "Nachricht senden" : "Send Message"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700" htmlFor="name">
              {dict.formName} <span style={{ color: "#8000ff" }}>*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Max Mustermann"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none transition-colors"
              style={{ background: "#fafafa" }}
              onFocus={(e) => { e.target.style.borderColor = "#8000ff"; e.target.style.boxShadow = "0 0 0 3px rgba(128,0,255,0.08)"; }}
              onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-gray-700" htmlFor="phone">
              {dict.formPhone}
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="+49 172 1234567"
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none transition-colors"
              style={{ background: "#fafafa" }}
              onFocus={(e) => { e.target.style.borderColor = "#8000ff"; e.target.style.boxShadow = "0 0 0 3px rgba(128,0,255,0.08)"; }}
              onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700" htmlFor="email">
            {dict.formEmail} <span style={{ color: "#8000ff" }}>*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="max@example.de"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none transition-colors"
            style={{ background: "#fafafa" }}
            onFocus={(e) => { e.target.style.borderColor = "#8000ff"; e.target.style.boxShadow = "0 0 0 3px rgba(128,0,255,0.08)"; }}
            onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700" htmlFor="service">
            {dict.formService}
          </label>
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:outline-none transition-colors cursor-pointer"
            style={{ background: "#fafafa" }}
            onFocus={(e) => { e.target.style.borderColor = "#8000ff"; }}
            onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; }}
          >
            <option value="">{lang === "de" ? "Bitte wählen..." : "Please select..."}</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-gray-700" htmlFor="message">
            {dict.formMessage} <span style={{ color: "#8000ff" }}>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            value={form.message}
            onChange={handleChange}
            placeholder={lang === "de" ? "Beschreiben Sie Ihr Problem..." : "Describe your issue..."}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none transition-colors resize-none"
            style={{ background: "#fafafa" }}
            onFocus={(e) => { e.target.style.borderColor = "#8000ff"; e.target.style.boxShadow = "0 0 0 3px rgba(128,0,255,0.08)"; }}
            onBlur={(e) => { e.target.style.borderColor = "#e5e7eb"; e.target.style.boxShadow = "none"; }}
          />
        </div>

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
              <PaperPlaneTilt size={20} weight="fill" />
              {dict.formSubmit}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
