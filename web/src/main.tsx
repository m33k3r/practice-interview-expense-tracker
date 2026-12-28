import { ApiConsole } from "./ApiConsole";
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/expenses";
function App() {
  const [items, setItems] = useState<domain.Expense[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);

  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await request(endpoint));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);

  return (
    <main>
      <header>
        <small>Ledger</small>
        <h1>Travel expenses</h1>
        <p>Review a sample trip and its expenses.</p>
      </header>
      <strong>
        Trip total · {domain.usd(items.reduce((sum, x) => sum + x.cents, 0))}
      </strong>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Updating…</p>}
      {!busy && !error && !items.length && <p>No results.</p>}
      {items.map((item) => (
        <article key={item.id}>
          <div>
            <strong>{item.merchant}</strong>
            <p>{item.category}</p>
          </div>
          <strong>{domain.usd(item.cents)}</strong>
          <span>{item.claimed ? "Claimed" : "Unclaimed"}</span>
        </article>
      ))}
      <ApiConsole endpoint={endpoint} />
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
