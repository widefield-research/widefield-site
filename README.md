# Widefield Research — Public Observatory Site

Official public web presence for **Widefield Research** (Sydney, Australia) — an independent scientific AI research institute screening open orbital, geophysical, archaeological, historical, and biological archives for overlooked scientific signals.

- **Website:** https://widefieldresearch.org
- **Principal Investigator:** Jack Taylor ([ORCID 0009-0008-9967-7201](https://orcid.org/0009-0008-9967-7201))
- **Contact:** `research@widefieldresearch.org`

## Architecture & Privacy Guarantees

This repository contains **exclusively** privacy-audited public web source code, redacted visual evidence plates, and summary catalog metadata.

- Zero raw archaeological, cave, heritage, or sensitive-species coordinates are stored in this repository.
- Zero private correspondence, draft IDs, or personal machine paths are present.
- Every production build is verified against a zero-violation static privacy gate before deployment to Cloudflare Pages.

## Local Development & Build

```bash
npm ci
npm run dev      # http://127.0.0.1:4173
npm run build    # outputs production bundle to ./dist
```

## Licensing

- Source code (`src/`, build configuration): [MIT License](./LICENSE)
- Scientific text, catalog data, and public visual plates (`public/media/`, `src/data/`): CC-BY-4.0 (unless individually noted otherwise on source plates).
