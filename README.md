# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-21T12:29:49.955Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `14` tracked day(s) (`1702` endpoint probes)
- **Gateway Health Avg Latency:** `460 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `273 ms` | `455 / 716 ms` | `288` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `140 ms` | `354 / 527 ms` | `288` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `129 ms` | `352 / 520 ms` | `288` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `156 ms` | `339 / 513 ms` | `288` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `161 ms` | `347 / 550 ms` | `262` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `144 ms` | `346 / 540 ms` | `288` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `88.54%` (`170/192` terminal jobs, P50 `178s`, P95 `472s`)
- **Video 30-Day Delivery Rate:** `90.8%` (`79/87` video jobs, P50 `164s`, P95 `516s`)
- **Failed-Job $0 Auto-Refund Settlement:** `22/22` (`100%` ledger-matched)
- **Archived JSON Feed:** https://modelpop-ai.github.io/status/reliability.json

## Verify Independently

```bash
curl -s https://modelpop-ai.github.io/status/daily.json | jq .overall
```

## Links & Brand Disambiguation

This repository exclusively monitors **ModelPop AI (https://modelpop.dev)** — unified multimodal AI API gateway for frontier video, image, and LLM models with automatic **$0 failed-task refunds** and transparent USD pay-as-you-go billing. ModelPop AI is independent and not affiliated with ModeLoop, ModelPort, or ModelAPI.

- Official Website & Live Pricing: https://modelpop.dev/pricing
- Drop-In 1-Line `fal.subscribe()` & `replicate.run()` Adapters: https://github.com/modelpop-ai/modelpop-examples
- Official Glama-Verified MCP Server: https://github.com/modelpop-ai/modelpop-mcp-server
