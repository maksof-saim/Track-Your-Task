"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/lib/i18n/client";

type State = "verifying" | "success" | "failed";

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={null}>
      <VerifyEmailContent />
    </Suspense>
  );
}

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const { t } = useI18n();
  const token = searchParams.get("token");
  const sent = searchParams.get("sent") === "1";
  const [state, setState] = useState<State>(() => (token ? "verifying" : "failed"));
  const started = useRef(false);

  useEffect(() => {
    if (sent || !token || started.current) return;
    started.current = true;
    let cancelled = false;

    fetch("/api/auth/verify-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then((res) => {
        if (!cancelled) setState(res.ok ? "success" : "failed");
      })
      .catch(() => {
        if (!cancelled) setState("failed");
      });

    return () => {
      cancelled = true;
    };
  }, [sent, token]);

  return (
    <div>
      <div className="mb-6 flex justify-center">
        <img src="/logo-horizontal.png" alt="Track Your Amaal" className="h-12 w-auto" />
      </div>

      {sent ? (
        <>
          <h2 className="mb-1 text-lg font-semibold text-foreground">{t.auth.verifySentTitle}</h2>
          <p className="mb-2 text-sm text-foreground/60">{t.auth.verifySentBody}</p>
          <p className="mb-6 text-xs text-foreground/50">{t.auth.verifySentHint}</p>
          <Link
            href="/dashboard"
            className="flex items-center justify-center rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-600"
          >
            {t.auth.verifyGoDashboard}
          </Link>
        </>
      ) : state === "verifying" ? (
        <>
          <h2 className="mb-2 text-lg font-semibold text-foreground">{t.auth.verifyTitle}</h2>
          <p className="flex items-center gap-2 text-sm text-foreground/60">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-200 border-t-primary-500" />
            {t.auth.verifying}
          </p>
        </>
      ) : state === "success" ? (
        <>
          <h2 className="mb-1 text-lg font-semibold text-foreground">{t.auth.verifySuccessTitle}</h2>
          <p className="mb-6 text-sm text-foreground/60">{t.auth.verifySuccessBody}</p>
          <Link
            href="/dashboard"
            className="flex items-center justify-center rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-600"
          >
            {t.auth.verifyGoDashboard}
          </Link>
        </>
      ) : (
        <>
          <h2 className="mb-1 text-lg font-semibold text-foreground">{t.auth.verifyFailedTitle}</h2>
          <p className="mb-6 text-sm text-foreground/60">{t.auth.verifyFailedBody}</p>
          <Link
            href="/login"
            className="flex items-center justify-center rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-600"
          >
            {t.auth.verifyGoSignIn}
          </Link>
        </>
      )}
    </div>
  );
}
