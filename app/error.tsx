"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ErrorState } from "@/components/ui/Feedback";
import ui from "@/components/ui/ui.module.css";

export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={ui.stackTight}>
      <ErrorState
        title="Something went wrong on this page"
        description="The rest of the app still works. Try again, or head back to the dashboard."
        onRetry={reset}
      />
      <Link className={ui.inlineLink} href="/">
        ← Back to dashboard
      </Link>
    </div>
  );
}
