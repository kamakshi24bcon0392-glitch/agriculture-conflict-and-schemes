
import os
import json
import requests
from pathlib import Path
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[2]

load_dotenv(ROOT / "backend" / ".env")

API_KEY = os.getenv("SCRAPINGDOG_API_KEY")
API_URL = "https://api.scrapingdog.com/twitter/"

if not API_KEY:
    raise ValueError("API key not found")

post_url = input("Enter government X post URL: ").strip()
post_url = post_url.split("?")[0]
params = {
    "api_key": API_KEY,
    "parsed": "true",
    "url": post_url
}

print("Collecting social media data...")

try:
    response = requests.get(
        API_URL,
        params=params,
        timeout=60
    )

    print("Status Code:", response.status_code)

    if response.status_code == 200:

        data = response.json()

        output_dir = ROOT / "data" / "raw" / "social_media"
        output_dir.mkdir(parents=True, exist_ok=True)

        output_file = output_dir / "first_post.json"

        output_file.write_text(
            json.dumps(data, indent=4, ensure_ascii=False),
            encoding="utf-8"
        )

        print(json.dumps(data, indent=4, ensure_ascii=False))
        print("\nSocial media data saved successfully!")

    else:
        
        print("Failed to collect post.")
        print("Error details:", response.text.replace(API_KEY, "[REDACTED]"))

except requests.RequestException as error:
    print("Request failed:", type(error).__name__)

except ValueError:
    print("Invalid JSON response")
