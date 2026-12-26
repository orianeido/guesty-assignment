// Run `npm run check:ai` before Saturday: proves the key, the model and the network all work.
import * as z from "zod/v4";
import { ask, askJson, MODEL } from "../lib/llm.js";

const started = Date.now();
const text = await ask("Answer in one short sentence.", "Say hello to a vacation rental host.");
console.log(`Text OK (${MODEL}, ${((Date.now() - started) / 1000).toFixed(1)}s): ${text}`);

const task = await askJson(
  "Turn the guest message into a maintenance task.",
  "Hi, the AC in apartment 4B stopped working and it's 35 degrees here. Can someone come today?",
  z.object({
    property: z.string(),
    issue: z.string(),
    urgency: z.enum(["low", "medium", "high"]),
    guest_reply: z.string(),
  }),
);
console.log("JSON OK:", task);
