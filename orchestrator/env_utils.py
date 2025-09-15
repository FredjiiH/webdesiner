from __future__ import annotations

import os
from pathlib import Path

from dotenv import load_dotenv


def load_environment(dotenv_path: Path | None = None) -> None:
    """Load environment variables from .env (or .env.example fallback)."""
    base_dir = Path(__file__).parent
    candidates = []
    if dotenv_path:
        candidates.append(dotenv_path)
    candidates.append(base_dir / ".env")
    candidates.append(base_dir / ".env.example")

    for candidate in candidates:
        if candidate.exists():
            load_dotenv(candidate, override=False)
    os.environ.setdefault("OPENAI_API_TYPE", "json")
