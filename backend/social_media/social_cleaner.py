
import json
import re
import hashlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

input_dir = ROOT / "data" / "processed" / "social_media"

files = [
    input_dir / "social_search_results.json",
    input_dir / "social_search_backup.json"
]

cleaned_posts = []
seen = set()

def detect_scheme(content):
    text = content.lower()

    schemes = {
        "PM-KISAN": ["pm-kisan", "pm kisan", "पीएम किसान"],
        "PMFBY": ["pmfby", "crop insurance", "फसल बीमा"],
        "MSP": ["msp", "minimum support price", "समर्थन मूल्य"],
        "Kisan Credit Card": ["kisan credit card", "kcc"],
        "Soil Health Card": ["soil health"],
        "PMKSY": ["pmksy", "irrigation", "सिंचाई"],
        "Agriculture Infrastructure": ["infrastructure"]
    }

    for scheme, keywords in schemes.items():
        if any(word in text for word in keywords):
            return scheme

    return "General Agriculture"


for file in files:

    if not file.exists():
        continue

    posts = json.loads(file.read_text(encoding="utf-8"))

    for post in posts:

        post_id = post.get("document_id", "")
        content = post.get("content", "")
        url = post.get("source_url", "")

        content = re.sub(r"\s+", " ", content).strip()

        if not post_id or not url or len(content) < 30:
            continue

        if post_id in seen:
            continue

        seen.add(post_id)

        post["content"] = content
        post["scheme"] = detect_scheme(
            post.get("title", "") + " " + content
        )

        post["content_hash"] = hashlib.sha256(
            content.encode("utf-8")
        ).hexdigest()

        post["verification_status"] = "unverified_snippet"
        post["evidence_type"] = "supporting_only"

        post["possibly_truncated"] = (
            "..." in content or "…" in content
        )

        cleaned_posts.append(post)


output_dir = ROOT / "data" / "final"
output_dir.mkdir(parents=True, exist_ok=True)

output_file = output_dir / "social_dataset.json"

output_file.write_text(
    json.dumps(cleaned_posts, indent=4, ensure_ascii=False),
    encoding="utf-8"
)

print("\n===== CLEANING REPORT =====")
print("Total cleaned posts:", len(cleaned_posts))
print("Duplicate post IDs removed")
print("Scheme categorization completed")
print("Data saved:", output_file)

print("\n===== SCHEME DISTRIBUTION =====")

counts = {}

for post in cleaned_posts:
    scheme = post["scheme"]
    counts[scheme] = counts.get(scheme, 0) + 1

for scheme, count in counts.items():
    print(scheme, ":", count)
