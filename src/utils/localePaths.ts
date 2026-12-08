import { LOCALES } from "../i18n/ui";

export function getLocaleStaticPaths() {
  return LOCALES.map((locale) => ({
    params: { lang: locale === "tr" ? undefined : locale },
    props: { lang: locale, lastmod: "2026-11-01" },
  }));
}