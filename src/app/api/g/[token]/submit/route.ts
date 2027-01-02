import { NextRequest, NextResponse } from "next/server";
import { hasIssues, readReply, replyIssues } from "@/lib/guest-form";
import { withReply } from "@/lib/guest-form-payload";
import { prisma } from "@/lib/prisma";
import { openSubmission } from "../guard";

/** Sends the guest's answers, or their changes: the same link can be used until it expires. */
export async function POST(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  try {
    const open = await openSubmission(request, (await params).token, { name: "guest-submit", attempts: 8 });
    if (open.refused) return open.refused;
    const { submission, questions, body } = open;
    const reply = readReply(body, questions);
    const issues = replyIssues(questions, reply);
    if (hasIssues(issues)) return NextResponse.json({ error: "Some answers need attention", issues }, { status: 400 });

    const { securePayload, hasTravelers } = withReply(submission, questions, reply);
    // Travelers sent through the earlier form keep the review state the host gave them.
    const status = hasTravelers ? submission.status : "COMPLETE";
    const now = new Date();
    await prisma.guestFormSubmission.update({
      where: { id: submission.id },
      data: { answers: "[]", securePayload, status, submittedAt: now, lastChangedAt: now, updatedAt: now },
    });
    return NextResponse.json({ success: true, status });
  } catch (err) {
    console.error("Guest submit failed:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
