import Link from "next/link";
import { localePath } from "@/lib/i18n/alternates";
import type { Locale } from "@/lib/i18n/translations";
import { founder } from "@/lib/project";
import { SupportButton } from "./project-support";

export function ProjectCredit({ locale }: { locale: Locale }) {
  const [made, about] = {
    en: ["Built by", "About RentTools"], ru: ["Автор проекта", "О RentTools"],
    de: ["Entwickelt von", "Über RentTools"], fr: ["Créé par", "À propos de RentTools"],
    es: ["Creado por", "Acerca de RentTools"],
  }[locale];
  return (
    <div className="mx-auto flex max-w-[1180px] flex-col items-center justify-between gap-2 border-b border-[var(--line)] px-4 py-4 text-sm text-[var(--ink-2)] sm:flex-row sm:px-6">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <span>{made} <a href={founder.url} className="font-semibold underline decoration-[var(--line-2)] underline-offset-4 hover:decoration-current">{locale === "ru" ? "Илья Асминкин" : founder.name}</a></span>
        <Link href={localePath("/about", locale)} className="hover:underline">{about}</Link>
      </div>
      <SupportButton />
    </div>
  );
}
