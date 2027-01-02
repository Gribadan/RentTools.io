import { prisma } from "@/lib/prisma";
import { maskGuestDocs } from "@/lib/guest-privacy";
import { decryptGuestData } from "@/lib/precheckin-crypto";

function readPayload(ciphertext: string): unknown {
  if (!ciphertext) return null;
  try {
    // Answers the guest has not sent yet are not the host's to read.
    const payload = decryptGuestData<Record<string, unknown>>(ciphertext);
    delete payload.draft;
    return payload;
  } catch {
    return null;
  }
}

function readAnswers(answers: string): unknown {
  try {
    return JSON.parse(answers);
  } catch {
    return [];
  }
}

/** Every row tied to the user. `redact` hides document data from an impersonating superadmin. */
export async function collectAccountData(userId: number, redact: boolean) {
  const [user, properties, auditLogs, extractionLogs, managerGrantsGiven, managedProperties, managerInvitesCreated, cleaners, blogComments, feedback] =
    await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, username: true, email: true, googleId: true, role: true, createdAt: true, lastLoginAt: true },
      }),
      prisma.property.findMany({
        where: { userId },
        include: {
          reservations: { include: { guests: true, guestFormSubmissions: true, eVisitorReceipts: true } },
          calendarLinks: true,
          calendarEvents: true,
          dateOverrides: true,
          messageTemplates: true,
          cleaningRecords: true,
          cleanerAssignments: true,
          managers: true,
          guestFormTemplates: true,
        },
      }),
      prisma.auditLog.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
      prisma.extractionLog.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
      prisma.propertyManager.findMany({ where: { grantedById: userId }, include: { property: { select: { id: true, name: true } } } }),
      prisma.propertyManager.findMany({ where: { managerId: userId }, include: { property: { select: { id: true, name: true } } } }),
      prisma.propertyManagerInvite.findMany({ where: { createdById: userId } }),
      prisma.cleaner.findMany({ where: { ownerUserId: userId }, include: { assignments: true } }),
      prisma.blogComment.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
      prisma.feedback.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        select: { id: true, body: true, contactEmail: true, pagePath: true, userAgent: true, createdAt: true },
      }),
    ]);
  const syncLogs = await prisma.syncLog.findMany({
    where: { propertyId: { in: properties.map((property) => property.id) } },
    orderBy: { createdAt: "desc" },
  });

  return {
    exportedAt: new Date().toISOString(),
    user,
    properties: properties.map((property) => ({
      ...property,
      reservations: property.reservations.map(({ guestFormSubmissions, ...reservation }) => ({
        ...reservation,
        guests: reservation.guests.map((guest) => maskGuestDocs(guest, redact)),
        // The link tokens stay out: a leaked export must not open anyone's form.
        guestFormSubmissions: guestFormSubmissions.map((submission) => ({
          id: submission.id,
          templateId: submission.templateId,
          status: submission.status,
          createdAt: submission.createdAt,
          submittedAt: submission.submittedAt,
          answers: readAnswers(submission.answers),
          details: redact ? null : readPayload(submission.securePayload),
        })),
      })),
    })),
    cleaners,
    blogComments,
    feedback,
    auditLogs,
    syncLogs,
    extractionLogs,
    managerGrantsGiven,
    managedProperties,
    managerInvitesCreated,
  };
}
