import { DashboardHero } from "@/components/dashboard/DashboardHero";
import { MerchantLookup } from "@/components/dashboard/MerchantLookup";
import { PortfolioHealth } from "@/components/dashboard/PortfolioHealth";
import { TransactionExplorer } from "@/components/dashboard/TransactionExplorer";
import { Card } from "@/components/ui/Card";
import ui from "@/components/ui/ui.module.css";
import { getDashboardMetrics, getMerchants } from "@/lib/data";
import { needsAttention } from "@/lib/domain";
import { formatCurrency } from "@/lib/format";

// Metrics read the in-memory store, which PATCH routes mutate — never prerender statically.
export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const metrics = getDashboardMetrics();
  const merchants = getMerchants();
  const attentionCount = merchants.filter(needsAttention).length;

  return (
    <>
      <DashboardHero
        merchantCount={metrics.merchantCount}
        needsAttention={attentionCount}
        openDisputes={metrics.openDisputes}
      />

      <section className={ui.metrics} aria-label="Aggregate metrics">
        <Card
          title="Total volume"
          value={formatCurrency(metrics.totalVolume)}
          helperText="Processed across all merchants"
          icon="trendUp"
          tone="violet"
        />
        <Card
          title="Pending payout"
          value={formatCurrency(metrics.pendingPayout)}
          helperText="Funds awaiting settlement"
          icon="wallet"
          tone="teal"
        />
        <Card
          title="Active merchants"
          value={metrics.activeMerchants}
          helperText={`of ${metrics.merchantCount} in portfolio`}
          icon="store"
          tone="amber"
        />
        <Card
          title="Open disputes"
          value={metrics.openDisputes}
          helperText="New or investigating cases"
          icon="shield"
          tone="rose"
        />
      </section>

      <div className={ui.splitEven}>
        <MerchantLookup />
        <PortfolioHealth merchants={merchants} />
      </div>

      <TransactionExplorer />
    </>
  );
}
