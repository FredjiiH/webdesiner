import json
from pathlib import Path
from typing import List

ROOT = Path(__file__).resolve().parents[1]
DOCS_DIR = ROOT / "docs"
HTML_DIR = ROOT / "data" / "html"
OUTPUT = Path(__file__).resolve().parent / "data" / "knowledge.json"


def _read_files(paths: List[Path]) -> List[dict]:
    records = []
    for path in paths:
        text = path.read_text(encoding="utf-8", errors="ignore")
        records.append({
            "id": path.name,
            "source": str(path.relative_to(ROOT)),
            "content": text,
        })
    return records


def main() -> None:
    docs = _read_files(sorted(DOCS_DIR.glob("*.md")))
    html = _read_files(sorted(HTML_DIR.glob("*.html")))

    payload = {
        "docs_count": len(docs),
        "html_count": len(html),
        "records": docs + html,
    }

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Wrote {len(payload['records'])} knowledge records to {OUTPUT}")


if __name__ == "__main__":
    main()
