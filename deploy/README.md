# VilaDNA — Deploy with real AI analysis

This folder is a ready-to-deploy Netlify site. The serverless function holds your
API key, so the deployed site analyzes real uploaded photos (no more "Demo mode").

## What's inside
- `index.html` — the VilaDNA app (frontend)
- `netlify/functions/analyze.js` — backend that calls the AI model with your secret key
- `netlify.toml` — Netlify config

## Deploy in 3 steps

1. **Get an Anthropic API key**
   - Sign up at https://console.anthropic.com → API Keys → create a key (starts with `sk-ant-...`).

2. **Deploy this folder to Netlify**
   - Easiest: go to https://app.netlify.com/drop and drag this whole `deploy` folder in.
   - Or connect a Git repo containing these files.

3. **Add your key as an environment variable**
   - Netlify → your site → **Site settings → Environment variables → Add a variable**
   - Key: `ANTHROPIC_API_KEY`   Value: your `sk-ant-...` key
   - Then **Deploys → Trigger deploy → Deploy site** so the function picks up the key.

That's it. Upload photos and you'll get a real, image-based breed analysis.

## Notes
- Never put the API key in `index.html` — it must stay in the environment variable only.
- If the function can't be reached, the app safely falls back to a labeled demo result.
- This is an appearance-based estimate, not a laboratory DNA test.
