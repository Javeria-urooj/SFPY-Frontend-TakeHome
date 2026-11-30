import type { Metadata } from "next";
import { DisputeBoard } from "@/components/disputes/DisputeBoard";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "Disputes" };

export default function DisputesPage() {
  return (
    <>
      <PageHeader
        eyebrow={
          <>
            <Icon name="shield" size={14} /> Chargebacks
          </>
        }
        title="Disputes"
        description="Review chargebacks across the portfolio and move cases through investigation to resolution."
      />
      <DisputeBoard />
    </>
  );
}
