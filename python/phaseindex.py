"""
PhaseIndex Python Client (Zero Dependencies — Standard Library Only)
Query live US FDA Orange Book patent cliffs, BLA biologics, SEC EDGAR biotech cash runway,
and ClinicalTrials.gov v2 failure forensics from https://phaseindex.cloud.run
"""

import json
import urllib.parse
import urllib.request

BASE_URL = "https://phaseindex.cloud.run"


def _get_json(path: str, timeout: int = 15) -> dict:
    req = urllib.request.Request(
        f"{BASE_URL}{path}",
        headers={"User-Agent": "PhaseIndex-Python/1.1"},
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def patent_cliffs(year: int = 2027, zero_generic_only: bool = False, ds_only: bool = False, query: str = "", limit: int = 100) -> dict:
    """List active FDA NDA drugs facing primary Loss of Exclusivity in a given year (2026-2035)."""
    params = urllib.parse.urlencode({
        "year": year,
        "zeroGenericOnly": str(zero_generic_only).lower(),
        "dsOnly": str(ds_only).lower(),
        "q": query,
        "limit": limit,
    })
    return _get_json(f"/api/cliffs?{params}")


def drug_xray(name_or_slug: str) -> dict:
    """Full live Drug X-Ray: Orange Book patents, exclusivities, active/terminated trials, openFDA FAERS & recalls."""
    return _get_json(f"/api/drug/{urllib.parse.quote(name_or_slug)}")


def biologics() -> dict:
    """US FDA BLA Biologics & statutory 12-year BPCIA exclusivity cliff dataset."""
    return _get_json("/api/biologics")


def biotech_runway() -> dict:
    """100 US public biopharma companies: official SEC EDGAR XBRL cash, quarterly R&D & runway months."""
    return _get_json("/api/runway")


def ema_medicines(year: int | None = None, med_type: str = "innovator", query: str = "", limit: int = 120) -> dict:
    """European Union (EMA) centrally authorised human medicines, biosimilars, ATMPs & 10-year (8+2) exclusivity floors."""
    params = {"type": med_type, "q": query, "limit": limit}
    if year is not None:
        params["year"] = year
    return _get_json(f"/api/ema?{urllib.parse.urlencode(params)}")


def global_geographies() -> dict:
    """25-country global clinical trial saturation, Phase 3 density & termination rate benchmarks."""
    return _get_json("/api/geographies")


def indication_forensics(disease: str) -> dict:
    """Live ClinicalTrials.gov v2 termination rate, active competition, and classified WhyStopped root causes."""
    return _get_json(f"/api/indication/{urllib.parse.quote(disease)}")


def stress_test_protocol(condition: str, phase: str = "PHASE2", target_enrollment: int = 120, sites_count: int = 20, strict_exclusions: str = "moderate") -> dict:
    """Benchmark a clinical trial protocol against live actively recruiting industry competitors."""
    params = urllib.parse.urlencode({
        "condition": condition,
        "phase": phase,
        "targetEnrollment": target_enrollment,
        "sitesCount": sites_count,
        "strictExclusions": strict_exclusions,
    })
    return _get_json(f"/api/stress-test?{params}")


if __name__ == "__main__":
    c = patent_cliffs(2027, zero_generic_only=True, limit=5)
    print(f"2027 Zero-Generic US FDA Patent Cliffs ({c['total']} total):")
    for item in c["items"]:
        print(f"  - {item['tradeName']} ({item['ingredient']}) | LOE {item['primaryLoeDate']} | {item['patentCount']} patents")

    eu = ema_medicines(year=2027, limit=5)
    print(f"\n2027 EU EMA 10-Year (8+2) Cliffs ({eu['total']} total):")
    for item in eu["items"]:
        print(f"  - {item['n']} ({item['sub']}) | EU Floor {item['ex']} | {item['gc']}G / {item['bc']}B")

    rw = biotech_runway()
    print(f"\nSEC EDGAR Biotech Runway: {rw['companyCount']} public biotechs ({rw['under24MonthsRunway']} under 24mo runway)")
