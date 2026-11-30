
import pytest
from pydantic import ValidationError

from agri_ai.schemas.document_metadata import DocumentMetadata


def test_valid_document_metadata():

    metadata = DocumentMetadata(
        document_id="DOC-001",
        document_name="PM-KISAN Guidelines.pdf",
        scheme_name="PM-KISAN",
        department="Ministry of Agriculture",
        state="Rajasthan",
        publication_date="2025-04-01",
        effective_date="2025-04-15",
        document_type="guideline",
        total_pages=25
    )

    assert metadata.document_id == "DOC-001"
    assert metadata.scheme_name == "PM-KISAN"
    assert metadata.total_pages == 25


def test_optional_metadata_can_be_missing():

    metadata = DocumentMetadata(
        document_id="DOC-002",
        document_name="Agriculture Notice.pdf",
        total_pages=5
    )

    assert metadata.scheme_name is None
    assert metadata.state is None
    assert metadata.effective_date is None


def test_invalid_document_type_is_rejected():

    with pytest.raises(ValidationError):

        DocumentMetadata(
            document_id="DOC-003",
            document_name="Test.pdf",
            document_type="unknown_type",
            total_pages=5
        )


def test_zero_pages_is_rejected():

    with pytest.raises(ValidationError):

        DocumentMetadata(
            document_id="DOC-004",
            document_name="Empty.pdf",
            total_pages=0
        )


def test_missing_document_id_is_rejected():

    with pytest.raises(ValidationError):

        DocumentMetadata(
            document_id="",
            document_name="Test.pdf",
            total_pages=5
        )
