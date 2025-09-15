"""Reusable task templates for the AI designer workflow."""

from __future__ import annotations

from typing import Dict

from agents import AgentType, Task


def copy_brief(section: str, objective: str) -> Task:
    return Task(
        name=f"copy::{section}",
        description=f"Craft on-brand copy for the {section} section.",
        inputs={"objective": objective},
        required_agent=AgentType.BRAND_COPY,
        requires_human_review=True,
    )


def layout_wireframe(section: str) -> Task:
    return Task(
        name=f"layout::{section}",
        description=f"Produce wireframe for the {section} section using design tokens.",
        required_agent=AgentType.VISUAL,
    )


def ux_spec(section: str, notes: Dict[str, str]) -> Task:
    return Task(
        name=f"ux::{section}",
        description=f"Define interactions and CTA placements for {section}.",
        inputs={"notes": notes},
        required_agent=AgentType.UX,
    )


def build_component(section: str) -> Task:
    return Task(
        name=f"build::{section}",
        description=f"Implement the {section} section in the Next.js prototype.",
        required_agent=AgentType.FRONTEND,
    )


def qa_pass(section: str) -> Task:
    return Task(
        name=f"qa::{section}",
        description=f"Run accessibility and performance checks for {section}.",
        required_agent=AgentType.QA,
        requires_human_review=True,
    )
