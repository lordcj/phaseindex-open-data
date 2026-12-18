#!/usr/bin/env node
const BASE = process.env.PHASEINDEX_API || 'https://phaseindex.cloud.run';
const args = process.argv.slice(2);
const cmd = (args[0] || 'help').toLowerCase();

async function fetchJson(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function pad(s, n) {
  const str = String(s ?? '');
  return str.length >= n ? str.slice(0, n - 1) + '…' : str.padEnd(n);
}

async function main() {
  if (cmd === 'cliffs' || cmd === 'cliff') {
    const year = args[1] || '2027';
    const zeroGen = args.includes('--zero-generic') ? 'true' : 'false';
    const data = await fetchJson(`/api/cliffs?year=${encodeURIComponent(year)}&zeroGenericOnly=${zeroGen}&limit=20`);
    console.log(`\nPhaseIndex FDA Patent Cliffs — ${year} (${data.total} total${zeroGen === 'true' ? ', 0-generic only' : ''})\n`);
    console.log(`${pad('TRADE NAME', 22)} ${pad('INGREDIENT', 28)} ${pad('LOE DATE', 12)} ${pad('PAT(DS)', 9)} GENERICS`);
    console.log('-'.repeat(84));
    for (const d of data.items) {
      console.log(`${pad(d.tradeName, 22)} ${pad(d.ingredient, 28)} ${pad(d.primaryLoeDate || '—', 12)} ${pad(`${d.patentCount}(${d.drugSubstancePatentCount})`, 9)} ${d.genericCount === 0 ? '0 (GAP)' : `${d.genericCount} ANDAs`}`);
    }
    console.log(`\nFull interactive report: ${BASE}/patent-cliffs/${year}\n`);
    return;
  }

  if (cmd === 'drug') {
    const name = args.slice(1).join(' ').trim();
    if (!name) throw new Error('Usage: phaseindex drug <trade-or-ingredient>');
    const { drug, live, moa, emaMatch } = await fetchJson(`/api/drug/${encodeURIComponent(name)}`);
    console.log(`\n${drug.tradeName} (${drug.ingredient}) — NDA ${drug.applNo}`);
    console.log(`Sponsor: ${drug.applicant}`);
    console.log(`Primary LOE: ${drug.primaryLoeDate || 'Off-Patent'} | Active Patents: ${drug.patentCount} (${drug.drugSubstancePatentCount} DS) | Generics: ${drug.genericCount}`);
    if (moa?.mechanisms?.length) {
      const m0 = moa.mechanisms[0];
      console.log(`OpenTargets MOA (${moa.chemblId}): ${m0.mechanism} [${(m0.targets || []).map((t) => t.symbol).join(', ')}]`);
    }
    if (emaMatch) {
      console.log(`EU EMA Match: ${emaMatch.n} (${emaMatch.p}) | MA ${emaMatch.ma} -> 10y Floor ${emaMatch.ex || '—'} | ${emaMatch.gc}G / ${emaMatch.bc}B`);
    }
    console.log(`Live ClinicalTrials.gov: ${live.activeTrialTotal} active, ${live.terminatedTrialTotal} terminated | PubMed: ${live.pubmedCount}`);
    if (live.faersReactions?.length) {
      console.log(`Top openFDA FAERS signals: ${live.faersReactions.slice(0, 5).map((r) => `${r.term} (${r.count})`).join(', ')}`);
    }
    console.log(`Full X-Ray: ${BASE}/drug/${drug.slug}\n`);
    return;
  }

  if (cmd === 'ema') {
    const year = args[1] || '2027';
    const data = await fetchJson(`/api/ema?year=${encodeURIComponent(year)}&type=innovator&limit=20`);
    console.log(`\nPhaseIndex EU EMA 10-Year (8+2) Cliffs — ${year} (${data.total} total)\n`);
    console.log(`${pad('EU MEDICINE', 22)} ${pad('ACTIVE SUBSTANCE', 28)} ${pad('EU 10Y FLOOR', 12)} COMPETITION`);
    console.log('-'.repeat(78));
    for (const m of data.items) {
      console.log(`${pad(m.n, 22)} ${pad(m.sub, 28)} ${pad(m.ex || '—', 12)} ${m.gc}G / ${m.bc}B`);
    }
    console.log(`\nFull EU EMA Index: ${BASE}/eu-ema/${year}\n`);
    return;
  }

  if (cmd === 'geo' || cmd === 'geographies') {
    const data = await fetchJson('/api/geographies');
    console.log(`\nPhaseIndex Global Clinical Trial Geographies (${data.countries.length} Countries)\n`);
    console.log(`${pad('COUNTRY', 18)} ${pad('REGULATOR', 12)} ${pad('IND. RECRUIT', 14)} ${pad('PHASE 3', 9)} FAIL RATE`);
    console.log('-'.repeat(66));
    for (const c of data.countries.slice(0, 15)) {
      console.log(`${pad(c.name, 18)} ${pad(c.regulator, 12)} ${pad(`${c.recruitingIndustry} (${c.industrySharePct}%)`, 14)} ${pad(c.recruitingPhase3Industry, 9)} ${c.terminationRatePct}%`);
    }
    console.log(`\nFull 25-Country Index: ${BASE}/geographies\n`);
    return;
  }

  if (cmd === 'stress') {
    const cond = args.slice(1).join(' ').trim() || 'Non-Small Cell Lung Cancer';
    const d = await fetchJson(`/api/stress-test?condition=${encodeURIComponent(cond)}&phase=PHASE2&targetEnrollment=120&sitesCount=20`);
    console.log(`\nPhaseIndex Protocol Stress-Test — ${d.condition} (${d.phase})`);
    console.log(`Composite Risk: ${d.scores.overallRiskScore}/100 (${d.scores.riskGrade})`);
    console.log(`Competing Recruiting Industry Trials: ${d.recruitingIndustryCount} | Historical Termination Rate: ${d.terminationRatePct}%`);
    console.log(`Completed Peer Median N: ${d.benchmarkEnrollment.median} (p25=${d.benchmarkEnrollment.p25}, p75=${d.benchmarkEnrollment.p75}) | #1 Failure Mode: ${d.scores.topFailureMode}`);
    console.log(`Interactive Stress-Tester: ${BASE}/stress-test?condition=${encodeURIComponent(d.condition)}\n`);
    return;
  }

  console.log(`PhaseIndex CLI — Open Global Pharma Patent Cliffs & Clinical Trial Forensics
Live Web Platform: ${BASE}

Commands:
  phaseindex cliffs [year] [--zero-generic]   List US FDA Orange Book patent cliffs (2026–2035)
  phaseindex ema [year]                       List EU EMA 10-year (8+2) exclusivity cliffs (2026–2035)
  phaseindex drug <name>                      Full patent, OpenTargets MOA, EU EMA, trial & FAERS X-Ray
  phaseindex geo                              Top 25 global clinical trial countries & termination rates
  phaseindex stress <indication>              Live ClinicalTrials.gov protocol competition benchmark
`);
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
