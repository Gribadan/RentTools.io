import { NextRequest, NextResponse } from "next/server";
import { readReply } from "@/lib/guest-form";
import { withDraft } from "@/lib/guest-form-payload";
import { prisma } from "@/lib/prisma";
import { openSubmission } from "../guard";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  try {
    const open = await openSubmission(request, (await params).token, { name: "guest-draft", attempts: 240 });
    if (open.refused) return open.refused;
    const { submission, questions, body } = open;
    await prisma.guestFormSubmission.update({
      where: { id: submission.id },
      data: {
        securePayload: withDraft(submission, readReply(body, questions)),
        updatedAt: new Date(),
        ...(submission.submittedAt ? {} : { status: "IN_PROGRESS", lastChangedAt: new Date() }),
      },
    });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Guest draft save failed:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
