"use client";

import * as Sentry from "@sentry/nextjs";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { FailedPage } from "@/components/site/lost-page";

// A failed retry mounts this page again, so the address of the last try lives outside of it.
let retriedPath: string | null = null;

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const pathname = usePathname();
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    Sentry.captureException(error);
    console.error("App error:", error);
  }, [error]);

  const code = error instanceof Error && "digest" in error ? String(error.digest ?? "") : "";
  return (
    <FailedPage
      code={code}
      retrying={retrying}
      failedAgain={!retrying && retriedPath === pathname}
      onRetry={() => {
        retriedPath = pathname;
        setRetrying(true);
        retry();
      }}
    />
  );
}
