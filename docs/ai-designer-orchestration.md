# AI Designer Orchestration & Prototype Roadmap

## Agent Roster
- **Orchestrator (Navigator)**
  - Responsibilities: Intake briefs, decompose tasks, route to agents, validate outputs.
  - Tools: Project graph store (Neo4j or workflow DB), vector store for knowledge base, task state ledger.
- **Research & Insights Agent**
  - Inputs: Scheduled crawls of Cellcolabs + competitor sites, analytics feeds.
  - Outputs: Tagged component patterns, tone notes, updated embeddings.
  - Tools: Web scraper, NLP summarizer, embedding service.
- **Brand & Copy Agent**
  - Inputs: Brand knowledge base, section goals.
  - Outputs: Copy blocks, microcopy, compliance placeholder flags (`REQ-LEGAL` tags).
  - Tools: Style-tuned LLM prompt, terminology glossary, compliance checklist.
- **Visual Design Agent**
  - Inputs: Approved copy outline, design tokens.
  - Outputs: Wireframe JSON, Figma file updates, image prompt briefs.
  - Tools: Figma API, layout generator, image generation model (SDXL + ControlNet for brand style).
- **Interaction & UX Agent**
  - Inputs: Journey goals, analytics hypotheses.
  - Outputs: User flow diagrams, interaction specs, motion guidelines.
  - Tools: Flowchart engine, prototyping spec generator.
- **Frontend Build Agent**
  - Inputs: Design frames, component specs.
  - Outputs: Next.js/Tailwind code, Storybook entries, integration tests.
  - Tools: Repo access, component template library, lint/test runners.
- **QA & Governance Agent**
  - Inputs: Build artifacts, copy.
  - Outputs: Accessibility reports, performance budgets, claim compliance flags, brand token diffs.
  - Tools: axe-core CLI, Lighthouse CI, custom assertion scripts.
- **Feedback & Optimization Agent**
  - Inputs: Stakeholder notes, analytics dashboards.
  - Outputs: Prioritized improvement backlog, experiment ideas, prompt adjustments.
  - Tools: Analytics API, prioritization heuristics, prompt tuning interface.

## Workflow (Vertical Slice)
1. **Brief Intake** (Navigator)
   - Pulls latest brand base (`docs/brand-knowledge-base.md`) + design tokens.
   - Defines section scope: Home hero + Swedish Craftsmanship section.
2. **Research Refresh**
   - Insights agent checks competitor deltas, updates knowledge store.
3. **Copy Draft**
   - Brand & Copy agent generates copy variants, marks compliance placeholders.
   - Navigator selects preferred variant or requests revision.
4. **Layout Generation**
   - Visual Design agent builds wireframe (auto-layout) and imagery prompts.
   - Interaction agent defines CTA placement, micro-interactions.
5. **Review Loop**
   - Navigator verifies alignment with tone & tokens; requests adjustments if needed.
6. **Build Pass**
   - Frontend agent converts wireframes into code (sandbox repo), sets up design tokens.
   - QA agent runs automated checks; logs issues.
7. **Stakeholder Preview**
   - Orchestrator packages review (Figma link, staging URL, copy doc) for human sign-off.
8. **Feedback Integration**
   - Feedback agent parses comments/analytics, updates backlog, informs prompt refinements.

## Tooling & Infrastructure
- **Orchestration Layer:** LangGraph or CrewAI workflow to manage agent state and dependencies.
- **Knowledge Store:** Vector database (e.g., Pinecone, local FAISS) seeded with site scrapes + docs/.
- **Version Control:** Git repo with environment-specific branches (`prototype/hero`).
- **Design Ops:** Figma team with tokens synced via API; design tokens exported to JSON for frontend.
- **CI/CD:** GitHub Actions or similar to run QA agent scripts on PR.

## Prototype Milestones
1. **Week 0**
   - Seed knowledge base, finalize tokens, configure orchestrator skeleton.
2. **Week 1**
   - Run first loop for Home hero + Swedish Craftsmanship sections; capture manual review.
3. **Week 2**
   - Expand to MSC Platform section + Impact slider; integrate imagery generation workflow.
4. **Week 3**
   - Complete roadmap + Knowledge Studio; connect to staging Next.js site.
5. **Week 4**
   - Analytics instrumentation, QA agent automation, stakeholder sign-off.

## Risks & Mitigations
- **Regulatory Copy Accuracy:** Keep compliance placeholders tagged; require human legal review before publish.
- **Visual Consistency Drift:** Lock tokens in shared package; Visual agent uses template libraries.
- **Tool Integration Overhead:** Start with minimal viable tools; expand once core loop proven.
- **Data Freshness:** Schedule Research agent to refresh competitor info weekly; alert on major changes.

## Immediate Actions
- Populate vector store with docs/ and scraped HTML snapshots.
- Define copy style guide prompt (voice + banned claims list placeholder).
- Build orchestrator skeleton with tasks for hero slice.
- Establish review cadence with human designer/legal stakeholders.
