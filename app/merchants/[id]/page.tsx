import Link from "next/link";

interface MerchantPageProps {
  params: { id: string };
}

async function fetchMerchant(id: string) {
  const response = await fetch(`http://localhost:3000/api/merchants/${id}`, { cache: "no-store" });
  if (!response.ok) {
    return null;
  }
  const { merchant } = await response.json();
  return merchant;
}

export default async function MerchantPage({ params }: MerchantPageProps) {
  const merchant = await fetchMerchant(params.id);

  if (!merchant) {
    return (
      <main style={{ padding: "2rem" }}>
        <h1>Merchant Not Found</h1>
        <Link href="/">Back to dashboard</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: "2rem", display: "grid", gap: "1.5rem" }}>
      <header>
        <h1>{merchant.name}</h1>
        <p>Implement KPIs, payout summary, and recent transactions for this merchant.</p>
      </header>

      <section>
        <h2>Implementation Guidance</h2>
        <ol>
          <li>Surface payout schedule with an editable form.</li>
          <li>Call the PATCH handler at `api/merchants/[id]` and apply optimistic updates.</li>
          <li>Display contextual alerts using metadata like `riskRating` or `notes`.</li>
          <li>Persist the most recently viewed merchant id via shared state so dashboard can reference it.</li>
        </ol>
      </section>

      <footer>
        <Link href="/">Back to dashboard</Link>
      </footer>
    </main>
  );
}
