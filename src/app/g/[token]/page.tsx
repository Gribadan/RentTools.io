import { notFound } from "next/navigation";
import { GuestForm } from "@/components/guest-form/guest-form";
import { GuestNotice } from "@/components/guest-form/guest-result";
import { answerable, type GuestQuestion } from "@/lib/guest-form";
import { sanitizeI18n, type GuestFormI18n } from "@/lib/guest-form-i18n";
import { readSubmission } from "@/lib/guest-form-payload";
import { findSubmissionByPublicToken, publicSubmissionState } from "@/lib/guest-form-security";
import { guestDataEncryptionReady } from "@/lib/precheckin-crypto";

function translations(json: string): GuestFormI18n {
  try {
    return sanitizeI18n(JSON.parse(json || "{}"));
  } catch {
    return {};
  }
}

export default async function GuestFormPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const submission = await findSubmissionByPublicToken(token);
  if (!submission) notFound();
  const state = publicSubmissionState(submission);
  if (state === "revoked" || state === "expired") return <GuestNotice kind="dead" />;
  if (!guestDataEncryptionReady()) return <GuestNotice kind="off" />;

  const questions = (JSON.parse(submission.template.fields) as GuestQuestion[]).filter(answerable);
  let stored: ReturnType<typeof readSubmission>;
  try {
    stored = readSubmission(submission, questions);
  } catch {
    // An empty form here would invite the guest to overwrite answers that can still be recovered.
    return <GuestNotice kind="broken" />;
  }

  const { name, checkIn, checkOut, property } = submission.reservation;
  return (
    <GuestForm
      token={token}
      guestName={name}
      place={property.name}
      checkIn={checkIn.toISOString().slice(0, 10)}
      checkOut={checkOut.toISOString().slice(0, 10)}
      checkInTime={property.checkInTime}
      checkOutTime={property.checkOutTime}
      questions={questions}
      translations={translations(submission.template.i18n)}
      reply={stored.reply}
      sent={stored.sent}
      sentAt={submission.submittedAt?.toISOString().slice(0, 10) ?? null}
    />
  );
}
