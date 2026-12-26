# Guesty one-hour build

This repo is a blank starter for a timed, one-hour product assignment. Speed matters, and so does showing the reasoning.

## Stack
- Frontend: Vite + React + TypeScript in `src/`. Keep the UI simple and readable; plain CSS in `src/styles.css`.
- API: one file per endpoint in `api/` exporting `POST(request: Request): Promise<Response>` (Vercel functions).
- Claude calls: only through `lib/llm.ts` (`ask` for text, `askJson` with a Zod schema for structured output). Import Zod from `zod/v4`.
- Local dev: `npm run dev` (web on 5173, API on 3001). Deploy: `vercel --prod`.

## How to work
- Build the riskiest part first, usually the AI step, and test it on realistic inputs before adding UI.
- Decide rules and numbers in code (counts, dates, money, policies); use the model to read, classify and write text.
- Put test inputs in `tests/cases.json` and keep a script that runs them all and prints pass/fail.
- Keep `SUBMISSION.md` updated as we go: decisions, what was built, what failed, what's next.
- Prefer small, working steps over big rewrites. Never commit `.env`.
