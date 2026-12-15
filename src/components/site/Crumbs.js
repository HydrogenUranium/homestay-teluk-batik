"use client";

import Link from "next/link";
import { pick } from "@/lib/site/guides";
import { useCopy } from "./useCopy";

// items: [{ name: string | {en,bm}, href }]
export default function Crumbs({ items }) {
  const { language } = useCopy();
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={item.href} style={{ display: "inline-flex", gap: 6 }}>
          {i > 0 ? <span aria-hidden="true">/</span> : null}
          {i < items.length - 1 ? (
            <Link href={item.href}>{pick(item.name, language)}</Link>
          ) : (
            <span aria-current="page">{pick(item.name, language)}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
