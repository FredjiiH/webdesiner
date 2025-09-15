"""Example workflow showing how the orchestrator can sequence tasks."""

from __future__ import annotations

from dataclasses import dataclass
from typing import List

from agents import AgentContext, AgentRegistry, AgentType, OrchestratorState, Task, TaskLog
from tasks import build_component, copy_brief, layout_wireframe, qa_pass, ux_spec


@dataclass
class WorkflowConfig:
    section: str
    objective: str


class HeroWorkflow:
    """Simple sequential workflow for the home hero section."""

    def __init__(self, registry: AgentRegistry, context: AgentContext, config: WorkflowConfig) -> None:
        self.registry = registry
        self.context = context
        self.config = config
        self.state = OrchestratorState()

    def run(self) -> OrchestratorState:
        tasks: List[Task] = [
            copy_brief(self.config.section, self.config.objective),
            layout_wireframe(self.config.section),
            ux_spec(self.config.section, notes={"primary_cta": "Explore Clinical Trials"}),
            build_component(self.config.section),
            qa_pass(self.config.section),
        ]

        for task in tasks:
            agent = self.registry.get(task.required_agent or AgentType.ORCHESTRATOR)
            result = agent.run(task, self.context)
            self.state.log(TaskLog(task=task, agent=agent.agent_type, result=result))

            if task.requires_human_review:
                self.state.add_blocked(task)
        return self.state
