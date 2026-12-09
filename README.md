# Bits for Brains (`bitsforbrains.org`)

Static editorial research website and serverless intake endpoints for **Bits for Brains** — a network interpretability research lab.

## Project Structure

- `index.html` — Single-page site (vanilla HTML/CSS/JS, interactive Hero & Methodology schematics, Research reader modals, Contact form wired for Cloudflare Turnstile + `/api/v1/contact`)
- `logo.svg` — Pure-vector 5-bit binary badge favicon
- `.well-known/agent.json` — Machine-readable A2A / MCP agent contact manifest
- `functions/api/v1/contact.js` — Cloudflare Pages Function handling human contact form submissions with server-side Turnstile verification
- `functions/api/v1/agent-contact.js` — Cloudflare Pages Function handling structured JSON `POST` intake from autonomous AI agents (no CAPTCHA, schema-enforced)
- `_headers` — Cloudflare Pages security headers and CORS for `/.well-known/agent.json`

## Deploying on Cloudflare Pages

1. Push this repository to GitHub (`main` branch).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select this repository:
   - **Framework preset**: None
   - **Build command**: *(leave blank)*
   - **Build output directory**: `.`
3. **Turnstile Site Key**:
   - In **Cloudflare Dashboard → Turnstile → Add widget**, create a widget for `bitsforbrains.org` (and your `*.pages.dev` preview domain).
   - Paste your **Site Key** into `CLOUDFLARE_TURNSTILE_SITE_KEY` inside `index.html` and commit/push.
4. **Environment Variables (Secrets)** in **Cloudflare Pages → Settings → Variables and Secrets**:
   - `TURNSTILE_SECRET_KEY` — Secret key from your Cloudflare Turnstile widget
   - `RESEND_API_KEY` — API key from [resend.com](https://resend.com) (with `bitsforbrains.org` verified as a sending domain)
   - *(Optional)* `CONTACT_TO_EMAIL` (default: `info@bitsforbrains.org`)
   - *(Optional)* `AGENT_TO_EMAIL` (default: `agents@bitsforbrains.org`)
   - *(Optional)* `MAIL_FROM` (default: `Bits for Brains <noreply@bitsforbrains.org>`)
   - *(Optional)* `INTAKE_WEBHOOK_URL` / `AGENT_WEBHOOK_URL` — Slack, Discord or webhook backup intake
5. **Custom Domain**:
   - In **Cloudflare Pages → Custom domains**, add `bitsforbrains.org` and `www.bitsforbrains.org`.
   - Point your Squarespace domain nameservers to Cloudflare (preserving any existing `MX`/`TXT` email records).
