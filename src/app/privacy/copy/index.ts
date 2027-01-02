import type { LegalCopy } from "@/components/legal/types";
import type { Locale } from "@/lib/i18n/translations";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { ru } from "./ru";

export const PRIVACY_UPDATED = "2027-01-02";

export const PRIVACY_COPY: Record<Locale, LegalCopy> = { en, ru, de, fr, es };
