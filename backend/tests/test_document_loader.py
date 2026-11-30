
import pytest
import pymupdf

from agri_ai.services.document_loader import extract_pdf_text


def test_missing_pdf_raises_error():
    with pytest.raises(FileNotFoundError):
        extract_pdf_text("missing_document.pdf")


def test_non_pdf_file_raises_error(tmp_path):
    file_path = tmp_path / "document.txt"
    file_path.write_text("Sample text")

    with pytest.raises(ValueError):
        extract_pdf_text(str(file_path))


def test_successful_pdf_extraction(tmp_path):
    # Create a sample PDF
    pdf_path = tmp_path / "sample_agriculture.pdf"

    document = pymupdf.open()
    page = document.new_page()

    page.insert_text(
        (72, 72),
        "Agricultural machinery subsidy is 50 percent."
    )

    document.save(pdf_path)
    document.close()

    # Extract its text
    result = extract_pdf_text(str(pdf_path))

    # Verify the output
    assert result["document_name"] == "sample_agriculture.pdf"
    assert result["total_pages"] == 1
    assert result["total_characters"] > 0

    assert "50 percent" in result["pages"][0]["text"]
    assert result["pages"][0]["page_number"] == 1
