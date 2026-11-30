
import os
import json
import requests
import re
from pathlib import Path
from dotenv import load_dotenv
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parents[2]

load_dotenv(ROOT / "backend" / ".env")

API_KEY = os.getenv("SCRAPINGDOG_API_KEY")
API_URL = "https://api.scrapingdog.com/google"

if not API_KEY:
    raise ValueError("API key not found")

queries = [
    "site:x.com/AgriGoI/status PM Kisan",
    "site:x.com/AgriGoI/status crop insurance",
    "site:x.com/AgriGoI/status MSP",
    "site:x.com/AgriGoI/status farmer schemes",
    "site:x.com/PIB_India/status agriculture",
    "site:x.com/AgriGoI/status fake news",
    "site:x.com/AgriGoI/status misinformation",
    "site:x.com/AgriGoI/status Kisan Credit Card",
    "site:x.com/AgriGoI/status Soil Health Card",
    "site:x.com/AgriGoI/status irrigation scheme",
    "site:x.com/AgriGoI/status PMFBY premium",
    "site:x.com/AgriGoI/status subsidy",
    "site:x.com/AgriGoI/status eligibility",
    "site:x.com/PIB_India/status PM Kisan",
    "site:x.com/PIB_India/status agriculture subsidy",
    "site:x.com/AgriGoI/status farmer advisory",
    "site:x.com/AgriGoI/status clarification",
    "site:x.com/AgriGoI/status misleading claims"
]

posts = []
seen = set()

for query in queries:

    print("\nSearching:", query)

    params = {
        "api_key": API_KEY,
        "query": query,
        "country": "in",
        "language": "en",
        "advance_search": "false"
    }

    try:
        response = requests.get(
            API_URL,
            params=params,
            timeout=60
        )

        print("Status Code:", response.status_code)

        if response.status_code != 200:
            continue

        data = response.json()

        for item in data.get("organic_results", []):

            link = item.get("link", "").split("?")[0]

            match = re.fullmatch(
                r"https://(?:www\.)?(?:x|twitter)\.com/"
                r"(AgriGoI|PIB_India)/status/(\d+)/?",
                link,
                re.IGNORECASE
            )

            if not match:
                continue

            account, post_id = match.groups()

            if post_id in seen:
                continue

            content = item.get("snippet", "").strip()

            if not content:
                continue

            seen.add(post_id)

            posts.append({
                "document_id": f"x_{post_id}",
                "title": item.get("title", ""),
                "source_type": "social_media_search_snippet",
                "source_name": account,
                "source_url": link,
                "content": content,
                "published_date": None,
                "retrieved_at": datetime.now(
                    timezone.utc
                ).isoformat(),
                "verification_status": "unverified_snippet"
            })

        print("Total unique results:", len(posts))

    except (requests.RequestException, ValueError) as error:
        print("Error:", type(error).__name__)

output_dir = ROOT / "data" / "processed" / "social_media"
output_dir.mkdir(parents=True, exist_ok=True)

output_file = output_dir / "social_search_results.json"

output_file.write_text(
    json.dumps(posts, indent=4, ensure_ascii=False),
    encoding="utf-8"
)

print("\n===== FINAL REPORT =====")
print("Total unique results:", len(posts))
print("Data saved:", output_file)
