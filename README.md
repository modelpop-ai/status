# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-22T13:35:04.475Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `15` tracked day(s) (`1864` endpoint probes)
- **Gateway Health Avg Latency:** `457 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `524 ms` | `454 / 716 ms` | `315` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `415 ms` | `351 / 535 ms` | `315` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `382 ms` | `351 / 533 ms` | `315` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `479 ms` | `344 / 513 ms` | `315` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `418 ms` | `347 / 550 ms` | `289` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `162 ms` | `333 / 545 ms` | `315` |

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
