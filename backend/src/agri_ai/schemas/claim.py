
from pydantic import BaseModel, Field


class Claim(BaseModel):
    """
    Represents one factual claim extracted
    from a government agriculture document.
    """

    claim_id: str = Field(min_length=1)

    document_id: str = Field(min_length=1)

    scheme_name: str | None = None

    subject: str = Field(min_length=1)

    attribute: str = Field(min_length=1)
    category: str = "general"

    value: str = Field(min_length=1)

    unit: str | None = None

    beneficiary: str | None = None

    state: str | None = None

    evidence_text: str = Field(min_length=1)

    page_number: int = Field(ge=1)
