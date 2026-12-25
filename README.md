# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-25T17:12:23.347Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `18` tracked day(s) (`2356` endpoint probes)
- **Gateway Health Avg Latency:** `457 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `522 ms` | `453 / 699 ms` | `397` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `396 ms` | `343 / 527 ms` | `397` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `360 ms` | `344 / 514 ms` | `397` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `422 ms` | `348 / 514 ms` | `397` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `393 ms` | `340 / 512 ms` | `371` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `393 ms` | `321 / 511 ms` | `397` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `89.52%` (`205/229` terminal jobs, P50 `170s`, P95 `472s`)
- **Video 30-Day Delivery Rate:** `91.21%` (`83/91` video jobs, P50 `166s`, P95 `516s`)
- **Failed-Job $0 Auto-Refund Settlement:** `24/24` (`100%` ledger-matched)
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
