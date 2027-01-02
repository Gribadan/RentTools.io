import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, verifyPassword, clearSession } from "@/lib/auth";
import { ONBOARD_COOKIE } from "@/lib/onboarding";

// Permanently delete the calling user's account and everything tied to
// them. Property cascades cover Reservation/Guest/CalendarLink/etc.; the
// tables without a cascading FK are wiped here because the user is asking
// us to forget them. Sessions are cleared on the way out
// so the next request kicks them to /login.
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json().catch(() => ({}))) as {
      password?: unknown;
      confirmUsername?: unknown;
    };
    const password = typeof body.password === "string" ? body.password : "";
    const confirmUsername =
      typeof body.confirmUsername === "string" ? body.confirmUsername : "";

    if (confirmUsername !== session.username) {
      return NextResponse.json(
        { error: "Username confirmation does not match" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      select: { id: true, username: true, email: true, password: true, role: true, hasPassword: true, properties: { select: { id: true } } },
    });
    if (!user) {
      return NextResponse.json({ error: "Account not found" }, { status: 404 });
    }

    // A Google-sign-in account has no real password — the username
    // confirmation above is the proof of intent. An account that does
    // have a password must verify it too.
    if (user.hasPassword) {
      if (!password) {
        return NextResponse.json({ error: "Password required" }, { status: 400 });
      }
      const ok = await verifyPassword(password, user.password);
      if (!ok) {
        return NextResponse.json({ error: "Incorrect password" }, { status: 403 });
      }
    }

    // Refuse to delete the last superadmin so the instance can't be
    // locked out by accident — the owner can always create another
    // superadmin and try again.
    if (user.role === "superadmin") {
      const otherAdmins = await prisma.user.count({
        where: { role: "superadmin", id: { not: user.id } },
      });
      if (otherAdmins === 0) {
        return NextResponse.json(
          {
            error:
              "Cannot delete the last superadmin. Promote another user to superadmin first.",
          },
          { status: 409 }
        );
      }
    }

    // Codes and anonymous feedback know the person only by address.
    const addresses = [...new Set([user.username, user.email ?? ""].filter((value) => value.includes("@")))];
    const jar = await cookies();
    const draftToken = jar.get(ONBOARD_COOKIE)?.value;

    // One transaction: a failure halfway must not leave an account that has
    // lost its history, or a deleted account whose traces stayed behind.
    await prisma.$transaction([
      prisma.extractionLog.deleteMany({ where: { userId: user.id } }),
      prisma.auditLog.deleteMany({ where: { userId: user.id } }),
      prisma.syncLog.deleteMany({ where: { propertyId: { in: user.properties.map((property) => property.id) } } }),
      prisma.feedback.deleteMany({ where: { OR: [{ userId: user.id }, { contactEmail: { in: addresses } }] } }),
      prisma.emailCode.deleteMany({ where: { OR: [{ userId: user.id }, { email: { in: addresses } }] } }),
      prisma.onboardingDraft.deleteMany({
        where: { OR: [{ claimedByUserId: user.id }, ...(draftToken ? [{ sessionToken: draftToken }] : [])] },
      }),
      prisma.user.delete({ where: { id: user.id } }),
    ]);
    jar.delete(ONBOARD_COOKIE);

    await clearSession();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Route error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
