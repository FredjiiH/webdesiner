from __future__ import annotations

from dataclasses import dataclass
from typing import Any

from agents import AgentContext, AgentType, BaseAgent, Task, TaskResult


@dataclass
class EchoAgent:
    name: str
    agent_type: AgentType

    def run(self, task: Task, context: AgentContext) -> TaskResult:  # type: ignore[override]
        summary = (
            f"{self.name} acknowledged task '{task.name}' with objective: "
            f"{task.inputs.get('objective', task.description)}"
        )
        artifacts: dict[str, Any] = {
            "notes": summary,
            "knowledge_sources": [
                context.knowledge_base_path,
                context.html_snapshot_path,
            ],
        }
        issues = []
        if task.requires_human_review:
            issues.append("Awaiting human verification before completion.")
        return TaskResult(outcome=summary, artifacts=artifacts, issues=issues)


class QAAgent(EchoAgent):
    def run(self, task: Task, context: AgentContext) -> TaskResult:  # type: ignore[override]
        result = super().run(task, context)
        result.artifacts["checks"] = [
            "axe-core pending",
            "performance budget pending",
            "brand token diff pending",
        ]
        return result
