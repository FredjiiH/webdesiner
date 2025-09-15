from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Any, Dict

import openai
import requests

from agents import AgentContext, AgentType, BaseAgent, Task, TaskResult


def _load_knowledge(context: AgentContext, limit: int = 6000) -> str:
    knowledge_path = context.extra.get("knowledge_json")
    if not knowledge_path:
        return ""
    path = Path(knowledge_path)
    if not path.exists():
        return ""
    data = json.loads(path.read_text(encoding="utf-8"))
    chunks = []
    for record in data.get("records", []):
        content = record.get("content", "")
        if content:
            chunks.append(content)
        if sum(len(c) for c in chunks) > limit:
            break
    corpus = "\n\n".join(chunks)
    return corpus[:limit]


def _as_json_artifact(data: Dict[str, Any], name: str) -> Dict[str, Any]:
    output_dir = Path(__file__).parent / "output"
    output_dir.mkdir(exist_ok=True)
    path = output_dir / f"{name}.json"
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
    return {"file": str(path)}


class BrandCopyAgent:
    name = "BrandCopy"
    agent_type = AgentType.BRAND_COPY

    def __init__(self, model: str = "gpt-4o-mini", temperature: float = 0.6) -> None:
        self.model = model
        self.temperature = temperature

    def run(self, task: Task, context: AgentContext) -> TaskResult:  # type: ignore[override]
        openai.api_key = os.getenv("OPENAI_API_KEY")
        brief = task.inputs.get("objective", task.description)
        knowledge = _load_knowledge(context)
        prompt = (
            "You are the brand copywriter for Cellcolabs working on the group "
            "home page hero. Use the brand knowledge and keep tone Scandinavian minimal. "
            "Respond with JSON containing headline, subheadline, body, primary_cta, "
            "secondary_cta, and three metric labels."
        )
        messages = [
            {"role": "system", "content": "You craft concise, compliant biotech marketing copy."},
            {"role": "user", "content": f"Brief: {brief}."},
            {"role": "user", "content": f"Brand context:\n{knowledge}"},
            {
                "role": "user",
                "content": (
                    "Return JSON with keys: headline, subheadline, body, primary_cta, "
                    "secondary_cta, metrics (array of objects with label and value)."
                ),
            },
        ]
        response = openai.ChatCompletion.create(
            model=self.model,
            messages=messages,
            temperature=self.temperature,
            max_tokens=400,
        )
        content = response["choices"][0]["message"]["content"].strip()
        try:
            data = json.loads(content)
        except json.JSONDecodeError:
            data = {"raw": content}
        artifacts = _as_json_artifact(data, f"{task.name}_copy")
        outcome = data.get("headline", "Generated hero copy") if isinstance(data, dict) else "Generated hero copy"
        return TaskResult(outcome=outcome, artifacts=artifacts)


class VisualInspirationAgent:
    name = "Visual"
    agent_type = AgentType.VISUAL

    def __init__(self, model: str = "gpt-4o-mini") -> None:
        self.model = model

    def _fetch_figma_summary(self) -> Dict[str, Any]:
        token = os.getenv("FIGMA_TOKEN")
        file_key = os.getenv("FIGMA_FILE_KEY")
        if not token or not file_key:
            return {"error": "Missing FIGMA_TOKEN or FIGMA_FILE_KEY"}
        headers = {"X-Figma-Token": token}
        resp = requests.get(f"https://api.figma.com/v1/files/{file_key}", headers=headers, timeout=30)
        resp.raise_for_status()
        data = resp.json()
        pages = []
        document = data.get("document", {})
        for child in document.get("children", [])[:5]:
            page = {
                "name": child.get("name"),
                "frame_count": len(child.get("children", [])),
            }
            pages.append(page)
        return {"pages": pages}

    def run(self, task: Task, context: AgentContext) -> TaskResult:  # type: ignore[override]
        openai.api_key = os.getenv("OPENAI_API_KEY")
        brief = task.description
        figma_summary = self._fetch_figma_summary()
        knowledge = _load_knowledge(context, limit=3000)
        prompt = (
            "You are designing a Scandinavian minimal hero layout for Cellcolabs. "
            "Use the provided brand notes and Figma references to describe layout guidance. "
            "Respond in JSON with keys: layout_summary (string), hero_structure (array of sections), "
            "figma_references (array with page name and idea)."
        )
        messages = [
            {"role": "system", "content": "You are an experienced product designer."},
            {"role": "user", "content": f"Brief: {brief}"},
            {"role": "user", "content": f"Brand notes:\n{knowledge}"},
            {"role": "user", "content": f"Figma references: {json.dumps(figma_summary)}"},
            {"role": "user", "content": prompt},
        ]
        response = openai.ChatCompletion.create(
            model=self.model,
            messages=messages,
            temperature=0.5,
            max_tokens=450,
        )
        content = response["choices"][0]["message"]["content"].strip()
        try:
            data = json.loads(content)
        except json.JSONDecodeError:
            data = {"raw": content, "figma": figma_summary}
        artifacts = _as_json_artifact(data, f"{task.name}_layout")
        summary = data.get("layout_summary", "Generated layout guidance") if isinstance(data, dict) else "Generated layout guidance"
        artifacts["figma_summary"] = figma_summary
        return TaskResult(outcome=summary, artifacts=artifacts)


class QAAgent:
    name = "QA"
    agent_type = AgentType.QA

    def __init__(self, model: str = "gpt-4o-mini") -> None:
        self.model = model

    def run(self, task: Task, context: AgentContext) -> TaskResult:  # type: ignore[override]
        openai.api_key = os.getenv("OPENAI_API_KEY")
        knowledge = _load_knowledge(context, limit=2000)
        prompt = (
            "Produce a QA checklist for the hero section covering accessibility, performance, "
            "brand consistency, and compliance placeholders. Return JSON with keys: accessibility, "
            "performance, brand, compliance, each an array of bullet strings."
        )
        messages = [
            {"role": "system", "content": "You are a QA lead for web accessibility and compliance."},
            {"role": "user", "content": f"Knowledge base snapshot:\n{knowledge}"},
            {"role": "user", "content": prompt},
        ]
        response = openai.ChatCompletion.create(
            model=self.model,
            messages=messages,
            temperature=0.4,
            max_tokens=350,
        )
        content = response["choices"][0]["message"]["content"].strip()
        try:
            data = json.loads(content)
        except json.JSONDecodeError:
            data = {"raw": content}
        artifacts = _as_json_artifact(data, f"{task.name}_qa")
        outcome = "QA checklist generated"
        issues = ["Awaiting human verification before completion."] if task.requires_human_review else []
        return TaskResult(outcome=outcome, artifacts=artifacts, issues=issues)
