
import pytest

from agri_ai.services.claim_extractor import (
    extract_claims_from_chunk
)


def test_extract_percentage_subsidy():

    chunk = {
        "page_number": 3,
        "text": (
            "Eligible farmers will receive a 50% subsidy "
            "on approved agricultural machinery."
        )
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-001"
    )

    assert len(claims) == 1
    assert claims[0].value == "50"
    assert claims[0].unit == "percentage"


def test_extract_subsidy_with_percent_word():

    chunk = {
        "page_number": 2,
        "text": "Farmers receive a 40 percent subsidy."
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-002"
    )

    assert len(claims) == 1
    assert claims[0].value == "40"


def test_ignore_sentence_without_subsidy():

    chunk = {
        "page_number": 1,
        "text": "Farmers must submit applications before June."
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-003"
    )

    assert claims == []


def test_empty_chunk_returns_no_claims():

    chunk = {
        "page_number": 1,
        "text": ""
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-004"
    )

    assert claims == []


def test_claim_preserves_evidence_and_page():

    sentence = (
        "Eligible farmers receive a 60% subsidy "
        "on approved machinery."
    )

    chunk = {
        "page_number": 5,
        "text": sentence
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-005",
        scheme_name="Machinery Scheme",
        state="Rajasthan"
    )

    assert claims[0].evidence_text == sentence
    assert claims[0].page_number == 5
    assert claims[0].scheme_name == "Machinery Scheme"
    assert claims[0].state == "Rajasthan"


def test_invalid_page_number_raises_error():

    chunk = {
        "page_number": 0,
        "text": "Farmers receive a 50% subsidy."
    }

    with pytest.raises(ValueError):

        extract_claims_from_chunk(
            chunk,
            document_id="DOC-006"
        )

def test_extract_financial_assistance():

    chunk = {
        "page_number": 2,
        "text": "Farmers receive financial assistance of Rs. 10,000."
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-007"
    )

    assert len(claims) == 1
    assert claims[0].category == "financial_assistance"
    assert claims[0].value == "10000"
    assert claims[0].unit == "INR"


def test_extract_eligibility():

    chunk = {
        "page_number": 4,
        "text": "Only small farmers are eligible for this scheme."
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-008"
    )

    assert len(claims) == 1
    assert claims[0].category == "eligibility"


def test_extract_application_deadline():

    chunk = {
        "page_number": 5,
        "text": "The last date to apply is 30/06/2026."
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-009"
    )

    assert len(claims) == 1
    assert claims[0].category == "deadline"
    assert claims[0].value == "30/06/2026"


def test_extract_land_quantity_limit():

    chunk = {
        "page_number": 6,
        "text": "Farmers owning up to 2 hectares can apply."
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-010"
    )

    assert len(claims) == 1
    assert claims[0].category == "quantity_limit"
    assert claims[0].value == "2"


def test_extract_benefit_duration():

    chunk = {
        "page_number": 7,
        "text": "The benefit will remain available for 5 years."
    }

    claims = extract_claims_from_chunk(
        chunk,
        document_id="DOC-011"
    )

    assert len(claims) == 1
    assert claims[0].category == "duration"
    assert claims[0].value == "5"

def test_extract_financial_assistance():

    chunk = {
        "page_number": 2,
        "text": "Farmers receive financial assistance of Rs. 10,000."
    }

    claims = extract_claims_from_chunk(chunk, "DOC-007")

    assert len(claims) == 1
    assert claims[0].category == "financial_assistance"
    assert claims[0].value == "10000"
    assert claims[0].unit == "INR"


def test_extract_eligibility():

    chunk = {
        "page_number": 4,
        "text": "Only small farmers are eligible for this scheme."
    }

    claims = extract_claims_from_chunk(chunk, "DOC-008")

    assert len(claims) == 1
    assert claims[0].category == "eligibility"


def test_extract_application_deadline():

    chunk = {
        "page_number": 5,
        "text": "The last date to apply is 30/06/2026."
    }

    claims = extract_claims_from_chunk(chunk, "DOC-009")

    assert len(claims) == 1
    assert claims[0].category == "deadline"
    assert claims[0].value == "30/06/2026"


def test_extract_land_quantity_limit():

    chunk = {
        "page_number": 6,
        "text": "Farmers owning up to 2 hectares can apply."
    }

    claims = extract_claims_from_chunk(chunk, "DOC-010")

    assert len(claims) == 1
    assert claims[0].category == "quantity_limit"
    assert claims[0].value == "2"


def test_extract_benefit_duration():

    chunk = {
        "page_number": 7,
        "text": "The benefit will remain available for 5 years."
    }

    claims = extract_claims_from_chunk(chunk, "DOC-011")

    assert len(claims) == 1
    assert claims[0].category == "duration"
    assert claims[0].value == "5"
