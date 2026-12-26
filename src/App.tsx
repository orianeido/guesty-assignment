// Smoke-test screen: proves the page, the API route and the model are wired up end to end.
// Replace it with the real UI once the assignment arrives.
import { useState } from "react";

export default function App() {
  const [prompt, setPrompt] = useState("Say hello to a vacation rental host.");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    setAnswer("");
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setAnswer(data.text ?? `Error: ${data.error}`);
    } catch (err) {
      setAnswer(`Error: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>Guesty assignment</h1>
      <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={4} />
      <button onClick={run} disabled={loading}>
        {loading ? "Thinking..." : "Ask"}
      </button>
      {answer && <pre>{answer}</pre>}
    </main>
  );
}
