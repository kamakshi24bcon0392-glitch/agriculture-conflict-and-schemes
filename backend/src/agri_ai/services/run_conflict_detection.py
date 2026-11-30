
import json

from agri_ai.services.conflict_detector import detect_conflicts


INPUT_FILE = "data/processed/extracted_claims.json"
OUTPUT_FILE = "data/processed/detected_conflicts.json"


def main():
    with open(INPUT_FILE, "r", encoding="utf-8") as file:
        data = json.load(file)

    conflicts = detect_conflicts(data["claims"])

    result = {
        "total_claims": data["total_claims"],
        "total_potential_conflicts": len(conflicts),
        "conflicts": conflicts
    }

    with open(OUTPUT_FILE, "w", encoding="utf-8") as file:
        json.dump(result, file, indent=2, ensure_ascii=False)

    print("Claims compared:", data["total_claims"])
    print("Potential conflicts:", len(conflicts))
    print("Saved:", OUTPUT_FILE)


if __name__ == "__main__":
    main()
