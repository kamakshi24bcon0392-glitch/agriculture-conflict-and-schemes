
import pytest
from pydantic import ValidationError

from agri_ai.schemas.claim import Claim


def test_valid_claim():

    claim = Claim(
        claim_id="CLAIM-001",
        document_id="DOC-001",
        scheme_name="Agriculture Machinery Subsidy",
        subject="Small and marginal farmers",
        attribute="Machinery subsidy",
        value="50",
        unit="percentage",
        beneficiary="Small and marginal farmers",
        state="Rajasthan",
        evidence_text=(
            "Eligible farmers receive a 50% subsidy "
            "on approved agricultural machinery."
        ),
        page_number=3
    )

    assert claim.claim_id == "CLAIM-001"
    assert claim.value == "50"
    assert claim.page_number == 3


def test_optional_fields_can_be_missing():

    claim = Claim(
        claim_id="CLAIM-002",
        document_id="DOC-002",
        subject="Farmers",
        attribute="Financial assistance",
        value="10000",
        evidence_text="Farmers receive financial assistance.",
        page_number=2
    )

    assert claim.scheme_name is None
    assert claim.unit is None
    assert claim.state is None


def test_empty_claim_value_is_rejected():

    with pytest.raises(ValidationError):

        Claim(
            claim_id="CLAIM-003",
            document_id="DOC-003",
            subject="Farmers",
            attribute="Subsidy",
            value="",
            evidence_text="Sample evidence.",
            page_number=1
        )


def test_invalid_page_number_is_rejected():

    with pytest.raises(ValidationError):

        Claim(
            claim_id="CLAIM-004",
            document_id="DOC-004",
            subject="Farmers",
            attribute="Subsidy",
            value="50",
            evidence_text="Sample evidence.",
            page_number=0
        )


def test_missing_evidence_is_rejected():

    with pytest.raises(ValidationError):

        Claim(
            claim_id="CLAIM-005",
            document_id="DOC-005",
            subject="Farmers",
            attribute="Subsidy",
            value="50",
            page_number=1
        )
