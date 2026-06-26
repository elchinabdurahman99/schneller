import { Locale, getDictionary, i18n } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { getPriceItems } from "@/lib/queries";
import { staticPriceItems } from "@/lib/staticData";
import { Info } from "@phosphor-icons/react/dist/ssr";

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function PricelistPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!i18n.locales.includes(lang as Locale)) notFound();

  const dict = await getDictionary(lang as Locale);
  const p = dict.pricelist;

  let items: any[] = [];
  try {
    items = await getPriceItems(lang);
  } catch {}
  if (!items?.length) {
    items = staticPriceItems[lang as keyof typeof staticPriceItems] || staticPriceItems.de;
  }

  const grouped: Record<string, typeof items> = {};
  for (const item of items) {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  }

  const categoryColors: Record<string, string> = {
    "Standardleistungen": "#8000ff",
    "Standard Services": "#8000ff",
    "Spezialleistungen": "#6600cc",
    "Specialist Services": "#6600cc",
    "Zusatzkosten": "#4400aa",
    "Additional Fees": "#4400aa",
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="pt-32 pb-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-5"
            style={{ background: "#f3e8ff", color: "#8000ff" }}>
            {p.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter text-gray-900 leading-tight mb-4">
            {p.title}
          </h1>
          <p className="text-gray-500 text-base max-w-lg">{p.subtitle}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Note */}
        <div
          className="flex items-start gap-3 rounded-2xl p-5 mb-10 border"
          style={{ background: "#f3e8ff", borderColor: "#e9d5ff" }}
        >
          <Info size={20} color="#8000ff" className="mt-0.5 shrink-0" />
          <p className="text-sm text-gray-700 leading-relaxed">{p.note}</p>
        </div>

        {/* Price tables by category */}
        <div className="space-y-8">
          {Object.entries(grouped).map(([category, categoryItems]) => (
            <div key={category} className="bg-white rounded-3xl overflow-hidden border border-gray-100"
              style={{ boxShadow: "0 2px 20px rgba(0,0,0,0.04)" }}>
              {/* Category header */}
              <div
                className="px-6 py-4 flex items-center gap-3"
                style={{ background: categoryColors[category] || "#8000ff" }}
              >
                <h2 className="text-white font-bold text-base">{category}</h2>
              </div>

              {/* Rows */}
              <div className="divide-y divide-gray-50">
                {categoryItems.map((item, i) => (
                  <div
                    key={item._id}
                    className="flex items-center gap-4 px-6 py-5 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                      {item.note && (
                        <p className="text-gray-400 text-xs mt-0.5">{item.note}</p>
                      )}
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="font-black text-2xl text-gray-900 tabular-nums">
                        {item.price}€
                      </span>
                      <span className="text-gray-400 text-xs block">{item.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Discount banner */}
        <div
          className="mt-10 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
          style={{ background: "#8000ff" }}
        >
          <div>
            <h3 className="text-xl font-black text-white mb-2">
              {lang === "de" ? "25% Rabatt ab der 2. Stunde" : "25% Discount from the 2nd Hour"}
            </h3>
            <p className="text-purple-200 text-sm">
              {lang === "de"
                ? "Abrechnung in 30-Minuten-Einheiten. Für Großprojekte auf Anfrage verhandelbar."
                : "Billed in 30-minute intervals. Negotiable for large projects on request."}
            </p>
          </div>
          <a
            href="tel:+491726011715"
            className="shrink-0 px-7 py-3.5 rounded-2xl bg-white font-bold text-sm transition-all hover:bg-purple-50"
            style={{ color: "#8000ff" }}
          >
            {lang === "de" ? "Angebot anfragen" : "Request Quote"}
          </a>
        </div>
      </div>
    </div>
  );
}
