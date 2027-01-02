"use client";

import Link from "next/link";
import { localePath } from "@/lib/i18n/alternates";
import { useI18n } from "@/lib/i18n/context";
import { useSession } from "@/lib/session-context";
import { LEGAL_LABELS } from "./labels";

const PROFILE = "/dashboard/admin/account/profile";

export function ProfileLink() {
  const { locale } = useI18n();
  const signedIn = Boolean(useSession());
  const t = LEGAL_LABELS[locale];
  return (
    <div className="profile">
      <Link href={signedIn ? PROFILE : `${localePath("/login", locale)}?next=${encodeURIComponent(PROFILE)}`}>
        <span className="tx">{signedIn ? t.openProfile : t.signIn}</span>
      </Link>
    </div>
  );
}
