#!/usr/bin/env python3
"""Generate web/data/study.json for speech-information-rate-39-bits-ceiling."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "speech-39-v1",
  "langs": [
    {
      "id": "vi",
      "label": "Vietnamese",
      "rate": 5.3,
      "bits_syl": 8.0,
      "note": "Tonal dense syllables"
    },
    {
      "id": "zh",
      "label": "Mandarin Chinese",
      "rate": 5.2,
      "bits_syl": 7.5,
      "note": "Slow & dense"
    },
    {
      "id": "en",
      "label": "English",
      "rate": 6.2,
      "bits_syl": 6.4,
      "note": "Mid speed & density"
    },
    {
      "id": "hi",
      "label": "Hindi / Indo-Aryan",
      "rate": 6.6,
      "bits_syl": 5.9,
      "note": "Balanced CV/CVC"
    },
    {
      "id": "fr",
      "label": "French",
      "rate": 7.2,
      "bits_syl": 5.4,
      "note": "Fast fluid syllables"
    },
    {
      "id": "es",
      "label": "Spanish",
      "rate": 7.8,
      "bits_syl": 5.0,
      "note": "Rapid open syllables"
    },
    {
      "id": "ja",
      "label": "Japanese",
      "rate": 7.8,
      "bits_syl": 4.9,
      "note": "Fast & light CV"
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
