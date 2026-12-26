// Vercel serverless function: POST /api/ai  { system?: string, prompt: string } -> { text }
// Add more endpoints as more files in api/ (for example api/triage.ts using askJson).
import { ask } from "../lib/llm.js";

export async function POST(request: Request): Promise<Response> {
  try {
    const { system, prompt } = (await request.json()) as { system?: string; prompt?: string };
    if (!prompt?.trim()) return Response.json({ error: "prompt is required" }, { status: 400 });
    const text = await ask(system ?? "You are a helpful assistant for short-term rental hosts.", prompt);
    return Response.json({ text });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return Response.json({ error: message }, { status: 500 });
  }
}
