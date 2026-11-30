import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validation";
import { createEmailVerificationToken } from "@/lib/email-verification";
import { sendVerificationEmail } from "@/lib/email";
import { allowRequest, getClientIp, hashKey } from "@/lib/rate-limit";

export async function POST(request: Request) {
  if (!(await allowRequest("registerIp", hashKey(getClientIp(request.headers))))) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again in a while." },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid data" },
      { status: 400 },
    );
  }

  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json(
      { error: "An account with this email already exists" },
      { status: 409 },
    );
  }

  const passwordHash = await hash(password, 10);

  // Registration never grants the admin role. The configured admin address only
  // becomes an administrator after its owner proves control of the inbox.
  const user = await prisma.user.create({
    data: { name, email, passwordHash, role: "USER" },
    select: { id: true, name: true, locale: true },
  });

  const baseUrl = (process.env.APP_URL ?? new URL(request.url).origin).replace(/\/+$/, "");
  let verifyUrl: string | undefined;

  try {
    verifyUrl = `${baseUrl}/verify-email?token=${createEmailVerificationToken(user.id)}`;
    await sendVerificationEmail({ to: email, name: user.name, url: verifyUrl, locale: user.locale });
  } catch (error) {
    // The account exists either way; the link can be sent again from the account page.
    console.error("Verification email failed", error);
  }

  return NextResponse.json(
    {
      ok: true,
      ...(process.env.NODE_ENV !== "production" && verifyUrl ? { developmentVerifyUrl: verifyUrl } : {}),
    },
    { status: 201 },
  );
}