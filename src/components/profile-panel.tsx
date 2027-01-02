"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import type { Locale } from "@/lib/i18n/translations";
import { AuditPanel } from "@/components/audit-panel";

interface CopyShape {
  dateLocale: string;
  subtitle: string;
  setPassword: string;
  setPasswordHint: string;
  activity: string;
  download: string;
  danger: string;
  dangerText: string;
  deleteAccount: string;
  confirmPassword: string;
  confirmName: string;
  username: string;
  currentPassword: string;
  cancel: string;
  deleteForever: string;
  deleting: string;
  wrongPassword: string;
  deleteFailed: string;
  lastAdmin: string;
}

const COPY: Record<Locale, CopyShape> = {
  en: {
    dateLocale: "en",
    subtitle: "Personal info, password, and activity.",
    setPassword: "Set a password",
    setPasswordHint:
      "You signed in with Google. Set a password to also sign in with your email and password.",
    activity: "Recent activity",
    download: "Download my data",
    danger: "Danger zone",
    dangerText: "Permanently deletes your account with every property, booking, guest and log. This cannot be undone.",
    deleteAccount: "Delete account",
    confirmPassword: "To confirm, type your username *{name}* and your current password. Your properties, bookings, guests, calendar links, message templates, cleanings, feedback and history disappear at once, and you are signed out.",
    confirmName: "To confirm, type your username *{name}*. Your properties, bookings, guests, calendar links, message templates, cleanings, feedback and history disappear at once, and you are signed out.",
    username: "Username",
    currentPassword: "Current password",
    cancel: "Cancel",
    deleteForever: "Delete forever",
    deleting: "Deleting…",
    wrongPassword: "The password is wrong.",
    deleteFailed: "Could not delete the account. Please try again.",
    lastAdmin: "You are the only administrator. Make someone else an administrator first.",
  },
  ru: {
    dateLocale: "ru-RU",
    subtitle: "Личные данные, пароль и активность.",
    setPassword: "Задать пароль",
    setPasswordHint:
      "Вы вошли через Google. Задайте пароль, чтобы также входить по эл. почте и паролю.",
    activity: "История изменений",
    download: "Скачать мои данные",
    danger: "Опасная зона",
    dangerText: "Аккаунт удалится навсегда вместе со всеми объектами, бронями, гостями и журналами. Вернуть его не получится.",
    deleteAccount: "Удалить аккаунт",
    confirmPassword: "Чтобы подтвердить, введите свой логин *{name}* и текущий пароль. Объекты, брони, гости, ссылки на календари, шаблоны сообщений, уборки, отзывы и история исчезнут сразу, и вы выйдете из аккаунта.",
    confirmName: "Чтобы подтвердить, введите свой логин *{name}*. Объекты, брони, гости, ссылки на календари, шаблоны сообщений, уборки, отзывы и история исчезнут сразу, и вы выйдете из аккаунта.",
    username: "Логин",
    currentPassword: "Текущий пароль",
    cancel: "Отмена",
    deleteForever: "Удалить навсегда",
    deleting: "Удаляем…",
    wrongPassword: "Пароль не подошёл.",
    deleteFailed: "Не получилось удалить аккаунт. Попробуйте ещё раз.",
    lastAdmin: "Вы единственный администратор. Сначала назначьте ещё одного.",
  },
  de: {
    dateLocale: "de-DE",
    subtitle: "Persönliche Daten, Passwort und Aktivität.",
    setPassword: "Passwort festlegen",
    setPasswordHint:
      "Sie haben sich mit Google angemeldet. Legen Sie ein Passwort fest, um sich auch per E-Mail und Passwort anzumelden.",
    activity: "Letzte Aktivitäten",
    download: "Meine Daten herunterladen",
    danger: "Gefahrenbereich",
    dangerText: "Löscht Ihr Konto endgültig, mit allen Unterkünften, Buchungen, Gästen und Protokollen. Das lässt sich nicht rückgängig machen.",
    deleteAccount: "Konto löschen",
    confirmPassword: "Geben Sie zur Bestätigung Ihren Benutzernamen *{name}* und Ihr aktuelles Passwort ein. Unterkünfte, Buchungen, Gäste, Kalenderlinks, Nachrichtenvorlagen, Reinigungen, Feedback und Verlauf verschwinden sofort, und Sie werden abgemeldet.",
    confirmName: "Geben Sie zur Bestätigung Ihren Benutzernamen *{name}* ein. Unterkünfte, Buchungen, Gäste, Kalenderlinks, Nachrichtenvorlagen, Reinigungen, Feedback und Verlauf verschwinden sofort, und Sie werden abgemeldet.",
    username: "Benutzername",
    currentPassword: "Aktuelles Passwort",
    cancel: "Abbrechen",
    deleteForever: "Endgültig löschen",
    deleting: "Wird gelöscht…",
    wrongPassword: "Das Passwort stimmt nicht.",
    deleteFailed: "Das Konto konnte nicht gelöscht werden. Bitte versuchen Sie es noch einmal.",
    lastAdmin: "Sie sind der einzige Administrator. Ernennen Sie zuerst einen weiteren.",
  },
  fr: {
    dateLocale: "fr-FR",
    subtitle: "Informations personnelles, mot de passe et activité.",
    setPassword: "Définir un mot de passe",
    setPasswordHint:
      "Vous vous êtes connecté avec Google. Définissez un mot de passe pour vous connecter aussi par e-mail et mot de passe.",
    activity: "Activité récente",
    download: "Télécharger mes données",
    danger: "Zone de danger",
    dangerText: "Supprime définitivement votre compte avec tous les logements, réservations, voyageurs et journaux. Cette action est irréversible.",
    deleteAccount: "Supprimer le compte",
    confirmPassword: "Pour confirmer, saisissez votre identifiant *{name}* et votre mot de passe actuel. Logements, réservations, voyageurs, liens de calendrier, modèles de messages, ménages, avis et historique disparaissent aussitôt, et vous êtes déconnecté.",
    confirmName: "Pour confirmer, saisissez votre identifiant *{name}*. Logements, réservations, voyageurs, liens de calendrier, modèles de messages, ménages, avis et historique disparaissent aussitôt, et vous êtes déconnecté.",
    username: "Identifiant",
    currentPassword: "Mot de passe actuel",
    cancel: "Annuler",
    deleteForever: "Supprimer définitivement",
    deleting: "Suppression…",
    wrongPassword: "Le mot de passe est incorrect.",
    deleteFailed: "Impossible de supprimer le compte. Réessayez.",
    lastAdmin: "Vous êtes le seul administrateur. Nommez-en d’abord un autre.",
  },
  es: {
    dateLocale: "es-ES",
    subtitle: "Datos personales, contraseña y actividad.",
    setPassword: "Establecer una contraseña",
    setPasswordHint:
      "Inició sesión con Google. Establezca una contraseña para iniciar sesión también con su correo y contraseña.",
    activity: "Actividad reciente",
    download: "Descargar mis datos",
    danger: "Zona de peligro",
    dangerText: "Elimina su cuenta para siempre, con todos los alojamientos, reservas, huéspedes y registros. No se puede deshacer.",
    deleteAccount: "Eliminar la cuenta",
    confirmPassword: "Para confirmar, escriba su usuario *{name}* y su contraseña actual. Alojamientos, reservas, huéspedes, enlaces de calendario, plantillas de mensajes, limpiezas, comentarios e historial desaparecen al momento y se cierra su sesión.",
    confirmName: "Para confirmar, escriba su usuario *{name}*. Alojamientos, reservas, huéspedes, enlaces de calendario, plantillas de mensajes, limpiezas, comentarios e historial desaparecen al momento y se cierra su sesión.",
    username: "Usuario",
    currentPassword: "Contraseña actual",
    cancel: "Cancelar",
    deleteForever: "Eliminar para siempre",
    deleting: "Eliminando…",
    wrongPassword: "La contraseña no es correcta.",
    deleteFailed: "No se pudo eliminar la cuenta. Inténtelo de nuevo.",
    lastAdmin: "Usted es el único administrador. Nombre antes a otro.",
  },
};

interface ProfileUser {
  id: number;
  username: string;
  role: string;
  createdAt: string;
  hasPassword: boolean;
}

// Renders as a routed dashboard view (no modal overlay) — was a drawer
// but felt like a popup. Lives at activeView === "profile" inside the
// dashboard shell.
export function ProfilePanel() {
  const { t: tr, locale } = useI18n();
  const c = COPY[locale];
  const [user, setUser] = useState<ProfileUser | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [busy, setBusy] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleteBusy, setDeleteBusy] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setUser(data?.user ?? null))
      .catch(() => setUser(null));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setSuccess(false);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed");
        return;
      }
      setSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
    } finally {
      setBusy(false);
    }
  };

  const formatDate = (iso?: string) => {
    if (!iso) return "—";
    return new Date(iso).toLocaleDateString(c.dateLocale, {
      year: "numeric", month: "short", day: "numeric",
    });
  };

  const [confirmBefore, confirmAfter] = (user?.hasPassword ? c.confirmPassword : c.confirmName).split("*{name}*");

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg-2)] p-6 shadow-sm">
        <div className="mb-5">
          <h1 className="text-xl font-semibold text-[var(--ink)]">{tr("profile.title")}</h1>
          <p className="mt-0.5 text-sm text-[var(--ink-3)]">
            {c.subtitle}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-y-2 text-sm">
          <dt className="text-[var(--ink-4)]">{tr("profile.username")}</dt>
          <dd className="text-[var(--ink)]">{user?.username ?? "…"}</dd>
          <dt className="text-[var(--ink-4)]">{tr("profile.role")}</dt>
          <dd className="text-[var(--ink)]">{user?.role ?? "—"}</dd>
          <dt className="text-[var(--ink-4)]">{tr("profile.createdAt")}</dt>
          <dd className="text-[var(--ink)]">{formatDate(user?.createdAt)}</dd>
        </dl>

        <form onSubmit={submit} className="mt-6 space-y-3 border-t border-[var(--line)] pt-4">
          <h3 className="text-sm font-semibold text-[var(--ink)]">
            {user && !user.hasPassword ? c.setPassword : tr("profile.changePassword")}
          </h3>
          {user && !user.hasPassword && (
            <p className="text-xs text-[var(--ink-3)]">{c.setPasswordHint}</p>
          )}
          {/* Current-password field — shown for accounts that already
              have a real password (and while the profile loads). A
              Google-sign-in account has none, so it's hidden and the
              API sets the first password without it. */}
          {(!user || user.hasPassword) && (
          <div className="space-y-1.5">
            <label className="text-xs text-[var(--ink-3)]" htmlFor="curpw">{tr("profile.currentPassword")}</label>
            <input
              id="curpw"
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="h-9 w-full rounded-md border border-[var(--line-2)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--ink)]"
              required
            />
          </div>
          )}
          <div className="space-y-1.5">
            <label className="text-xs text-[var(--ink-3)]" htmlFor="newpw">{tr("profile.newPassword")}</label>
            <input
              id="newpw"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="h-9 w-full rounded-md border border-[var(--line-2)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)] outline-none focus:border-[var(--ink)]"
              minLength={8}
              required
            />
          </div>

          {error && (
            <div className="rounded-md bg-rose-500/10 border border-rose-500/20 px-3 py-2 text-xs text-rose-500">{error}</div>
          )}
          {success && (
            <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 text-xs text-emerald-500">{tr("profile.saved")}</div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="h-9 w-full rounded-md bg-[var(--m-accent)] text-sm font-medium text-white transition-colors hover:bg-[var(--m-accent-2)] disabled:opacity-50"
          >
            {tr("profile.save")}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setAuditOpen(true)}
          className="mt-4 h-9 w-full rounded-md border border-[var(--line-2)] text-sm text-[var(--ink)] transition-colors hover:bg-[var(--line-2)]"
        >
          {c.activity}
        </button>

        <button
          type="button"
          onClick={async () => {
            const res = await fetch("/api/auth/export-data");
            if (!res.ok) return;
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `rent-tool-data-${new Date().toISOString().slice(0, 10)}.json`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
          }}
          className="mt-2 h-9 w-full rounded-md border border-[var(--line-2)] text-sm text-[var(--ink)] transition-colors hover:bg-[var(--line-2)]"
        >
          {c.download}
        </button>

        <div className="mt-6 border-t border-[var(--line)] pt-4">
          <h3 className="text-sm font-semibold text-[var(--ink)]">{c.danger}</h3>
          <p className="mt-1 text-xs text-[var(--ink-3)]">
            {c.dangerText}
          </p>
          <button
            type="button"
            onClick={() => setDeleteOpen(true)}
            className="mt-3 h-9 w-full rounded-md border border-rose-500/40 text-sm text-rose-500 transition-colors hover:bg-rose-500/10"
          >
            {c.deleteAccount}
          </button>
        </div>
      </div>

      {deleteOpen && user && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[var(--line)] bg-[var(--bg-2)] p-6 shadow-2xl">
            <h3 className="text-base font-semibold text-[var(--ink)]">{c.deleteAccount}</h3>
            <p className="mt-2 text-sm text-[var(--ink-3)]">
              {confirmBefore}
              <span className="font-mono text-[var(--ink)]">{user.username}</span>
              {confirmAfter}
            </p>

            <div className="mt-4 space-y-3">
              <div className="space-y-1.5">
                <label className="text-xs text-[var(--ink-3)]" htmlFor="del-confirm">
                  {c.username}
                </label>
                <input
                  id="del-confirm"
                  value={deleteConfirm}
                  onChange={(e) => setDeleteConfirm(e.target.value)}
                  className="h-9 w-full rounded-md border border-[var(--line-2)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)] outline-none focus:border-rose-500"
                  autoComplete="off"
                />
              </div>
              {/* Password proof — skipped for Google-sign-in accounts,
                  which have none; the username confirmation above is
                  the intent check there. */}
              {user.hasPassword && (
                <div className="space-y-1.5">
                  <label className="text-xs text-[var(--ink-3)]" htmlFor="del-pw">
                    {c.currentPassword}
                  </label>
                  <input
                    id="del-pw"
                    type="password"
                    value={deletePassword}
                    onChange={(e) => setDeletePassword(e.target.value)}
                    className="h-9 w-full rounded-md border border-[var(--line-2)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)] outline-none focus:border-rose-500"
                    autoComplete="current-password"
                  />
                </div>
              )}
            </div>

            {deleteError && (
              <div className="mt-3 rounded-md bg-rose-500/10 border border-rose-500/20 px-3 py-2 text-xs text-rose-500">
                {deleteError}
              </div>
            )}

            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => setDeleteOpen(false)}
                disabled={deleteBusy}
                className="h-9 flex-1 rounded-md border border-[var(--line-2)] text-sm text-[var(--ink)] transition-colors hover:bg-[var(--line-2)]"
              >
                {c.cancel}
              </button>
              <button
                type="button"
                disabled={
                  deleteBusy ||
                  deleteConfirm !== user.username ||
                  (user.hasPassword && deletePassword.length === 0)
                }
                onClick={async () => {
                  setDeleteBusy(true);
                  setDeleteError("");
                  try {
                    const res = await fetch("/api/auth/delete-account", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        password: deletePassword,
                        confirmUsername: deleteConfirm,
                      }),
                    });
                    if (!res.ok) {
                      setDeleteError(res.status === 403 ? c.wrongPassword : res.status === 409 ? c.lastAdmin : c.deleteFailed);
                      return;
                    }
                    window.location.href = "/login";
                  } finally {
                    setDeleteBusy(false);
                  }
                }}
                className="h-9 flex-1 rounded-md bg-rose-500 text-sm font-medium text-white transition-colors hover:bg-rose-600 disabled:opacity-50"
              >
                {deleteBusy ? c.deleting : c.deleteForever}
              </button>
            </div>
          </div>
        </div>
      )}

      <AuditPanel open={auditOpen} onClose={() => setAuditOpen(false)} />
    </div>
  );
}
