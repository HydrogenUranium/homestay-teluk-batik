"use client";

import { useLanguage } from "@/lib/i18n/language";
import { getCopy } from "@/lib/site/copy";
import { pick } from "@/lib/site/guides";

// Text in the visitor's language. Pass k="section.key" for site copy,
// or v={{ en, bm }} for a value with both languages.
export default function T({ k, v }) {
  const { language } = useLanguage();
  if (v !== undefined) return pick(v, language);
  const value = k.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), getCopy(language));
  return value ?? k;
}
