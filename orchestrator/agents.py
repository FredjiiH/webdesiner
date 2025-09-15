from __future__ import annotations

from dataclasses import dataclass, field
from enum import Enum
from typing import Any, Dict, List, Optional, Protocol


class AgentType(str, Enum):
    ORCHESTRATOR = "orchestrator"
    RESEARCH = "research"
    BRAND_COPY = "brand_copy"
    VISUAL = "visual"
    UX = "ux"
    FRONTEND = "frontend"
    QA = "qa"
    FEEDBACK = "feedback"


@dataclass
class AgentContext:
    """Holds shared resources made available to agents."""

    knowledge_base_path: str
    html_snapshot_path: str
    design_tokens_path: str
    extra: Dict[str, Any] = field(default_factory=dict)


@dataclass
class TaskResult:
    outcome: str
    artifacts: Dict[str, Any] = field(default_factory=dict)
    issues: List[str] = field(default_factory=list)


class BaseAgent(Protocol):
    """Interface that concrete agent implementations must satisfy."""

    name: str
    agent_type: AgentType

    def run(self, task: "Task", context: AgentContext) -> TaskResult:
        ...


@dataclass
class Task:
    name: str
    description: str
    inputs: Dict[str, Any] = field(default_factory=dict)
    required_agent: Optional[AgentType] = None
    requires_human_review: bool = False


@dataclass
class AgentRegistry:
    """Keeps track of registered agents so the orchestrator can dispatch work."""

    agents: Dict[AgentType, BaseAgent] = field(default_factory=dict)

    def register(self, agent: BaseAgent) -> None:
        self.agents[agent.agent_type] = agent

    def get(self, agent_type: AgentType) -> BaseAgent:
        if agent_type not in self.agents:
            raise KeyError(f"Agent '{agent_type}' is not registered")
        return self.agents[agent_type]


@dataclass
class TaskLog:
    task: Task
    agent: AgentType
    result: TaskResult


@dataclass
class OrchestratorState:
    """Lightweight state container for a workflow run."""

    completed: List[TaskLog] = field(default_factory=list)
    pending: List[Task] = field(default_factory=list)
    blocked: List[Task] = field(default_factory=list)

    def log(self, log: TaskLog) -> None:
        self.completed.append(log)

    def add_pending(self, task: Task) -> None:
        self.pending.append(task)

    def add_blocked(self, task: Task) -> None:
        self.blocked.append(task)
