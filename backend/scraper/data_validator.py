
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT / "data" / "processed"

files = sorted(DATA_DIR.glob("*.json"))

passed = 0
failed = 0

for file in files:
    print(f"\nChecking: {file.name}")

    try:
        data = json.loads(file.read_text(encoding="utf-8"))

        content = data.get("content", "")

        source = data.get("source_url") or data.get(
            "source", {}
        )

        if isinstance(source, dict):
            source = source.get("url", "")

        issues = []

        if len(content) < 300:
            issues.append("Missing or insufficient content")

        if not source:
            issues.append("Missing source URL")

        for phrase in [
            "403 forbidden",
            "access denied",
            "page not found",
            "captcha"
        ]:
            if phrase in content.lower():
                issues.append(f"Possible error page: {phrase}")

        if issues:
            failed += 1
            print("WARNING:", ", ".join(issues))
        else:
            passed += 1
            print("PASSED")
            print("Characters:", len(content))

    except Exception as error:
        failed += 1
        print("ERROR:", error)

print("\n===== VALIDATION REPORT =====")
print("Total documents:", len(files))
print("Passed:", passed)
print("Need improvement:", failed)
