
import re



def clean_text(text: str) -> str:
    """
    Clean extracted document text while preserving paragraphs.
    """

    if not text:
        return ""

    # Normalize line endings
    text = text.replace("\r\n", "\n").replace("\r", "\n")

    # Remove unwanted control characters
    text = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", text)

    # Remove extra spaces and tabs
    text = re.sub(r"[ \t]+", " ", text)

    # Remove leading and trailing spaces on every line
    text = re.sub(r"(?m)^[ \t]+|[ \t]+$", "", text)

    # Normalize excessive blank lines
    text = re.sub(r"\n{3,}", "\n\n", text)

    return text.strip()



def chunk_document(
    extracted_document: dict,
    chunk_size: int = 1000,
    overlap: int = 150
) -> list[dict]:
    """
    Divide an extracted document into smaller text chunks.

    Each chunk retains its original document and page reference.
    """

    if chunk_size <= 0:
        raise ValueError("Chunk size must be greater than zero.")

    if overlap < 0 or overlap >= chunk_size:
        raise ValueError(
            "Overlap must be non-negative and smaller than chunk size."
        )

    document_name = extracted_document["document_name"]
    pages = extracted_document["pages"]

    chunks = []
    chunk_index = 0

    for page in pages:

        page_number = page["page_number"]
        text = clean_text(page["text"])

        if not text:
            continue

        start = 0

        while start < len(text):

            end = min(start + chunk_size, len(text))

            chunk_text = text[start:end].strip()

            if chunk_text:
                chunks.append({
                    "document_name": document_name,
                    "page_number": page_number,
                    "chunk_index": chunk_index,
                    "text": chunk_text
                })

                chunk_index += 1

            if end == len(text):
                break

            start = end - overlap

    return chunks
