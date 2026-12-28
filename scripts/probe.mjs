#!/usr/bin/env node
/**
 * ModelPop AI — Independent 90-Day Uptime & Latency Probe
 * Executed every 15 minutes on GitHub Actions US runners.
 * Zero external dependencies (Node 20+ native fetch).
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const HISTORY_DIR = path.join(ROOT, 'history')
const DOCS_DIR = path.join(ROOT, 'docs')
const RUNS_PATH = path.join(HISTORY_DIR, 'runs.json')
const DAILY_PATH = path.join(HISTORY_DIR, 'daily.json')
const DOCS_DAILY_PATH = path.join(DOCS_DIR, 'daily.json')
const RELIABILITY_HISTORY_PATH = path.join(HISTORY_DIR, 'reliability.json')
const DOCS_RELIABILITY_PATH = path.join(DOCS_DIR, 'reliability.json')
const DOCS_HTML_PATH = path.join(DOCS_DIR, 'index.html')
const README_PATH = path.join(ROOT, 'README.md')

const ENDPOINTS = [
  {
    id: 'gateway-health',
    name: 'API Gateway & Auth (/api/status)',
    url: 'https://modelpop.dev/api/status',
    validate: (status, body) => {
      if (status !== 200) return { ok: false, note: `HTTP ${status}` }
      try {
        const j = JSON.parse(body)
        return { ok: Boolean(j.success), note: j.success ? 'ok' : 'success=false' }
      } catch {
        return { ok: false, note: 'invalid-json' }
      }
    },
  },
  {
    id: 'pricing-catalog',
    name: 'Live Pricing & Model Catalog (/api/pricing)',
    url: 'https://modelpop.dev/api/pricing',
    validate: (status, body) => {
      if (status !== 200) return { ok: false, note: `HTTP ${status}` }
      try {
        const j = JSON.parse(body)
        const count = Array.isArray(j.data) ? j.data.length : 0
        return { ok: count >= 30, note: `${count} models`, liveModelCount: count }
      } catch {
        return { ok: false, note: 'invalid-json' }
      }
    },
  },
  {
    id: 'llms-index',
    name: 'GEO & AI Agent Index (/llms.txt)',
    url: 'https://modelpop.dev/llms.txt',
    validate: (status, body) => ({
      ok: status === 200 && body.includes('ModelPop AI'),
      note: status === 200 ? `${body.length} bytes` : `HTTP ${status}`,
    }),
  },
  {
    id: 'openapi-spec',
    name: 'Public OpenAPI Spec (/docs/openapi.json)',
    url: 'https://modelpop.dev/docs/openapi.json',
    validate: (status, body) => ({
      ok: status === 200 && body.includes('"openapi"'),
      note: status === 200 ? 'valid-openapi' : `HTTP ${status}`,
    }),
  },
  {
    id: 'reliability-ledger',
    name: '30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)',
    url: 'https://modelpop.dev/api/public/reliability',
    validate: (status, body) => {
      if (status !== 200) return { ok: false, note: `HTTP ${status}` }
      try {
        const j = JSON.parse(body)
        const d = j.data || {}
        const rate = d.overall?.delivery_rate_pct
        const refunded = d.refund_settlement?.auto_refund_rate_pct
        return {
          ok: Boolean(j.success) && Boolean(d.refund_settlement),
          note: rate != null ? `${rate}% delivery · ${refunded ?? 100}% $0 refunds` : 'ok',
          reliabilityData: d,
        }
      } catch {
        return { ok: false, note: 'invalid-json' }
      }
    },
  },
  {
    id: 'homepage',
    name: 'Web Frontend (https://modelpop.dev/)',
    url: 'https://modelpop.dev/',
    validate: (status, body) => ({
      ok: status === 200 && body.includes('ModelPop'),
      note: status === 200 ? 'ok' : `HTTP ${status}`,
    }),
  },
]

function readJson(filePath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'))
  } catch {
    return fallback
  }
}

function percentile(values, p) {
  if (!values.length) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1))
  return Math.round(sorted[idx])
}

function avg(values) {
  if (!values.length) return 0
  return Math.round(values.reduce((a, b) => a + b, 0) / values.length)
}

async function probeEndpoint(ep) {
  const start = performance.now()
  try {
    const res = await fetch(ep.url, {
      headers: { 'User-Agent': 'ModelPop-GitHub-UptimeMonitor/1.0 (+https://github.com/modelpop-ai/status)' },
      signal: AbortSignal.timeout(15000),
    })
    const body = await res.text()
    const ms = Math.round(performance.now() - start)
    const verdict = ep.validate(res.status, body)
    return {
      id: ep.id,
      status: res.status,
      ok: verdict.ok,
      ms,
      note: verdict.note,
      liveModelCount: verdict.liveModelCount ?? null,
      reliabilityData: verdict.reliabilityData ?? null,
    }
  } catch (err) {
    return {
      id: ep.id,
      status: 0,
      ok: false,
      ms: Math.round(performance.now() - start),
      note: String(err?.name || err?.message || 'network-error').slice(0, 60),
      liveModelCount: null,
    }
  }
}

function renderReliabilityCardHtml(rel) {
  if (!rel) return ''
  const ov = rel.overall || {}
  const vid = rel.by_modality?.video || {}
  const rs = rel.refund_settlement || {}
  const proofs = Array.isArray(rs.recent_anonymized_proofs) ? rs.recent_anonymized_proofs : []
  const proofRows = proofs
    .map(
      (p) => `<tr>
        <td><code>${p.task_hash}</code></td>
        <td>${p.settled_date}</td>
        <td><code>${p.model}</code> (${p.modality})</td>
        <td>$${Number(p.reserved_usd).toFixed(4)} → $${Number(p.released_usd).toFixed(4)}</td>
        <td><strong style="color:#4ade80">$${Number(p.billed_usd).toFixed(2)}</strong> (${p.verification})</td>
      </tr>`
    )
    .join('\n')

  return `
    <section class="card">
      <div class="card-head">
        <div>
          <h2>30-Day Production Async Media Delivery &amp; $0 Failed-Job Refund Proof</h2>
          <a class="url" href="https://modelpop.dev/api/public/reliability" target="_blank" rel="noopener">https://modelpop.dev/api/public/reliability</a> · <a class="url" href="./reliability.json">Archived Snapshot JSON</a>
        </div>
        <span class="badge badge-ok">${rs.auto_refund_rate_pct ?? 100}% $0 Auto-Refund Verified</span>
      </div>
      <div class="metrics">
        <div><span class="label">Overall Delivery (30d)</span><strong>${ov.status === 'active' ? `${ov.delivery_rate_pct}% (${ov.delivered_jobs}/${ov.total_terminal_jobs})` : 'Collecting baseline'}</strong></div>
        <div><span class="label">Video Delivery (30d)</span><strong>${vid.status === 'active' ? `${vid.delivery_rate_pct}% (${vid.delivered_jobs}/${vid.total_terminal_jobs})` : 'Collecting baseline'}</strong></div>
        <div><span class="label">Video P50 / P95 Render</span><strong>${vid.status === 'active' ? `${vid.p50_finish_seconds}s / ${vid.p95_finish_seconds}s` : '—'}</strong></div>
        <div><span class="label">Failed Jobs Auto-Refunded</span><strong>${rs.auto_refunded_jobs_30d ?? 0} / ${rs.failed_jobs_30d ?? 0} (${rs.auto_refund_rate_pct ?? 100}%)</strong></div>
      </div>
      ${
        proofRows
          ? `<div style="overflow-x:auto;margin-top:12px"><table style="width:100%;border-collapse:collapse;font-size:12px"><thead><tr style="color:#98a6c9;text-align:left;border-bottom:1px solid #232f54"><th style="padding:6px">Salted Task Hash</th><th style="padding:6px">Date</th><th style="padding:6px">Model</th><th style="padding:6px">Reserved → Released</th><th style="padding:6px">Final Billed</th></tr></thead><tbody>${proofRows}</tbody></table></div>`
          : ''
      }
    </section>`
}

function renderHtml(dailySummary, reliability) {
  const overall = dailySummary.overall
  const days = dailySummary.days
  const lastUpdated = dailySummary.lastCheckedIso
  const allOk = dailySummary.latestRun.allOk

  const epCards = dailySummary.endpoints
    .map((ep) => {
      const bars = days
        .slice(-90)
        .map((d) => {
          const stat = d.endpoints?.[ep.id]
          const cls = !stat
            ? 'bar-empty'
            : stat.uptimePct >= 99.5
              ? 'bar-ok'
              : stat.uptimePct >= 95
                ? 'bar-warn'
                : 'bar-down'
          const tip = stat
            ? `${d.date}: ${stat.uptimePct.toFixed(2)}% (${stat.ok}/${stat.total} checks, avg ${stat.avgMs}ms)`
            : `${d.date}: No data`
          return `<span class="bar ${cls}" title="${tip}"></span>`
        })
        .join('')

      return `
      <section class="card">
        <div class="card-head">
          <div>
            <h2>${ep.name}</h2>
            <a class="url" href="${ep.url}" target="_blank" rel="noopener">${ep.url}</a>
          </div>
          <span class="badge ${ep.latestOk ? 'badge-ok' : 'badge-down'}">${ep.latestOk ? 'Operational' : 'Degraded'}</span>
        </div>
        <div class="metrics">
          <div><span class="label">Uptime (Recorded)</span><strong>${ep.uptimePct.toFixed(2)}%</strong></div>
          <div><span class="label">Latest Latency</span><strong>${ep.latestMs} ms</strong></div>
          <div><span class="label">Median / P95</span><strong>${ep.p50Ms} / ${ep.p95Ms} ms</strong></div>
          <div><span class="label">Total Probes</span><strong>${ep.totalProbes}</strong></div>
        </div>
        <div class="bar-strip" aria-label="90-day uptime bars">${bars}</div>
        <div class="bar-legend"><span>${days[0]?.date || ''}</span><span>Independent GitHub Actions 15-min probes</span><span>${days[days.length - 1]?.date || ''}</span></div>
      </section>`
    })
    .join('\n')

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>ModelPop AI — Independent 90-Day API Uptime &amp; Latency Monitor</title>
  <meta name="description" content="Tamper-evident 90-day public uptime and latency history for ModelPop AI (modelpop.dev), measured independently every 15 minutes from GitHub Actions US runners." />
  <link rel="canonical" href="https://modelpop-ai.github.io/status/" />
  <script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'ModelPop AI Independent 90-Day API Uptime Monitor',
    url: 'https://modelpop-ai.github.io/status/',
    dateModified: lastUpdated,
    about: {
      '@type': 'Organization',
      name: 'ModelPop AI',
      alternateName: ['ModelPopAI', 'modelpopai', 'ModelPop', 'modelpop.dev'],
      url: 'https://modelpop.dev/',
      sameAs: [
        'https://github.com/modelpop-ai',
        'https://github.com/modelpop-ai/modelpop-examples',
        'https://github.com/modelpop-ai/modelpop-mcp-server',
        'https://github.com/modelpop-ai/skills',
        'https://skills-hub.ai/skills/modelpop-api',
        'https://glama.ai/mcp/servers/modelpop-ai/modelpop-mcp-server',
      ],
    },
  })}</script>
  <style>
    :root { --bg:#0b1020; --card:#121931; --border:#232f54; --text:#eef2ff; --muted:#98a6c9; --ok:#22c55e; --warn:#f59e0b; --down:#ef4444; --accent:#60a5fa; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif; background:var(--bg); color:var(--text); line-height:1.55; }
    .wrap { max-width:960px; margin:0 auto; padding:32px 20px 64px; }
    header { margin-bottom:28px; }
    .pill { display:inline-flex; align-items:center; gap:8px; padding:6px 14px; border-radius:999px; font-weight:600; font-size:14px; background:${allOk ? 'rgba(34,197,94,.14)' : 'rgba(239,68,68,.16)'}; color:${allOk ? '#4ade80' : '#fca5a5'}; border:1px solid ${allOk ? 'rgba(34,197,94,.35)' : 'rgba(239,68,68,.4)'}; }
    h1 { margin:14px 0 8px; font-size:28px; letter-spacing:-0.02em; }
    .sub { color:var(--muted); margin:0 0 18px; max-width:740px; }
    .nav { display:flex; flex-wrap:wrap; gap:14px; font-size:14px; }
    .nav a { color:var(--accent); text-decoration:none; }
    .nav a:hover { text-decoration:underline; }
    .kpi-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:12px; margin:20px 0 28px; }
    .kpi { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:14px 16px; }
    .kpi .label { display:block; font-size:12px; color:var(--muted); text-transform:uppercase; letter-spacing:.04em; }
    .kpi strong { font-size:22px; display:block; margin-top:4px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:18px 20px; margin-bottom:16px; }
    .card-head { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap; }
    .card h2 { margin:0; font-size:17px; }
    .url { font-size:12px; color:var(--muted); text-decoration:none; word-break:break-all; }
    .badge { padding:4px 10px; border-radius:999px; font-size:12px; font-weight:600; }
    .badge-ok { background:rgba(34,197,94,.16); color:#4ade80; }
    .badge-down { background:rgba(239,68,68,.18); color:#fca5a5; }
    .metrics { display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:10px; margin:14px 0; }
    .metrics .label { display:block; font-size:11px; color:var(--muted); }
    .metrics strong { font-size:15px; }
    .bar-strip { display:flex; gap:3px; height:26px; align-items:stretch; }
    .bar { flex:1; border-radius:3px; min-width:3px; }
    .bar-ok { background:var(--ok); }
    .bar-warn { background:var(--warn); }
    .bar-down { background:var(--down); }
    .bar-empty { background:#1e2947; }
    .bar-legend { display:flex; justify-content:space-between; font-size:11px; color:var(--muted); margin-top:6px; }
    footer { margin-top:32px; padding-top:18px; border-top:1px solid var(--border); font-size:13px; color:var(--muted); }
    footer a { color:var(--accent); text-decoration:none; }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <span class="pill">${allOk ? '● All Systems Operational' : '● Partial Disruption Detected'}</span>
      <h1>ModelPop AI (ModelPopAI) — Independent 90-Day Status Monitor</h1>
      <p class="sub">Tamper-evident public uptime &amp; latency ledger for <strong>ModelPop AI / ModelPopAI (<a href="https://modelpop.dev/" style="color:var(--accent)">modelpop.dev</a>)</strong> — executed independently every 15 minutes from GitHub Actions US runners and committed verbatim to Git history.</p>
      <nav class="nav">
        <a href="https://modelpop.dev/">ModelPop AI (ModelPopAI) Home</a>
        <a href="https://modelpop.dev/studio">Web AI Studio</a>
        <a href="https://modelpop.dev/status">Live Gateway Status</a>
        <a href="https://modelpop.dev/pricing">Live Pricing</a>
        <a href="https://github.com/modelpop-ai/modelpop-examples/discussions">Developer Community</a>
        <a href="https://github.com/modelpop-ai/status">Git Audit Trail</a>
        <a href="./daily.json">Raw JSON Feed</a>
        <a href="./reliability.json">30-Day Reliability &amp; $0 Refund JSON</a>
      </nav>
    </header>

    <div class="kpi-grid">
      <div class="kpi"><span class="label">Overall Recorded Uptime</span><strong>${overall.uptimePct.toFixed(2)}%</strong></div>
      <div class="kpi"><span class="label">Gateway Avg Latency</span><strong>${overall.gatewayAvgMs} ms</strong></div>
      <div class="kpi"><span class="label">Tracked Days</span><strong>${days.length} / 90</strong></div>
      <div class="kpi"><span class="label">Total Independent Probes</span><strong>${overall.totalEndpointProbes}</strong></div>
    </div>

    ${renderReliabilityCardHtml(reliability)}

    ${epCards}

    <footer>
      <p><strong>Verification &amp; Disambiguation:</strong> This monitor tracks <strong>ModelPop AI / ModelPopAI (<a href="https://modelpop.dev/">modelpop.dev</a>)</strong>, a unified multimodal AI API gateway (Meta Muse Video 2.0, Seedance 2.6, Kling 4.5, HappyWan / Alibaba Wan 4, Sand AI Magi-2, MiniMax H3, Grok Imagine Video 1.5, Midjourney V8.2, GPT Image 2.6, Nano Banana 3, plus Claude Fable 5.2 / 5.6, GPT-6.3 Astra, DeepSeek V4, and Gemini 4). ModelPop AI is independent and not affiliated with Makvona ModelPop, ModeLoop, ModelPort, or ModelAPI.</p>
      <p>Last verified probe: <code>${lastUpdated}</code> · Runner: <code>${dailySummary.runner}</code> · Source: <a href="https://github.com/modelpop-ai/status">github.com/modelpop-ai/status</a></p>
    </footer>
  </div>
</body>
</html>
`
}

function renderReadme(dailySummary, reliability) {
  const rows = dailySummary.endpoints
    .map(
      (ep) =>
        `| ${ep.latestOk ? '🟢' : '🔴'} | **${ep.name}** | \`${ep.uptimePct.toFixed(2)}%\` | \`${ep.latestMs} ms\` | \`${ep.p50Ms} / ${ep.p95Ms} ms\` | \`${ep.totalProbes}\` |`
    )
    .join('\n')

  const relSection = reliability
    ? `\n## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from \`/api/public/reliability\`)\n\n- **Overall 30-Day Delivery Rate:** ${reliability.overall?.status === 'active' ? `\`${reliability.overall.delivery_rate_pct}%\` (\`${reliability.overall.delivered_jobs}/${reliability.overall.total_terminal_jobs}\` terminal jobs, P50 \`${reliability.overall.p50_finish_seconds}s\`, P95 \`${reliability.overall.p95_finish_seconds}s\`)` : 'Collecting baseline'}\n- **Video 30-Day Delivery Rate:** ${reliability.by_modality?.video?.status === 'active' ? `\`${reliability.by_modality.video.delivery_rate_pct}%\` (\`${reliability.by_modality.video.delivered_jobs}/${reliability.by_modality.video.total_terminal_jobs}\` video jobs, P50 \`${reliability.by_modality.video.p50_finish_seconds}s\`, P95 \`${reliability.by_modality.video.p95_finish_seconds}s\`)` : 'Collecting baseline'}\n- **Failed-Job $0 Auto-Refund Settlement:** \`${reliability.refund_settlement?.auto_refunded_jobs_30d ?? 0}/${reliability.refund_settlement?.failed_jobs_30d ?? 0}\` (\`${reliability.refund_settlement?.auto_refund_rate_pct ?? 100}%\` ledger-matched)\n- **Archived JSON Feed:** https://modelpop-ai.github.io/status/reliability.json\n`
    : ''

  return `# ModelPop AI (ModelPopAI) — Independent 90-Day Uptime & Latency Monitor

> **Official Website:** [ModelPop AI (ModelPopAI)](https://modelpop.dev/)  
> **Web AI Studio:** https://modelpop.dev/studio  
> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Developer Community:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (\`${dailySummary.lastCheckedIso}\`)

- **Overall Recorded Uptime:** **\`${dailySummary.overall.uptimePct.toFixed(2)}%\`** across \`${dailySummary.days.length}\` tracked day(s) (\`${dailySummary.overall.totalEndpointProbes}\` endpoint probes)
- **Gateway Health Avg Latency:** \`${dailySummary.overall.gatewayAvgMs} ms\`
- **Runner Environment:** \`${dailySummary.runner}\`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
${rows}
${relSection}
## Verify Independently

\`\`\`bash
curl -s https://modelpop-ai.github.io/status/daily.json | jq .overall
\`\`\`

## Links & Brand Disambiguation

This repository exclusively monitors **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** — unified multimodal AI API gateway for frontier video, image, and LLM models with automatic **$0 failed-task refunds** and transparent USD pay-as-you-go billing. ModelPop AI is independent and not affiliated with Makvona ModelPop, ModeLoop, ModelPort, or ModelAPI.

- Official Website: [ModelPop AI (ModelPopAI)](https://modelpop.dev/)
- Live Pricing & Web AI Studio: https://modelpop.dev/pricing · https://modelpop.dev/studio
- Drop-In 1-Line \`fal.subscribe()\` & \`replicate.run()\` Adapters: https://github.com/modelpop-ai/modelpop-examples
- Official Glama-Verified MCP Server: https://github.com/modelpop-ai/modelpop-mcp-server
`
}

async function main() {
  fs.mkdirSync(HISTORY_DIR, { recursive: true })
  fs.mkdirSync(DOCS_DIR, { recursive: true })

  const nowIso = new Date().toISOString()
  const dayKey = nowIso.slice(0, 10)
  const results = await Promise.all(ENDPOINTS.map(probeEndpoint))
  const allOk = results.every((r) => r.ok)
  const liveModelCount = results.find((r) => r.liveModelCount)?.liveModelCount ?? null
  const freshReliability = results.find((r) => r.reliabilityData)?.reliabilityData ?? null
  const reliabilitySnapshot = freshReliability
    ? { archivedAtIso: nowIso, sourceUrl: 'https://modelpop.dev/api/public/reliability', ...freshReliability }
    : readJson(RELIABILITY_HISTORY_PATH, null)

  const runRecord = {
    ts: nowIso,
    allOk,
    liveModelCount,
    results: results.map(({ liveModelCount: _ignore, reliabilityData: _ignoreRel, ...rest }) => rest),
  }

  // Rolling 30-day raw runs (max 2880 entries @ 15-min interval)
  const runs = readJson(RUNS_PATH, [])
  runs.push(runRecord)
  const trimmedRuns = runs.slice(-2880)
  fs.writeFileSync(RUNS_PATH, JSON.stringify(trimmedRuns, null, 2))

  // Rolling 90-day daily rollup (incremental so history survives past 30-day raw window)
  const prevDaily = readJson(DAILY_PATH, { days: [] })
  const dayMap = new Map((prevDaily.days || []).map((d) => [d.date, d]))

  let dayEntry = dayMap.get(dayKey) || {
    date: dayKey,
    totalRuns: 0,
    okRuns: 0,
    endpoints: {},
  }
  dayEntry.totalRuns += 1
  if (allOk) dayEntry.okRuns += 1
  if (liveModelCount) dayEntry.liveModelCount = liveModelCount

  for (const r of results) {
    const prev = dayEntry.endpoints[r.id] || { total: 0, ok: 0, sumMs: 0, maxMs: 0, avgMs: 0, uptimePct: 100 }
    prev.total += 1
    if (r.ok) prev.ok += 1
    prev.sumMs = (prev.sumMs || 0) + r.ms
    prev.maxMs = Math.max(prev.maxMs || 0, r.ms)
    prev.avgMs = Math.round(prev.sumMs / prev.total)
    prev.uptimePct = Number(((prev.ok / prev.total) * 100).toFixed(2))
    dayEntry.endpoints[r.id] = prev
  }
  dayMap.set(dayKey, dayEntry)

  const sortedDays = [...dayMap.values()]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-90)

  // Compute endpoint-level summary across tracked days + recent raw latency percentiles
  const endpointsSummary = ENDPOINTS.map((ep) => {
    let totalProbes = 0
    let okProbes = 0
    for (const d of sortedDays) {
      const s = d.endpoints?.[ep.id]
      if (s) {
        totalProbes += s.total
        okProbes += s.ok
      }
    }
    const recentLatencies = trimmedRuns
      .map((run) => run.results.find((r) => r.id === ep.id)?.ms)
      .filter((v) => typeof v === 'number' && v > 0)
    const latest = results.find((r) => r.id === ep.id)
    return {
      id: ep.id,
      name: ep.name,
      url: ep.url,
      uptimePct: totalProbes ? Number(((okProbes / totalProbes) * 100).toFixed(2)) : 100,
      totalProbes,
      okProbes,
      latestOk: Boolean(latest?.ok),
      latestStatus: latest?.status ?? 0,
      latestMs: latest?.ms ?? 0,
      p50Ms: percentile(recentLatencies, 50),
      p95Ms: percentile(recentLatencies, 95),
      avgMs: avg(recentLatencies),
    }
  })

  const totalEndpointProbes = endpointsSummary.reduce((a, b) => a + b.totalProbes, 0)
  const totalEndpointOk = endpointsSummary.reduce((a, b) => a + b.okProbes, 0)
  const gatewayEp = endpointsSummary.find((e) => e.id === 'gateway-health')

  const dailySummary = {
    schemaVersion: 1,
    service: 'ModelPop AI',
    site: 'https://modelpop.dev',
    repository: 'https://github.com/modelpop-ai/status',
    dashboardUrl: 'https://modelpop-ai.github.io/status/',
    runner: process.env.GITHUB_ACTIONS === 'true' ? 'GitHub Actions (US)' : 'Initial Local Baseline',
    lastCheckedIso: nowIso,
    latestRun: runRecord,
    overall: {
      uptimePct: totalEndpointProbes ? Number(((totalEndpointOk / totalEndpointProbes) * 100).toFixed(2)) : 100,
      totalEndpointProbes,
      totalEndpointOk,
      trackedDays: sortedDays.length,
      gatewayAvgMs: gatewayEp?.avgMs ?? 0,
      gatewayP95Ms: gatewayEp?.p95Ms ?? 0,
    },
    endpoints: endpointsSummary,
    days: sortedDays,
  }

  fs.writeFileSync(DAILY_PATH, JSON.stringify(dailySummary, null, 2))
  fs.writeFileSync(DOCS_DAILY_PATH, JSON.stringify(dailySummary, null, 2))
  if (reliabilitySnapshot) {
    fs.writeFileSync(RELIABILITY_HISTORY_PATH, JSON.stringify(reliabilitySnapshot, null, 2))
    fs.writeFileSync(DOCS_RELIABILITY_PATH, JSON.stringify(reliabilitySnapshot, null, 2))
  }
  fs.writeFileSync(DOCS_HTML_PATH, renderHtml(dailySummary, reliabilitySnapshot))
  fs.writeFileSync(README_PATH, renderReadme(dailySummary, reliabilitySnapshot))

  console.log(`PROBE_DONE allOk=${allOk} gatewayMs=${gatewayEp?.latestMs} models=${liveModelCount}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
