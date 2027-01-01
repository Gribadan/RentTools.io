"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { Heart, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useI18n } from "@/lib/i18n/context";

const copy = {
  en: ["Support RentTools", "I build RentTools and pay for hosting. If it saves you time, you can buy me a coffee.", "Scan the code with your phone or open PayPal below.", "Open PayPal", "Choose any amount. No subscription.", "Close"],
  ru: ["Поддержать RentTools", "Я развиваю RentTools и сам оплачиваю сервер. Если календарь экономит вам время, можете угостить меня кофе.", "Отсканируйте код телефоном или откройте PayPal.", "Открыть PayPal", "Сумму вы выбираете сами. Без подписки.", "Закрыть"],
  de: ["RentTools unterstützen", "Ich entwickle RentTools und bezahle das Hosting. Wenn Ihnen der Kalender Zeit spart, können Sie mir einen Kaffee spendieren.", "Scannen Sie den Code mit Ihrem Smartphone oder öffnen Sie PayPal.", "PayPal öffnen", "Sie wählen den Betrag selbst. Kein Abo.", "Schließen"],
  fr: ["Soutenir RentTools", "Je développe RentTools et je paie l’hébergement. Si le calendrier vous fait gagner du temps, vous pouvez m’offrir un café.", "Scannez le code avec votre téléphone ou ouvrez PayPal.", "Ouvrir PayPal", "Montant libre, sans abonnement.", "Fermer"],
  es: ["Apoyar RentTools", "Desarrollo RentTools y pago el alojamiento. Si el calendario le ahorra tiempo, puede invitarme a un café.", "Escanee el código con su móvil o abra PayPal.", "Abrir PayPal", "Usted elige el importe. Sin suscripción.", "Cerrar"],
};
const Support = createContext<(() => void) | null>(null);

export function SupportProvider({ url, children }: { url: string | null; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(false);
  const { locale } = useI18n();
  const [title, body, scan, pay, note, close] = copy[locale];
  return (
    <Support.Provider value={url ? () => { setActive(true); dialog.current?.showModal(); } : null}>
      {children}
      {url && (
        <dialog ref={dialog} aria-labelledby="support-title" onClose={() => setActive(false)}
          className="editorial m-auto w-[min(400px,92vw)] rounded-2xl bg-[var(--bg)] p-6 text-[var(--ink)] shadow-xl backdrop:bg-black/40">
          <button type="button" aria-label={close} onClick={() => dialog.current?.close()}
            className="absolute right-3 top-3 grid size-10 place-items-center rounded-full hover:bg-[var(--bg-3)]"><X size={18} /></button>
          <h2 id="support-title" className="pr-8 text-xl font-semibold tracking-tight">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)]">{body}</p>
          <div className="mt-5 hidden text-center sm:block">
            <p className="mb-3 text-xs text-[var(--ink-3)]">{scan}</p>
            {active && <QRCodeSVG value={url} size={192} marginSize={4} className="mx-auto rounded-lg" title="PayPal" />}
          </div>
          <p className="my-4 text-sm text-[var(--ink-2)]">{note}</p>
          <a href={url} target="_blank" rel="noopener noreferrer nofollow"
            className="flex min-h-12 items-center justify-center rounded-md bg-[var(--ink)] text-sm font-semibold text-[var(--bg)]">{pay}</a>
        </dialog>
      )}
    </Support.Provider>
  );
}

export function SupportButton({ onSelect }: { onSelect?: () => void }) {
  const show = useContext(Support);
  const { locale } = useI18n();
  if (!show) return null;
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => { onSelect?.(); show(); }}
      className={onSelect ? "flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[var(--ink-2)] hover:bg-[var(--bg-3)]" : "inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--ink)] hover:underline"}>
      <Heart aria-hidden size={onSelect ? 16 : 18} strokeWidth={1.8} className="text-[var(--m-accent)]" />
      {copy[locale][0]}
    </button>
  );
}
