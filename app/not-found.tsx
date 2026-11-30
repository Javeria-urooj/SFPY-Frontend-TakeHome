import Link from "next/link";
import { EmptyState } from "@/components/ui/Feedback";
import ui from "@/components/ui/ui.module.css";

export default function NotFound() {
  return (
    <div className={ui.stackTight}>
      <EmptyState icon="search" title="Page not found" description="That page doesn’t exist or has moved." />
      <Link className={ui.inlineLink} href="/">
        ← Back to dashboard
      </Link>
    </div>
  );
}
