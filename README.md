# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-22T11:27:02.319Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `15` tracked day(s) (`1852` endpoint probes)
- **Gateway Health Avg Latency:** `456 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `296 ms` | `453 / 716 ms` | `313` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `161 ms` | `349 / 535 ms` | `313` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `143 ms` | `350 / 533 ms` | `313` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `148 ms` | `343 / 513 ms` | `313` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `161 ms` | `346 / 550 ms` | `287` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `156 ms` | `333 / 545 ms` | `313` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `88.94%` (`177/199` terminal jobs, P50 `178s`, P95 `472s`)
- **Video 30-Day Delivery Rate:** `90.91%` (`80/88` video jobs, P50 `164s`, P95 `495s`)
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
