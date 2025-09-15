from __future__ import annotations

from pathlib import Path

from agents import AgentContext, AgentRegistry, AgentType
from agents_llm import BrandCopyAgent, QAAgent, VisualInspirationAgent
from env_utils import load_environment
from stubs import EchoAgent
from workflow import HeroWorkflow, WorkflowConfig

ROOT = Path(__file__).resolve().parents[1]


def build_registry() -> AgentRegistry:
    registry = AgentRegistry()
    registry.register(EchoAgent(name="Orchestrator", agent_type=AgentType.ORCHESTRATOR))
    registry.register(EchoAgent(name="Research", agent_type=AgentType.RESEARCH))
    registry.register(BrandCopyAgent())
    registry.register(VisualInspirationAgent())
    registry.register(EchoAgent(name="UX", agent_type=AgentType.UX))
    registry.register(EchoAgent(name="Frontend", agent_type=AgentType.FRONTEND))
    registry.register(QAAgent())
    registry.register(EchoAgent(name="Feedback", agent_type=AgentType.FEEDBACK))
    return registry


def main() -> None:
    load_environment()
    context = AgentContext(
        knowledge_base_path=str(ROOT / "docs"),
        html_snapshot_path=str(ROOT / "data" / "html"),
        design_tokens_path=str(ROOT / "frontend" / "src" / "lib" / "tokens.ts"),
        extra={"knowledge_json": str(Path(__file__).parent / "data" / "knowledge.json")},
    )

    registry = build_registry()
    workflow = HeroWorkflow(
        registry=registry,
        context=context,
        config=WorkflowConfig(
            section="hero",
            objective="Craft hero narrative that bridges group site to clinical trials CTA.",
        ),
    )

    state = workflow.run()

    for entry in state.completed:
        print(f"[{entry.agent.value}] {entry.task.name}: {entry.result.outcome}")
        if entry.result.artifacts:
            print(f"  Artifacts: {entry.result.artifacts}")
        if entry.result.issues:
            print("  Issues:")
            for issue in entry.result.issues:
                print(f"   - {issue}")

    if state.blocked:
        print("\nTasks awaiting human review:")
        for task in state.blocked:
            print(f" - {task.name}")


if __name__ == "__main__":
    main()
