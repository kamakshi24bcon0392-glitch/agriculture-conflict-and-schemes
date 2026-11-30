
import json
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Agriculture Scheme Intelligence & Conflict Resolver",
    version="1.0.0"
)

# Allow the React frontend to connect.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = Path("data/processed")


@app.get("/")
def home():
    return {
        "message": "Agriculture Conflict Resolver API is running"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/analyze")
def analyze():
    claims_path = DATA_DIR / "extracted_claims.json"
    conflicts_path = DATA_DIR / "detected_conflicts.json"

    if not claims_path.exists() or not conflicts_path.exists():
        raise HTTPException(
            status_code=404,
            detail="Analysis files not found. Run the dataset processor first."
        )

    with claims_path.open("r", encoding="utf-8") as file:
        claims = json.load(file)

    with conflicts_path.open("r", encoding="utf-8") as file:
        conflicts = json.load(file)

    return {
        "status": "success",
        "total_documents": claims["total_documents"],
        "total_claims": claims["total_claims"],
        "total_potential_conflicts": conflicts[
            "total_potential_conflicts"
        ],
        "conflicts": conflicts["conflicts"]
    }


@app.get("/conflicts")
def get_conflicts():
    path = DATA_DIR / "detected_conflicts.json"

    if not path.exists():
        raise HTTPException(
            status_code=404,
            detail="Conflict data not found."
        )

    with path.open("r", encoding="utf-8") as file:
        return json.load(file)
