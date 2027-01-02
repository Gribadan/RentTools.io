import type { Metadata } from "next";
import type { ReactNode } from "react";
import { cookies, headers } from "next/headers";
import { guestLocale } from "@/lib/guest-form";
import { I18nProvider } from "@/lib/i18n/context";
import { LOCALE_COOKIE_NAME } from "@/lib/i18n/cookie";
import { GUEST_REPLY_COPY } from "@/lib/i18n/guest-reply-copy";

async function visitorLocale() {
  return guestLocale((await cookies()).get(LOCALE_COOKIE_NAME)?.value, (await headers()).get("accept-language"));
}

// Token possession is the only auth: these addresses must never be indexed,
// because each one opens a guest's answers about one reservation.
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: GUEST_REPLY_COPY[await visitorLocale()].title,
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  };
}

// The rest of the site starts light; a guest who never chose a theme gets the one of their device.
const deviceTheme = `(function(){try{if(!/(?:^|; )rt-theme=/.test(document.cookie)&&!localStorage.getItem("rt-theme")&&matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark"}}catch(e){}})()`;

export default async function GuestFormLayout({ children }: { children: ReactNode }) {
  return (
    <I18nProvider initialLocale={await visitorLocale()}>
      <script dangerouslySetInnerHTML={{ __html: deviceTheme }} />
      {children}
    </I18nProvider>
  );
}
