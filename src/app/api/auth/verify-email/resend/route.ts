import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createEmailVerificationToken } from "@/lib/email-verification";
import { sendVerificationEmail } from "@/lib/email";
import { allowRequest, hashKey } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!(await allowRequest("verifyEmail", hashKey(session.user.id)))) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, locale: true, emailVerified: true },
  });
  if (!user) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (user.emailVerified) {
    return NextResponse.json({ ok: true, alreadyVerified: true });
  }

  const baseUrl = (process.env.APP_URL ?? new URL(request.url).origin).replace(/\/+$/, "");
  const verifyUrl = `${baseUrl}/verify-email?token=${createEmailVerificationToken(user.id)}`;

  try {
    await sendVerificationEmail({
      to: user.email,
      name: user.name,
      url: verifyUrl,
      locale: user.locale,
    });
  } catch (error) {
    console.error("Verification email failed", error);
    return NextResponse.json({ error: "Could not send the email" }, { status: 500 });
  }

  return NextResponse.json({
    ok: true,
    ...(process.env.NODE_ENV !== "production" ? { developmentVerifyUrl: verifyUrl } : {}),
  });
}
