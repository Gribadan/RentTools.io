import { NextRequest, NextResponse } from "next/server";
import { claimOnboardingDraft } from "@/lib/onboarding";
import { prisma } from "@/lib/prisma";
import { verifyPassword, createSession } from "@/lib/auth";
import { checkRateLimit, clientIp } from "@/lib/rate-limit";
import {
  clearFailedLoginAttempts,
  isAccountLocked,
  recordFailedLogin,
} from "@/lib/account-lockout";

export async function POST(request: NextRequest) {
  try {
    // Rate limit: 5 login attempts per IP per minute
    const ip = clientIp(request);
    const rl = checkRateLimit(`login:${ip}`, 5, 60);
    if (!rl.ok) {
      return NextResponse.json(
        { error: `Too many login attempts. Try again in ${rl.resetSeconds}s.` },
        {
          status: 429,
          headers: {
            "Retry-After": String(rl.resetSeconds),
            "X-RateLimit-Limit": "5",
            "X-RateLimit-Remaining": "0",
          },
        }
      );
    }

    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: "Username and password required" },
        { status: 400 }
      );
    }

    // RT-21.5: account-level lockout. Block before validating the password
    // so the 429 fires regardless of whether the attacker is guessing the
    // right one. Lockout is per-username, not per-IP.
    const lock = isAccountLocked(username);
    if (lock.locked) {
      return NextResponse.json(
        { error: `Account temporarily locked due to repeated failed logins. Try again in ${lock.secondsRemaining}s.` },
        { status: 429, headers: { "Retry-After": String(lock.secondsRemaining) } }
      );
    }

    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) {
      recordFailedLogin(username);
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const valid = await verifyPassword(password, user.password);
    if (!valid) {
      recordFailedLogin(username);
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    if (user.suspendedAt) {
      return NextResponse.json(
        { error: "Account suspended. Contact support." },
        { status: 403 }
      );
    }

    clearFailedLoginAttempts(username);
    await createSession(user.id, user.username, user.role);

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    if (user.role !== "cleaner") await claimOnboardingDraft(user.id);

    return NextResponse.json({
      user: { id: user.id, username: user.username, role: user.role },
    });
  } catch (err) {
    console.error("Route error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
