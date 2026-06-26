import { Clock, Users, CurrencyEur, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

interface WhyUsProps {
  dict: any;
}

const icons = [Clock, Users, CurrencyEur, ShieldCheck];

export default function WhyUs({ dict }: WhyUsProps) {
  return (
    <section className="py-24 relative overflow-hidden" style={{ background: "#f8f5ff" }}>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(128,0,255,0.3), transparent)" }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(128,0,255,0.08) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-2xl mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest mb-4"
            style={{ background: "rgba(128,0,255,0.1)", color: "#8000ff" }}>
            {dict.whyUs.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-black tracking-tighter text-gray-900 leading-tight mb-4">
            {dict.whyUs.title}
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            {dict.whyUs.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: Features grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dict.whyUs.items.map((item: any, i: number) => {
              const Icon = icons[i];
              return (
                <div
                  key={i}
                  className="group rounded-2xl p-6 bg-white border border-gray-100 transition-all duration-300 hover:border-purple-200 hover:shadow-md"
                  style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: "rgba(128,0,255,0.1)" }}
                  >
                    <Icon size={22} weight="fill" color="#8000ff" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-base mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>

          {/* Right: Stats + image */}
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: dict.whyUs.stat1, label: dict.whyUs.stat1Label },
                { value: dict.whyUs.stat2, label: dict.whyUs.stat2Label },
                { value: dict.whyUs.stat3, label: dict.whyUs.stat3Label },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-5 text-center"
                  style={{
                    background: i === 0 ? "#8000ff" : "white",
                    border: i === 0 ? "none" : "1px solid #e5e7eb",
                    boxShadow: i === 0 ? "0 8px 24px rgba(128,0,255,0.25)" : "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  <p className={`text-2xl font-black tracking-tight mb-1 ${i === 0 ? "text-white" : "text-gray-900"}`}>
                    {stat.value}
                  </p>
                  <p className={`text-xs font-medium ${i === 0 ? "text-purple-200" : "text-gray-500"}`}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative rounded-3xl overflow-hidden aspect-[16/9]">
              <img
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&h=450&fit=crop"
                alt="Unser Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(128,0,255,0.2) 0%, transparent 60%)" }} />
              <div className="absolute bottom-5 left-5 right-5">
                <div
                  className="inline-flex items-center gap-3 rounded-xl px-4 py-3"
                  style={{ background: "rgba(255,255,255,0.9)", backdropFilter: "blur(10px)" }}
                >
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <p className="text-gray-800 text-sm font-medium">
                    {dict.whyUs.stat1} {dict.whyUs.stat1Label}
                  </p>
                  <span className="text-gray-400">—</span>
                  <span className="text-gray-600 text-sm">Hamburg & Umgebung</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
