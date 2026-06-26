export const i18n = {
  defaultLocale: "de",
  locales: ["de", "en"],
} as const;

export type Locale = (typeof i18n)["locales"][number];

export async function getDictionary(locale: Locale) {
  return import(`../dictionaries/${locale}.json`).then((m) => m.default);
}
