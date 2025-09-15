# Orchestrator Skeleton

This directory contains a light-weight prototype for coordinating the Cellcolabs AI designer agents. It is intentionally framework-agnostic so you can plug in LangGraph, CrewAI, AutoGen, or a custom workflow engine.

## Structure
- `agents.py` — Agent data models and base behaviours.
- `workflow.py` — Example workflow graph for the home-page hero slice.
- `tasks.py` — Task templates for repeated activities (copy draft, layout, QA, etc.).
- `README.md` — This file.

## Usage (prototype)
1. Populate `data/html` and `docs/` (already seeded) to be ingested into your vector store.
2. Implement concrete agent handlers by subclassing `BaseAgent` and wiring external tools.
3. Use `workflow.py` as a reference to build your workflow in your orchestration framework of choice.
4. Extend `tasks.py` when introducing new modules or compliance checks.

## Next Steps
- Add persistence for agent states (e.g., Redis, Postgres).
- Integrate with a shared embedding service for contextual prompts.
- Hook `FrontendAgent` into the Next.js repo once the skeleton is scaffolded.

## Quick Start
1. `python ingest.py` — consolidate docs/ and data/html/ into `data/knowledge.json`.
2. `python run_hero.py` — execute the hero workflow with stub agents.
3. Replace `stubs.EchoAgent` with real agent implementations wired to your LLM/design tooling.
4. Extend `workflow.py` with additional sections as the prototype grows.

Outputs currently land in stdout and `data/knowledge.json`; adapt to your orchestration layer as needed.
