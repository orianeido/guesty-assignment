# Guesty assignment starter

Blank starter: a React page, one API route that calls Claude, and a one-command deploy to Vercel.

## Run it
```
npm install
cp .env.example .env      # then paste your API key into .env
npm run check:ai          # one text call and one JSON call; prints both
npm run dev               # http://localhost:5173
```
Credentials for the local scripts: `ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart`. The deployed app on Vercel needs `ANTHROPIC_API_KEY` set as a Vercel environment variable.

## Deploy
```
vercel login
vercel link
vercel env add ANTHROPIC_API_KEY production
vercel --prod
```

## Files
- `lib/llm.ts`: `ask()` for text and `askJson()` for typed JSON. Default model `claude-opus-5-6` (needs 30-day data retention on the API org; set `CLAUDE_MODEL=claude-opus-5-5` otherwise).
- `api/ai.ts`: `POST /api/ai`. Add endpoints as new files in `api/`.
- `server/dev.ts`: runs the `api/` handlers locally on port 3001.
- `CLAUDE.md`: notes for Claude Code. `SUBMISSION.md`: the write-up template.
