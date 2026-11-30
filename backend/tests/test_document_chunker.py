
import pytest

from agri_ai.services.document_chunker import (
    clean_text,
    chunk_document
)


def test_clean_text_removes_extra_whitespace():

    text = "  Agriculture   Scheme\n\n\n  Subsidy  "

    result = clean_text(text)

    assert result == "Agriculture Scheme\n\nSubsidy"


def test_chunk_document_preserves_page_numbers():

    document = {
        "document_name": "agriculture_scheme.pdf",
        "pages": [
            {
                "page_number": 1,
                "text": "A" * 2500
            },
            {
                "page_number": 2,
                "text": "B" * 500
            }
        ]
    }

    chunks = chunk_document(
        document,
        chunk_size=1000,
        overlap=150
    )

    assert len(chunks) == 4

    assert chunks[0]["page_number"] == 1
    assert chunks[-1]["page_number"] == 2


def test_chunk_size_is_respected():

    document = {
        "document_name": "test.pdf",
        "pages": [
            {
                "page_number": 1,
                "text": "Agriculture " * 200
            }
        ]
    }

    chunks = chunk_document(
        document,
        chunk_size=500,
        overlap=100
    )

    assert all(len(chunk["text"]) <= 500 for chunk in chunks)


def test_invalid_overlap_raises_error():

    document = {
        "document_name": "test.pdf",
        "pages": []
    }

    with pytest.raises(ValueError):
        chunk_document(
            document,
            chunk_size=100,
            overlap=100
        )
