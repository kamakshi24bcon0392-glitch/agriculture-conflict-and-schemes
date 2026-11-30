
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT / "data" / "processed"

json_file = DATA_DIR / "pm_kisan.json"
text_file = DATA_DIR / "pib_pm_kisan_2292460_clean.txt"

data = json.loads(json_file.read_text(encoding="utf-8"))

# Add missing fields
data["document_id"] = "pm_kisan"
data["title"] = "PM-KISAN Scheme"
data["source_url"] = (
    "https://www.pib.gov.in/PressReleasePage.aspx"
    "?PRID=2292460&lang=1&reg=48"
)

data["content"] = text_file.read_text(encoding="utf-8")
data["verification_status"] = "pending_review"

# Save updated JSON
json_file.write_text(
    json.dumps(data, indent=4, ensure_ascii=False),
    encoding="utf-8"
)

print("PM-KISAN JSON fixed successfully!")
