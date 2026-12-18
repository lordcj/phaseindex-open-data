# PhaseIndex Open Data — US FDA Drug Patent Cliffs & Clinical Trial Failure Forensics (Dec 2026)

[![Live Platform](https://img.shields.io/badge/Live_Platform-PhaseIndex-0f5132)](https://phaseindex.cloud.run)
[![Data Source](https://img.shields.io/badge/Sources-FDA_Orange_Book_%2B_CT.gov_v2-14191f)](https://phaseindex.cloud.run/patent-cliffs/2027)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Open, verifiable, machine-readable CSV datasets and CLI** built from the **US FDA Electronic Orange Book (December 2026 release)** and **ClinicalTrials.gov API v2 (616,910 studies)**.

Explore interactively (live drug X-rays, FAERS adverse-event signals, and live Protocol Competition Stress-Testing):
👉 **[PhaseIndex Live Web Platform](https://phaseindex.cloud.run)**

---

## Headline Empirical Findings (Dec 2026)

| Metric | Verified Count | Interactive Explorer |
|---|---|---|
| Official FDA Orange Book rows parsed | **49,166 products · 22,833 patents · 2,480 exclusivities** | [Patent Cliffs Index](https://phaseindex.cloud.run/patent-cliffs/2027) |
| Active patent/exclusivity-protected NDA drugs | **1,179** | [Search All Drugs](https://phaseindex.cloud.run) |
| **2026–2030 Primary Patent Cliffs** | **360 active NDA drugs** | [2027](https://phaseindex.cloud.run/patent-cliffs/2027) · [2028](https://phaseindex.cloud.run/patent-cliffs/2028) · [2029](https://phaseindex.cloud.run/patent-cliffs/2029) · [2030](https://phaseindex.cloud.run/patent-cliffs/2030) |
| **Zero-Generic Patent Cliffs (2026–2030)** | **149 drugs (41.4%) have 0 approved ANDAs** | [Zero-Generic CSV](datasets/zero_generic_patent_cliffs_2026_2030.csv) |
| Deepest active US small-molecule patent thicket | **Auvelity — 154 active patents (0 Drug Substance)** | [Top 30 Patent Thickets](https://phaseindex.cloud.run/thickets) |
| Terminated clinical trials analyzed (24 indications) | **13,940 stopped trials** | [Failure Forensics](https://phaseindex.cloud.run/indication/non-small-cell-lung-cancer) |
| Highest indication termination rate (24-disease study) | **NSCLC (29.7%), AML (28.7%), Melanoma (28.6%)** | [NSCLC Autopsy](https://phaseindex.cloud.run/indication/non-small-cell-lung-cancer) |

---

## Included Open CSV Datasets (`/datasets`)

1. [`datasets/fda_patent_cliffs_2026_2035.csv`](datasets/fda_patent_cliffs_2026_2035.csv) — All active branded NDA drugs reaching primary Loss of Exclusivity (core Drug Substance patent or regulatory exclusivity) between 2026 and 2035, with Drug Substance vs. secondary patent counts and approved ANDA generic counts.
2. [`datasets/zero_generic_patent_cliffs_2026_2030.csv`](datasets/zero_generic_patent_cliffs_2026_2030.csv) — **All 149 active FDA drugs** facing primary LOE between 2026 and 2030 that currently have **zero approved ANDA generics**.
3. [`datasets/top_30_us_drug_patent_thickets_2026.csv`](datasets/top_30_us_drug_patent_thickets_2026.csv) — America's 30 deepest active FDA Orange Book patent thickets (Auvelity 154, Symbravo 97, Imbruvica 74, Galafold 65, Vascepa 61, Orkambi 46, Rinvoq 45...).
4. [`datasets/clinical_trial_failure_forensics_24_indications.csv`](datasets/clinical_trial_failure_forensics_24_indications.csv) — Termination rates, active competing trials, completed medians, and classified `WhyStopped` root causes across 24 major therapeutic indications.
5. [`datasets/upcoming_phase2_phase3_catalysts_2026_2027.csv`](datasets/upcoming_phase2_phase3_catalysts_2026_2027.csv) — 80 high-enrollment industry Phase 2 & Phase 3 clinical trials reaching Primary Completion Date across late 2026 and 2027.
6. [`datasets/us_fda_biologics_bpcia_cliffs.csv`](datasets/us_fda_biologics_bpcia_cliffs.csv) — 37 flagship US FDA BLA biologics (Keytruda, Dupixent, Skyrizi, Darzalex, Opdivo, Ocrevus, Enhertu, etc.) with original approval dates, statutory 12-year BPCIA exclusivity floors, and detected biosimilar BLAs ([Live Biologics Tracker](https://phaseindex.cloud.run/biologics)).
7. [`datasets/sec_biotech_cash_runway_2026.csv`](datasets/sec_biotech_cash_runway_2026.csv) — Official US SEC EDGAR XBRL 10-Q/10-K cash & short-term investments, quarterly R&D spend, and estimated cash runway across 44 public US biopharma tickers ([Live Runway Index](https://phaseindex.cloud.run/runway)).

---

## Quick CLI Usage (Node.js 20+, Zero Dependencies)

```bash
# List 2027 FDA drugs facing patent cliffs with zero approved generics
node bin/phaseindex.mjs cliffs 2027 --zero-generic

# Full patent, clinical trial & openFDA FAERS X-Ray for any FDA drug
node bin/phaseindex.mjs drug ozempic

# Live ClinicalTrials.gov protocol competition & risk benchmark
node bin/phaseindex.mjs stress "Non-Small Cell Lung Cancer"
```

---

## Live Interactive Tools on PhaseIndex

- **Drug X-Rays (1,179+ protected NDAs):** Patent tables, Drug Substance vs. Formulation flags, FDA exclusivities, active & terminated trials, openFDA FAERS safety signals, and recalls.
- **Protocol Competition Stress-Tester:** Benchmark your target enrollment, clinical sites, and exclusion strictness against live actively recruiting industry competitors and peer completion medians.
- **Pro Alerts & Full REST API:** Weekly FDA Orange Book patent delistings, Paragraph IV / zero-generic screening feeds, and custom watchlists → [PhaseIndex Pro](https://phaseindex.cloud.run/#pricing).

## Disclaimer
All data is derived from official public government databases (US FDA Electronic Orange Book, ClinicalTrials.gov API v2, openFDA, NCBI PubMed). Provided for research, analytical, and informational purposes only; not legal, patent, medical, or investment advice.
