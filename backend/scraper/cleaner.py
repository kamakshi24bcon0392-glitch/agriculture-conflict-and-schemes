

import re

def clean_text(text):
    # Remove unnecessary navigation text
    unwanted_phrases = [
        "Skip to Content",
        "Accessibility",
        "Screen Reader",
        "Skip to main content"
    ]

    for phrase in unwanted_phrases:
        text = text.replace(phrase, "")

    # Remove extra spaces and blank lines
    text = re.sub(r"\s+", " ", text)

    return text.strip()
   