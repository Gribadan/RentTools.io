"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { Heart } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useI18n } from "@/lib/i18n/context";

const copy = {
  en: ["Support RentTools", "I build RentTools and pay for hosting. If it saves you time, you can buy me a coffee.", "Scan the code with your phone or open PayPal below.", "Open PayPal", "Choose any amount. No subscription.", "Close"],
  ru: ["Поддержать RentTools", "Я развиваю RentTools и сам оплачиваю сервер. Если календарь экономит вам время, можете угостить меня кофе.", "Отсканируйте код телефоном или откройте PayPal.", "Открыть PayPal", "Сумму вы выбираете сами. Без подписки.", "Закрыть"],
  de: ["RentTools unterstützen", "Ich entwickle RentTools und bezahle das Hosting. Wenn Ihnen der Kalender Zeit spart, können Sie mir einen Kaffee spendieren.", "Scannen Sie den Code mit Ihrem Smartphone oder öffnen Sie PayPal.", "PayPal öffnen", "Sie wählen den Betrag selbst. Kein Abo.", "Schließen"],
  fr: ["Soutenir RentTools", "Je développe RentTools et je paie l’hébergement. Si le calendrier vous fait gagner du temps, vous pouvez m’offrir un café.", "Scannez le code avec votre téléphone ou ouvrez PayPal.", "Ouvrir PayPal", "Montant libre, sans abonnement.", "Fermer"],
  es: ["Apoyar RentTools", "Desarrollo RentTools y pago el alojamiento. Si el calendario le ahorra tiempo, puede invitarme a un café.", "Escanee el código con su móvil o abra PayPal.", "Abrir PayPal", "Usted elige el importe. Sin suscripción.", "Cerrar"],
};
const shortLabel = { en: "Support", ru: "Поддержать", de: "Unterstützen", fr: "Soutenir", es: "Apoyar" };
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
          onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
          className="editorial site site-dlg">
          <div className="site-win">
            <button type="button" aria-label={close} onClick={() => dialog.current?.close()} className="site-x">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18" /></svg>
            </button>
            <h2 id="support-title">{title}</h2>
            <p>{body}</p>
            <p className="site-wide">{scan}</p>
            {active && <QRCodeSVG value={url} size={176} marginSize={3} className="site-qr site-wide" title="PayPal" />}
            <p>{note}</p>
            <a href={url} target="_blank" rel="noopener noreferrer nofollow" className="site-pay"><span className="tx">{pay}</span></a>
          </div>
        </dialog>
      )}
    </Support.Provider>
  );
}

export function SupportButton({ onSelect, look = "menu" }: { onSelect?: () => void; look?: "menu" | "site" }) {
  const show = useContext(Support);
  const { locale } = useI18n();
  if (!show) return null;
  if (look === "site") {
    return (
      <button type="button" aria-haspopup="dialog" onClick={show} className="sup-b">
        <svg className="hrt" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 20S3.5 15 3.5 8.9A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.5 2.4C20.5 15 12 20 12 20z" /></svg>
        <span className="tx">{shortLabel[locale]}</span>
      </button>
    );
  }
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => { onSelect?.(); show(); }}
      className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-[var(--ink-2)] hover:bg-[var(--bg-3)]">
      <Heart aria-hidden size={16} strokeWidth={1.8} className="text-[var(--m-accent)]" />
      {copy[locale][0]}
    </button>
  );
}
