
import json
import re
import hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

DATA_DIR = ROOT / "data" / "processed"
FINAL_DIR = ROOT / "data" / "final"

FINAL_DIR.mkdir(parents=True, exist_ok=True)

documents = []
seen_hashes = set()

for file in sorted(DATA_DIR.glob("*.json")):

    data = json.loads(file.read_text(encoding="utf-8"))

    content = data.get("content", "")
    content = re.sub(r"\s+", " ", content).strip()

    # Check for identical documents
    content_hash = hashlib.sha256(
        content.encode("utf-8")
    ).hexdigest()

    if content_hash in seen_hashes:
        print("Duplicate skipped:", file.name)
        continue

    seen_hashes.add(content_hash)

    # Common JSON structure
    record = {
        "document_id": file.stem,
        "title": data.get("title", file.stem),
        "source_type": "government_website",
        "source_name": "Press Information Bureau",
        "source_url": data.get("source_url"),
        "retrieved_at": data.get("retrieved_at"),
        "content": content,
        "content_hash": content_hash,
        "verification_status": "pending_review"
    }

    documents.append(record)

    print("Standardized:", file.name)

output = FINAL_DIR / "website_dataset.json"

output.write_text(
    json.dumps(documents, indent=4, ensure_ascii=False),
    encoding="utf-8"
)

print("\n===== FINAL REPORT =====")
print("Total unique documents:", len(documents))
print("Dataset saved:", output)
