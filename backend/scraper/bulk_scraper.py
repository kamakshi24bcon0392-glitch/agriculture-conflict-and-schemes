
import json
from pathlib import Path
from datetime import datetime, timezone
from scraper import scrape_website
from cleaner import clean_text

ROOT = Path(__file__).resolve().parents[2]

RAW_DIR = ROOT / "data" / "raw"
PROCESSED_DIR = ROOT / "data" / "processed"

RAW_DIR.mkdir(parents=True, exist_ok=True)
PROCESSED_DIR.mkdir(parents=True, exist_ok=True)

sources = {
    "pmfby_premium":
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2237736&lang=2&reg=48",

    "pmfby_overview":
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2304549&lang=1&reg=48",

    "pmfby_rules":
        "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2197713&lang=2&reg=48",

    "agriculture_infrastructure":
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2148521&lang=2&reg=48",

    "major_agriculture_schemes":
        "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2203203&lang=1&reg=1",

    "soil_health_card":
        "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=154580&lang=1&reg=1"
}

for name, url in sources.items():

    print(f"\nScraping: {name}")

    try:
        title, content = scrape_website(url)

        if not content or len(content) < 300:
            print("Insufficient content:", name)
            continue

        # Save raw text
        raw_file = RAW_DIR / f"{name}.txt"
        raw_file.write_text(content, encoding="utf-8")

        # Clean text
        cleaned = clean_text(content)

        # Save cleaned text
        clean_file = PROCESSED_DIR / f"{name}_clean.txt"
        clean_file.write_text(cleaned, encoding="utf-8")

        # Store document with source information
        record = {
            "document_id": name,
            "title": title,
            "source_url": url,
            "source": "Press Information Bureau",
            "retrieved_at": datetime.now(timezone.utc).isoformat(),
            "verification_status": "pending_review",
            "content": cleaned
        }

        json_file = PROCESSED_DIR / f"{name}.json"

        json_file.write_text(
            json.dumps(record, indent=4, ensure_ascii=False),
            encoding="utf-8"
        )

        print("Successfully saved:", name)

    except Exception as error:
        print("Failed:", name, type(error).__name__)

print("\nAll sources processed!")
