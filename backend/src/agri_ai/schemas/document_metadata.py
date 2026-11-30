
from datetime import date
from typing import Literal

from pydantic import BaseModel, Field, HttpUrl


class DocumentMetadata(BaseModel):
    """
    Structured metadata for a government agriculture document.
    """

    document_id: str = Field(min_length=1)

    document_name: str = Field(min_length=1)

    scheme_name: str | None = None

    department: str | None = None

    state: str | None = None

    source_url: HttpUrl | None = None

    publication_date: date | None = None

    effective_date: date | None = None

    document_type: Literal[
        "guideline",
        "notification",
        "scheme_page",
        "application_portal",
        "advisory",
        "other"
    ] = "other"

    total_pages: int = Field(ge=1)
