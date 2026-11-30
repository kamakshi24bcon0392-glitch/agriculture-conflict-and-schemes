
from pathlib import Path
import pymupdf


def extract_pdf_text(file_path: str) -> dict:
    """
    Extract text from a PDF document page by page.

    Args:
        file_path: Location of the PDF document.

    Returns:
        Dictionary containing document information and page text.
    """

    pdf_path = Path(file_path)

    # Check whether the file exists
    if not pdf_path.exists():
        raise FileNotFoundError(
            f"PDF file not found: {pdf_path}"
        )

    # Check whether the file is a PDF
    if pdf_path.suffix.lower() != ".pdf":
        raise ValueError("Only PDF files are supported.")

    pages = []

    # Open the PDF document
    with pymupdf.open(pdf_path) as document:

        # Extract text from each page
        for page_number, page in enumerate(document, start=1):

            extracted_text = page.get_text("text")

            pages.append({
                "page_number": page_number,
                "text": extracted_text.strip()
            })

        # Prepare structured output
        result = {
            "document_name": pdf_path.name,
            "total_pages": len(document),
            "pages": pages,
            "total_characters": sum(
                len(page["text"]) for page in pages
            )
        }

    return result
