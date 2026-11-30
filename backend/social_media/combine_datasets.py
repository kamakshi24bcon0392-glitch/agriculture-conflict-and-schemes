
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

data_dir = ROOT / "data" / "final"

website_data = json.loads(
    (data_dir / "website_dataset.json")
    .read_text(encoding="utf-8")
)

social_data = json.loads(
    (data_dir / "social_dataset.json")
    .read_text(encoding="utf-8")
)

for record in website_data:
    record["evidence_type"] = "primary_source"

for record in social_data:
    record["evidence_type"] = "supporting_only"

combined_data = []
seen = set()

for record in website_data + social_data:

    doc_id = record.get("document_id")

    if not doc_id or doc_id in seen:
        continue

    seen.add(doc_id)
    combined_data.append(record)

output_file = data_dir / "combined_dataset.json"

output_file.write_text(
    json.dumps(
        combined_data,
        indent=4,
        ensure_ascii=False
    ),
    encoding="utf-8"
)

print("\n===== FINAL DATASET REPORT =====")
print("Website records:", len(website_data))
print("Social media records:", len(social_data))
print("Total unique records:", len(combined_data))
print("Data saved:", output_file)
