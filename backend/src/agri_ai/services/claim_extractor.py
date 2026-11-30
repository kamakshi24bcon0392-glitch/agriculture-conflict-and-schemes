
import re
from uuid import uuid4

from agri_ai.schemas.claim import Claim


CLAIM_PATTERNS = {
    "subsidy": re.compile(
        r"\bsubsidy\b",
        re.IGNORECASE
    ),
    "financial_assistance": re.compile(
        r"\b(assistance|financial support|grant)\b",
        re.IGNORECASE
    ),
    "eligibility": re.compile(
        r"\b(eligible|eligibility|qualify|qualifies)\b",
        re.IGNORECASE
    ),
    "deadline": re.compile(
        r"\b(deadline|last date|apply before|submit by|applications close)\b",
        re.IGNORECASE
    ),
    "quantity_limit": re.compile(
        r"\b(hectares?|acres?)\b",
        re.IGNORECASE
    ),
    "duration": re.compile(
        r"\b(years?|months?)\b",
        re.IGNORECASE
    )
}


def split_sentences(text: str) -> list[str]:
    """Split text into sentences while protecting Rs. abbreviations."""

    protected_text = re.sub(
        r"\bRs\.",
        "Rs<DOT>",
        text,
        flags=re.IGNORECASE
    )

    sentences = re.split(
        r"(?<=[.!?])\s+",
        protected_text
    )

    return [
        sentence.replace("Rs<DOT>", "Rs.")
        .strip()
        for sentence in sentences
        if sentence.strip()
    ]


def identify_claim(sentence: str) -> dict | None:
    """Identify a supported claim category and extract its value."""

    # 1. Subsidy percentage
    percentage = re.search(
        r"(\d+(?:\.\d+)?)\s*(%|percent)",
        sentence,
        re.IGNORECASE
    )

    if CLAIM_PATTERNS["subsidy"].search(sentence) and percentage:
        return {
            "category": "subsidy",
            "attribute": "Subsidy",
            "value": percentage.group(1),
            "unit": "percentage"
        }

    # 2. Financial assistance
    amount = re.search(
        r"(?:₹|Rs\.?|INR)\s*([\d,]+(?:\.\d+)?)"
        r"|([\d,]+(?:\.\d+)?)\s*rupees?",
        sentence,
        re.IGNORECASE
    )

    if (
        CLAIM_PATTERNS["financial_assistance"].search(sentence)
        and amount
    ):
        value = amount.group(1) or amount.group(2)

        return {
            "category": "financial_assistance",
            "attribute": "Financial assistance",
            "value": value.replace(",", ""),
            "unit": "INR"
        }

    # 3. Eligibility
    if CLAIM_PATTERNS["eligibility"].search(sentence):
        value = sentence.strip()

        if value:
            return {
                "category": "eligibility",
                "attribute": "Eligibility criteria",
                "value": value,
                "unit": None
            }

    # 4. Application deadline
    deadline_date = re.search(
        r"\b(\d{1,2}[/-]\d{1,2}[/-]\d{4})\b",
        sentence
    )

    if (
        CLAIM_PATTERNS["deadline"].search(sentence)
        and deadline_date
    ):
        return {
            "category": "deadline",
            "attribute": "Application deadline",
            "value": deadline_date.group(1),
            "unit": "date"
        }

    # 5. Land area
    quantity = re.search(
        r"(\d+(?:\.\d+)?)\s*(hectares?|acres?)",
        sentence,
        re.IGNORECASE
    )

    if quantity:
        return {
            "category": "quantity_limit",
            "attribute": "Land area",
            "value": quantity.group(1),
            "unit": quantity.group(2).lower()
        }

    # 6. Benefit duration
    duration = re.search(
        r"(\d+)\s*(years?|months?)",
        sentence,
        re.IGNORECASE
    )

    if duration:
        return {
            "category": "duration",
            "attribute": "Benefit duration",
            "value": duration.group(1),
            "unit": duration.group(2).lower()
        }

    return None


def extract_claims_from_chunk(
    chunk: dict,
    document_id: str,
    scheme_name: str | None = None,
    state: str | None = None
) -> list[Claim]:
    """Extract validated claims from a document chunk."""

    text = chunk.get("text", "")
    page_number = chunk.get("page_number")

    if not isinstance(text, str):
        raise ValueError("Chunk text must be a string.")

    if not text.strip():
        return []

    if (
        not isinstance(page_number, int)
        or isinstance(page_number, bool)
        or page_number < 1
    ):
        raise ValueError("A valid page number is required.")

    if not isinstance(document_id, str) or not document_id.strip():
        raise ValueError("A valid document ID is required.")

    claims = []

    for sentence in split_sentences(text):
        identified = identify_claim(sentence)

        if identified is None:
            continue

        # Prevent empty values from reaching Pydantic.
        extracted_value = str(
            identified.get("value") or ""
        ).strip()

        if not extracted_value:
            continue

        claim = Claim(
            claim_id=f"CLAIM-{uuid4().hex[:10]}",
            document_id=document_id,
            scheme_name=scheme_name,
            category=identified["category"],
            subject="Farmers",
            attribute=identified["attribute"],
            value=extracted_value,
            unit=identified["unit"],
            beneficiary=None,
            state=state,
            evidence_text=sentence,
            page_number=page_number
        )

        claims.append(claim)

    return claims
