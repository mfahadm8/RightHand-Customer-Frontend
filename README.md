# RightHand Customer Frontend

Status: public website (spec [0001](docs/specs/0001-public-website.md)). Routes: `/`, `/how-it-works`, `/features`, `/onboarding`, `/privacy`, `/terms`, `/data-deletion` and a 404 page.

Page copy lives in `src/content/site/*.en.ts` and `src/content/legal/*.en.ts`; site components in `src/components/site/`. Every CTA goes through `ctaHref()` in `src/config/site.ts`: WhatsApp when `VITE_SALES_WHATSAPP` is set, otherwise email.

## Run locally

```bash
cp .env.example .env.local   # set VITE_CONTACT_EMAIL, VITE_SALES_WHATSAPP, ...
npm install
npm run dev                  # http://localhost:5173/
npm run build                # type check + build + prerender every route to dist/<route>.html
npx vite preview             # serve dist/ at http://localhost:4173/
```

- Rules: [CLAUDE.md](CLAUDE.md)
- Workflow and review agents: [docs/workflow.md](docs/workflow.md), [.claude/agents/](.claude/agents/)
- Decisions: [docs/decisions.md](docs/decisions.md)
- Specs: [docs/specs/](docs/specs/)
- Code copied from the old BOD reference on `main`: [docs/reference-from-bod.md](docs/reference-from-bod.md)
- Design system copied from Calls Insight: [docs/reference-from-calls-insights.md](docs/reference-from-calls-insights.md), [docs/design/DESIGN_CONTEXT.md](docs/design/DESIGN_CONTEXT.md)
