# Human Speech 39 Bits/s Ceiling

**Question:** Why does fast Japanese transmit almost the exact same bits per second as slow Mandarin?

> Bits/sec = (syllables/sec) × (bits/syllable) comparing 7 languages converging on ~39 bits/second across wildly different syllable speeds.

Part of the open-calculation Tier 3 series (`#381`, `Language, music, games & mind`). Parent scaffold: `BharataBhashaAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/speech-information-rate-39-bits-ceiling/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Illustrative rounded values for Hindi alongside published Coupé et al. benchmarks.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
