import { Locale, getDictionary, i18n } from "@/lib/i18n";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import { getServices, getTestimonials } from "@/lib/queries";
import { staticServices, staticTestimonials } from "@/lib/staticData";

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!i18n.locales.includes(lang as Locale)) notFound();

  const dict = await getDictionary(lang as Locale);

  let services = [];
  let testimonials = [];

  try {
    services = await getServices(lang);
    testimonials = await getTestimonials();
  } catch {
    // fallback to static data
  }

  if (!services?.length) {
    services = staticServices[lang as keyof typeof staticServices] || staticServices.de;
  }
  if (!testimonials?.length) {
    testimonials = staticTestimonials;
  }

  return (
    <>
      <Hero lang={lang} dict={dict} />
      <ServicesSection lang={lang} dict={dict} services={services} />
      <WhyUs dict={dict} />
      <Testimonials lang={lang} dict={dict} testimonials={testimonials} />
    </>
  );
}
