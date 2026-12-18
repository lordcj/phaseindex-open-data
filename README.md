# PhaseIndex Open Data — Global Pharma Patent Cliffs (US FDA + EU EMA), Biotech Runway & Clinical Trial Forensics (Dec 2026)

[![Live Platform](https://img.shields.io/badge/Live_Platform-PhaseIndex-0f5132)](https://phaseindex.cloud.run)
[![Data Sources](https://img.shields.io/badge/Sources-FDA_%2B_EU_EMA_%2B_CT.gov_%2B_SEC_%2B_OpenTargets-14191f)](https://phaseindex.cloud.run/eu-ema)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**9 open, verifiable, machine-readable CSV datasets, Python SDK, Node CLI, and Jupyter notebook** built from primary government and scientific databases: **US FDA Electronic Orange Book (Dec 2026)**, **European Medicines Agency (EMA) Open Data**, **openFDA Drugs@FDA & FAERS**, **ClinicalTrials.gov API v2 (616,910 studies)**, **OpenTargets GraphQL v4**, and **US SEC EDGAR XBRL**.

Explore interactively (2,636 canonical drug, biologic, EU EMA, runway, and disease pages):
👉 **[PhaseIndex Live Web Platform](https://phaseindex.cloud.run)** · **[Empirical Report Portal](https://lordcj.github.io/phaseindex-open-data/)**

---

## Headline Global Findings (Dec 2026)

| Metric | Verified Count | Interactive Explorer |
|---|---|---|
| Official US FDA Orange Book rows parsed | **49,166 products · 22,833 patents · 2,480 exclusivities** | [US Patent Cliffs](https://phaseindex.cloud.run/patent-cliffs/2027) |
| **US 2026–2030 Primary Patent Cliffs** | **360 active NDA drugs (149 have 0 approved ANDAs)** | [2027](https://phaseindex.cloud.run/patent-cliffs/2027) · [2028](https://phaseindex.cloud.run/patent-cliffs/2028) · [2029](https://phaseindex.cloud.run/patent-cliffs/2029) · [2030](https://phaseindex.cloud.run/patent-cliffs/2030) |
| **European Union (EMA) Authorised Human Medicines** | **1,575 meds · 155 EU biosimilars · 161 orphans · 23 ATMPs** | [EU EMA Index](https://phaseindex.cloud.run/eu-ema) |
| **EU 2026–2030 10-Year (8+2) Exclusivity Cliffs** | **245 innovators (238 with 0 central EU generic/biosim)** | [2027 EU Cliffs](https://phaseindex.cloud.run/eu-ema/2027) |
| Deepest active US small-molecule patent thicket | **Auvelity — 154 active patents (0 Drug Substance)** | [Top 30 Patent Thickets](https://phaseindex.cloud.run/thickets) |
| US FDA Blockbuster Biologics (BLA / 12y BPCIA) | **37 flagship mAbs/ADCs/gene therapies (22 cliffs 2026–2032)** | [Biologics Tracker](https://phaseindex.cloud.run/biologics) |
| Public US Biotech Cash Runway (SEC EDGAR XBRL) | **100 biopharma companies (63 cash-burning, 25 <24mo)** | [Cash Runway Index](https://phaseindex.cloud.run/runway) |
| Global Clinical Trial Geographies Benchmarked | **25 countries (US 4,989 · China 3,166 · Spain #1 EU 1,660 · S. Korea 1,094 · India 196 P3)** | [25-Country Index](https://phaseindex.cloud.run/geographies) |
| Terminated clinical trials analyzed (60 indications) | **24,470 stopped trials (NSCLC 29.7%, AML 28.7%, Melanoma 28.6%)** | [Failure Forensics](https://phaseindex.cloud.run/indication/non-small-cell-lung-cancer) |

---

## Included Open CSV Datasets (`/datasets` — 9 Full Files)

1. [`datasets/fda_patent_cliffs_2026_2035.csv`](datasets/fda_patent_cliffs_2026_2035.csv) — All active US branded NDA drugs reaching primary LOE between 2026 and 2035, with Drug Substance vs. secondary patent counts and approved ANDA counts.
2. [`datasets/zero_generic_patent_cliffs_2026_2030.csv`](datasets/zero_generic_patent_cliffs_2026_2030.csv) — **All 149 active US FDA drugs** facing primary LOE between 2026 and 2030 with **zero approved ANDA generics**.
3. [`datasets/eu_ema_authorised_medicines_2026.csv`](datasets/eu_ema_authorised_medicines_2026.csv) — **All 1,575 centrally authorised EU human medicines** from EMA Open Data (innovators, 155 EU biosimilars, 249 generics, 161 orphans, 23 ATMPs) with EU Marketing Authorisation Dates and statutory 10-year (8+2) exclusivity floors.
4. [`datasets/global_clinical_trial_geographies_25_countries.csv`](datasets/global_clinical_trial_geographies_25_countries.csv) — **25-country clinical trial saturation & termination rate benchmark** across FDA, EMA, NMPA, MHRA, PMDA, TGA, CDSCO, and ANVISA jurisdictions.
5. [`datasets/top_30_us_drug_patent_thickets_2026.csv`](datasets/top_30_us_drug_patent_thickets_2026.csv) — America's 30 deepest active FDA Orange Book patent thickets (Auvelity 154, Symbravo 97, Imbruvica 74, Galafold 65, Vascepa 61, Orkambi 46, Rinvoq 45...).
6. [`datasets/us_fda_biologics_bpcia_cliffs.csv`](datasets/us_fda_biologics_bpcia_cliffs.csv) — 37 flagship US FDA BLA biologics (Keytruda, Dupixent, Skyrizi, Darzalex, Opdivo, Ocrevus, Enhertu, etc.) with original approval dates, statutory 12-year BPCIA floors, and detected biosimilar BLAs.
7. [`datasets/sec_biotech_cash_runway_2026.csv`](datasets/sec_biotech_cash_runway_2026.csv) — **100 public US biopharma tickers** parsed directly from SEC EDGAR XBRL 10-Q/10-K filings (liquid cash & short-term investments, quarterly R&D spend, revenue, estimated cash runway months).
8. [`datasets/clinical_trial_failure_forensics_60_indications.csv`](datasets/clinical_trial_failure_forensics_60_indications.csv) — Termination rates, active competing trials, completed medians, and classified `WhyStopped` root causes across **60 therapeutic indications** (24,470 terminated studies).
9. [`datasets/upcoming_phase2_phase3_catalysts_2026_2027.csv`](datasets/upcoming_phase2_phase3_catalysts_2026_2027.csv) — 80 high-enrollment industry Phase 2 & Phase 3 clinical trials reaching Primary Completion Date across late 2026 and 2027.

---

## Quick Usage (Zero-Dependency Node CLI & Python SDK)

```bash
# Node.js 20+ CLI
node bin/phaseindex.mjs cliffs 2027 --zero-generic
node bin/phaseindex.mjs ema 2027
node bin/phaseindex.mjs drug ozempic
node bin/phaseindex.mjs geo
node bin/phaseindex.mjs stress "Non-Small Cell Lung Cancer"

# Python 3.10+ SDK (stdlib only)
python3 python/phaseindex.py
```

Also includes an interactive Jupyter / Google Colab notebook at [`notebooks/phaseindex_pharma_intelligence_2026.ipynb`](notebooks/phaseindex_pharma_intelligence_2026.ipynb), OpenAPI 3.1 spec at `https://phaseindex.cloud.run/api/openapi.json`, and AI-agent discovery at `https://phaseindex.cloud.run/llms.txt`.

---

## Disclaimer
All data is derived from official public government and scientific databases (US FDA Electronic Orange Book, European Medicines Agency Open Data, ClinicalTrials.gov API v2, openFDA, OpenTargets Platform, US SEC EDGAR XBRL, NCBI PubMed). Provided for research, analytical, and informational purposes only; not legal, patent, medical, or investment advice.
