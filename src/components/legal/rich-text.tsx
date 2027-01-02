import Link from "next/link";
import { localePath } from "@/lib/i18n/alternates";
import { tie } from "@/lib/i18n/typography";
import type { Locale } from "@/lib/i18n/translations";

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;

/** Text with **bold** words and [links](/address). Addresses on this site get the reader's language. */
export function RichText({ text, locale }: { text: string; locale: Locale }) {
  return text.split(TOKEN).map((part, index) => {
    if (part.startsWith("**")) return <strong key={index}>{tie(part.slice(2, -2))}</strong>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (!link) return tie(part);
    const [, label, href] = link;
    if (href.startsWith("/")) return <Link key={index} href={localePath(href, locale)}>{tie(label)}</Link>;
    if (href.startsWith("mailto:")) return <a key={index} href={href}>{label}</a>;
    return <a key={index} href={href} target="_blank" rel="noopener noreferrer">{tie(label)}</a>;
  });
}
