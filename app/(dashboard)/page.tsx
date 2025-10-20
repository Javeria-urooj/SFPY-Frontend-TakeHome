import Link from "next/link";

export default async function DashboardPage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <p>
        Implement summary metrics, transaction filters, and a paginated table that sources data from
        the mock API. This placeholder exists to show the required file structure.
      </p>
      <footer style={{ display: "flex", gap: "1rem" }}>
        <Link href="/merchants/mrc_001">View Aurora Fashions</Link>
        <Link href="/disputes">Review disputes</Link>
      </footer>
    </main>
  );
}
nc function DashboardPage() {
  const { merchants, totalVolume, pendingPayout } = await fetchMetrics();

  return (
    <main style={{ padding: "2rem", display: "grid", gap: "1.5rem" }}>
      <header>
        <h1>Merchant Snapshot Dashboard</h1>
        <p>Use this space to highlight real metrics, filters, and table-driven insights.</p>
      </header>

      <section style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
        <Card title="Total Volume" value={`PKR ${totalVolume.toLocaleString()}`} helperText="Sum of processed volume across merchants" />
        <Card title="Pending Payout" value={`PKR ${pendingPayout.toLocaleString()}`} helperText="Outstanding funds awaiting settlement" />
        <Card title="Active Merchants" value={merchants.length} helperText="Count of merchants returned via API" />
      </section>

      <section>
        <h2>Next Steps for Candidates</h2>
        <ul>
          <li>Replace this placeholder layout with a responsive grid.</li>
          <li>Introduce a transaction table that supports pagination, sorting, and filtering.</li>
          <li>Use React Query or another data layer to hydrate client components with transaction data.</li>
          <li>Highlight merchants in edge cases (e.g., suspended accounts, no volume yet) with contextual UI.</li>
        </ul>
      </section>

      <footer style={{ display: "flex", gap: "1rem" }}>
        <Link href="/merchants/mrc_001">View Aurora Fashions</Link>
        <Link href="/disputes">Review disputes</Link>
      </footer>
    </main>
  );
}
