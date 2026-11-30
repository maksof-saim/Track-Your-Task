import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAdminEmail } from "@/lib/admin";
import { readEmailVerificationToken } from "@/lib/email-verification";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const token = body && typeof body === "object" ? body.token : null;

  if (typeof token !== "string" || token.length < 20 || token.length > 500) {
    return NextResponse.json({ error: "Invalid link" }, { status: 400 });
  }

  const userId = readEmailVerificationToken(token);
  if (!userId) {
    return NextResponse.json({ error: "This link is invalid or has expired" }, { status: 400 });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, role: true, emailVerified: true },
  });
  if (!user) {
    return NextResponse.json({ error: "This link is invalid or has expired" }, { status: 400 });
  }

  // Opening the signed link proves the owner of this address controls the inbox.
  await prisma.user.update({
    where: { id: user.id },
    data: { emailVerified: new Date() },
  });

  // The configured admin address only becomes an administrator after its owner
  // proves control of the inbox, so registering that address is not enough.
  if (isAdminEmail(user.email) && user.role !== "ADMIN") {
    await prisma.user.update({ where: { id: user.id }, data: { role: "ADMIN" } });
  }

  return NextResponse.json({ ok: true, alreadyVerified: Boolean(user.emailVerified) });
}
