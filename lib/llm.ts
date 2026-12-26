// The one place the app talks to Claude. Server-side only: never import this from src/.
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import type * as z from "zod/v4";

// Reads ANTHROPIC_API_KEY from the environment (.env locally, Vercel env vars in production).
const client = new Anthropic();

// Opus 5.6 needs an org with 30-day data retention; if the key's org runs zero data
// retention, switch to "claude-opus-5-5".
export const MODEL = process.env.CLAUDE_MODEL ?? "claude-opus-5-6";

// "low" keeps a live demo fast. Raise to "medium" or "high" if answers are too shallow.
const EFFORT = "low" as const;

/** Plain text answer. Falls back to another model on a safety decline instead of failing. */
export async function ask(system: string, prompt: string): Promise<string> {
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: EFFORT },
    system,
    messages: [{ role: "user", content: prompt }],
  });
  if (response.stop_reason === "refusal") throw new Error("The model declined this request.");
  return response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();
}

/** Typed JSON answer that matches a Zod schema (classify, extract, turn a message into a task). */
export async function askJson<T extends z.ZodType>(
  system: string,
  prompt: string,
  schema: T,
): Promise<z.infer<T>> {
  const response = await client.messages.parse({
    model: MODEL,
    max_tokens: 16000,
    output_config: { effort: EFFORT, format: zodOutputFormat(schema) },
    system,
    messages: [{ role: "user", content: prompt }],
  });
  if (response.stop_reason !== "end_turn" || response.parsed_output == null) {
    throw new Error(`No usable JSON (stop reason: ${response.stop_reason}). Try again.`);
  }
  return response.parsed_output;
}
