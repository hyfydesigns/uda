"use client";

import { useEffect, useRef } from "react";

/**
 * Renders admin-provided embed code (e.g. a donation processor widget).
 * Script tags are re-created so they execute. Only administrators can set this content.
 */
export default function EmbedHtml({ html, className }: { html: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = html;
    el.querySelectorAll("script").forEach((old) => {
      const s = document.createElement("script");
      for (const attr of Array.from(old.attributes)) s.setAttribute(attr.name, attr.value);
      s.text = old.text;
      old.replaceWith(s);
    });
  }, [html]);
  return <div ref={ref} className={className} />;
}
