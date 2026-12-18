#!/usr/bin/env node
const BASE = process.env.PHASEINDEX_API || 'https://phaseindex-678781695662.us-east1.run.app';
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
    const { drug, live } = await fetchJson(`/api/drug/${encodeURIComponent(name)}`);
    console.log(`\n${drug.tradeName} (${drug.ingredient}) — NDA ${drug.applNo}`);
    console.log(`Sponsor: ${drug.applicant}`);
    console.log(`Primary LOE: ${drug.primaryLoeDate || 'Off-Patent'} | Active Patents: ${drug.patentCount} (${drug.drugSubstancePatentCount} DS) | Generics: ${drug.genericCount}`);
    console.log(`Live ClinicalTrials.gov: ${live.activeTrialTotal} active, ${live.terminatedTrialTotal} terminated | PubMed: ${live.pubmedCount}`);
    if (live.faersReactions?.length) {
      console.log(`Top openFDA FAERS signals: ${live.faersReactions.slice(0, 5).map((r) => `${r.term} (${r.count})`).join(', ')}`);
    }
    console.log(`Full X-Ray: ${BASE}/drug/${drug.slug}\n`);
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

  console.log(`PhaseIndex CLI — Open Pharma Patent Cliffs & Clinical Trial Forensics
Live Web Platform: ${BASE}

Commands:
  phaseindex cliffs [year] [--zero-generic]   List FDA Orange Book patent cliffs (2026–2035)
  phaseindex drug <name>                      Full patent, clinical trial & FAERS X-Ray
  phaseindex stress <indication>              Live ClinicalTrials.gov protocol competition benchmark
`);
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
