"use client";

import { useLanguage } from "@/lib/i18n/language";
import { getCopy } from "@/lib/site/copy";

export function useCopy() {
  const { language, setLanguage } = useLanguage();
  return { c: getCopy(language), language, setLanguage };
}
