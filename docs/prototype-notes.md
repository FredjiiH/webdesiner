# Prototype Usage Notes

## Orchestrator
- Build knowledge bundle: `python orchestrator/ingest.py`.
- Run hero workflow demo: `python orchestrator/run_hero.py`.
- Swap stub agents in `orchestrator/stubs.py` with real implementations (LLM prompts, Figma, etc.).

## Frontend
- Install deps (already via create-next-app).
- Development server: `cd frontend && npm run dev`.
- Lint check: `npm run lint` (already passing).

## Next Integrations
- Connect orchestrator outputs to commit changes in `frontend/src/app/page.tsx`.
- Add analytics instrumentation once deployed.
- Introduce automated QA scripts (axe, Lighthouse) in CI.
