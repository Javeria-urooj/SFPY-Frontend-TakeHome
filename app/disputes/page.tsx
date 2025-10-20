async function fetchDisputes() {
  const response = await fetch("http://localhost:3000/api/disputes", { cache: "no-store" });
  const { disputes } = await response.json();
  return disputes;
}

export default async function DisputesPage() {
  const disputes = await fetchDisputes();

  return (
    <main style={{ padding: "2rem" }}>
      <h1>Disputes</h1>
      <p>Display disputes with inline status management and optimistic updates.</p>

      <section>
        <h2>Sample Data</h2>
        <pre style={{ background: "#f3f4f6", padding: "1rem", borderRadius: "8px" }}>
          {JSON.stringify(disputes, null, 2)}
        </pre>
      </section>

      <section>
        <h2>Implementation Tips</h2>
        <ul>
          <li>Move fetching into a client component or data hook to enable caching with React Query/SWR.</li>
          <li>Invoke `PATCH /api/disputes` when updating a dispute status; apply optimistic UI and rollback failures.</li>
          <li>Support multiple statuses (`new`, `investigating`, `won`, `lost`) and display timeline metadata like `resolvedAt` when available.</li>
          <li>Provide status chips, filters, and accessible feedback for success/error states.</li>
        </ul>
      </section>
    </main>
  );
}
