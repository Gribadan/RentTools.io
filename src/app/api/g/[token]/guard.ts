import { NextResponse } from "next/server";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";
import type { GuestQuestion } from "@/lib/guest-form";
import { findSubmissionByPublicToken, publicSubmissionState, sameOriginRequest } from "@/lib/guest-form-security";
import { hashShareToken } from "@/lib/precheckin-crypto";

const MAX_BODY = 256_000;
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

type Submission = NonNullable<Awaited<ReturnType<typeof findSubmissionByPublicToken>>>;

/**
 * Checks shared by both guest writes. The link stays writable after the form
 * was sent, until it expires or the host revokes it. `property.feedToken` is
 * not required: it gates the calendar feed, and asking for it here would break
 * links that guests already have.
 */
export async function openSubmission(
  request: Request,
  token: string,
  limit: { name: string; attempts: number },
): Promise<{ refused: NextResponse } | { refused: null; submission: Submission; questions: GuestQuestion[]; body: unknown }> {
  if (!token || token.length < 32 || token.length > 180) return { refused: fail("Invalid token", 400) };
  if (!sameOriginRequest(request)) return { refused: fail("Invalid origin", 403) };
  if (Number(request.headers.get("content-length") ?? "0") > MAX_BODY) return { refused: fail("Request too large", 413) };
  const rate = checkRateLimit(`${limit.name}:${hashShareToken(token)}:${clientIp(request)}`, limit.attempts, 15 * 60);
  if (!rate.ok) {
    return { refused: NextResponse.json({ error: "Too many attempts" }, { status: 429, headers: { "Retry-After": String(rate.resetSeconds) } }) };
  }
  const submission = await findSubmissionByPublicToken(token);
  if (!submission) return { refused: fail("Not found", 404) };
  const state = publicSubmissionState(submission);
  if (state === "revoked" || state === "expired") return { refused: fail("This link is no longer active.", 410) };
  return {
    refused: null,
    submission,
    questions: JSON.parse(submission.template.fields) as GuestQuestion[],
    body: await request.json().catch(() => null),
  };
}
