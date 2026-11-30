import { DisputeBoardSkeleton } from "@/components/disputes/DisputesSkeleton";
import { PageHeader } from "@/components/ui/PageHeader";

export default function Loading() {
  return (
    <>
      <PageHeader eyebrow="Chargebacks" title="Disputes" />
      <DisputeBoardSkeleton />
    </>
  );
}
