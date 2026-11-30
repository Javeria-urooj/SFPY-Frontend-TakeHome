import { DisputeBoard } from "@/components/disputes/DisputeBoard";
import { Icon } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";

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
