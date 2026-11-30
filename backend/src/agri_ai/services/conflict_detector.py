
from itertools import combinations


def detect_conflicts(claims: list[dict]) -> list[dict]:
    """
    Detect potential conflicts between claims from
    different documents.

    Only compare claims with matching scheme names,
    categories, attributes and units.
    """

    conflicts = []

    # Ignore claims without a reliable scheme identifier.
    usable_claims = [
        claim for claim in claims
        if claim.get("scheme_name")
        and claim.get("category")
        and claim.get("attribute")
        and claim.get("value")
    ]

    for first, second in combinations(usable_claims, 2):

        # Never compare a document against itself.
        if first.get("document_id") == second.get("document_id"):
            continue

        # Compare only matching scheme and claim attributes.
        if (
            first.get("scheme_name", "").strip().lower()
            != second.get("scheme_name", "").strip().lower()
        ):
            continue

        if first.get("category") != second.get("category"):
            continue

        if first.get("attribute") != second.get("attribute"):
            continue

        if first.get("unit") != second.get("unit"):
            continue

        value_one = str(first["value"]).strip().lower()
        value_two = str(second["value"]).strip().lower()

        if value_one == value_two:
            continue

        conflicts.append({
            "conflict_id": f"CONFLICT-{len(conflicts) + 1:04d}",
            "status": "potential_conflict",
            "scheme_name": first.get("scheme_name"),
            "category": first.get("category"),
            "attribute": first.get("attribute"),

            "claim_one": {
                "value": first["value"],
                "source": first.get("source_name"),
                "source_type": first.get("source_type"),
                "source_url": first.get("source_url"),
                "evidence": first.get("evidence_text"),
                "document_id": first.get("document_id")
            },

            "claim_two": {
                "value": second["value"],
                "source": second.get("source_name"),
                "source_type": second.get("source_type"),
                "source_url": second.get("source_url"),
                "evidence": second.get("evidence_text"),
                "document_id": second.get("document_id")
            },

            "explanation": (
                "Different values were found for the same "
                "scheme and attribute. Check beneficiary "
                "conditions, effective dates and official "
                "scheme documents before confirming a conflict."
            )
        })

    return conflicts
