
import os
import requests
from pathlib import Path
from dotenv import load_dotenv
from bs4 import BeautifulSoup
from cleaner import clean_text

# Load API key
load_dotenv(Path(__file__).resolve().parents[1] / ".env")

API_KEY = os.getenv("SCRAPINGDOG_API_KEY")
API_URL = "https://api.scrapingdog.com/scrape"


def scrape_website(target_url):

    if not API_KEY:
        raise ValueError("ScrapingDog API key not found!")

    params = {
        "api_key": API_KEY,
        "url": target_url,
        "dynamic": "true",
        "wait": "5000"
    }

    print("Connecting to ScrapingDog...")

    response = requests.get(API_URL, params=params, timeout=60)

    print("Status Code:", response.status_code)

    if response.status_code != 200:
        print("ScrapingDog error:", response.text)
        return None, None

    if "403 Forbidden" in response.text:
        raise Exception("Target website blocked the scraping request.")

    soup = BeautifulSoup(response.text, "html.parser")

    for tag in soup(["script", "style", "noscript"]):
        tag.decompose()

    title = soup.title.get_text(strip=True) if soup.title else "No title"
    content = soup.get_text(separator=" ", strip=True)

    return title, content


if __name__ == "__main__":

    target_url = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2292460&lang=1&reg=48"

    try:
        title, content = scrape_website(target_url)

        if content is None:
            raise Exception("No content extracted.")

        # Save original extracted data
        root_dir = Path(__file__).resolve().parents[2]

        raw_dir = root_dir / "data" / "raw"
        raw_dir.mkdir(parents=True, exist_ok=True)

        raw_file = raw_dir / "pib_pm_kisan_2292460.txt"
        raw_file.write_text(content, encoding="utf-8")

        # Clean extracted data
        cleaned_content = clean_text(content)

        processed_dir = root_dir / "data" / "processed"
        processed_dir.mkdir(parents=True, exist_ok=True)

        cleaned_file = processed_dir / "pib_pm_kisan_2292460_clean.txt"
        cleaned_file.write_text(cleaned_content, encoding="utf-8")

        print("\nTitle:", title)
        print("\nOriginal data saved:", raw_file)
        print("Cleaned data saved:", cleaned_file)
        print("\nCleaned content preview:\n")
        print(cleaned_content[:2000])

    except requests.RequestException as error:
        print("Request error:", error)

    except Exception as error:
        print("Error:", error)
