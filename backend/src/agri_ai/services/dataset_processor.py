
import json
from pathlib import Path

from agri_ai.services.claim_extractor import extract_claims_from_chunk


DATASET_PATH = Path("data/final/combined_dataset.json")

SCHEME_NAMES = [
    "Pradhan Mantri Kisan Samman Nidhi",
    "PM-KISAN",
    "Pradhan Mantri Fasal Bima Yojana",
    "PMFBY",
    "Kisan Credit Card",
    "KCC",
    "Agriculture Infrastructure Fund",
    "AIF",
    "Pradhan Mantri Krishi Sinchayee Yojana",
    "PMKSY",
    "Soil Health Card",
    "Rashtriya Krishi Vikas Yojana",
    "RKVY",
    "Agriculture Marketing Infrastructure",
    "AMI",
    "Sub-Mission on Agricultural Mechanization",
    "SMAM",
]


def identify_scheme(text):
    """Find a known scheme explicitly mentioned in the evidence."""

    text_lower = text.lower()

    matches = [
        name for name in SCHEME_NAMES
        if name.lower() in text_lower
    ]

    if not matches:
        return None

    # Prefer the longest matching scheme name.
    return max(matches, key=len)


def load_dataset():
    with DATASET_PATH.open("r", encoding="utf-8") as file:
        return json.load(file)


def process_dataset():
    documents = load_dataset()

    all_claims = []
    source_counts = {}

    for document in documents:
        source_type = document.get("source_type", "unknown")
        source_counts[source_type] = (
            source_counts.get(source_type, 0) + 1
        )

        content = document.get("content", "")

        if not isinstance(content, str) or not content.strip():
            continue

        claims = extract_claims_from_chunk(
            chunk={
                "text": content,
                "page_number": 1
            },
            document_id=document["document_id"],
            scheme_name=None,
        )

        for claim in claims:
            claim_data = claim.model_dump()

            # Identify the scheme from the actual claim evidence.
            claim_data["scheme_name"] = identify_scheme(
                claim_data["evidence_text"]
            )

            claim_data["source_url"] = document.get("source_url")
            claim_data["source_name"] = document.get("source_name")
            claim_data["source_type"] = source_type
            claim_data["verification_status"] = document.get(
                "verification_status"
            )

            all_claims.append(claim_data)

    return {
        "total_documents": len(documents),
        "source_counts": source_counts,
        "total_claims": len(all_claims),
        "claims": all_claims
    }


if __name__ == "__main__":
    result = process_dataset()

    output_path = Path("data/processed/extracted_claims.json")
    output_path.parent.mkdir(parents=True, exist_ok=True)

    with output_path.open("w", encoding="utf-8") as file:
        json.dump(result, file, indent=2, ensure_ascii=False)

    print("Documents:", result["total_documents"])
    print("Source breakdown:", result["source_counts"])
    print("Extracted claims:", result["total_claims"])
    print(
        "Claims with identified schemes:",
        sum(bool(c["scheme_name"]) for c in result["claims"])
    )
    print("Saved to:", output_path)
