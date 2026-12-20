# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-20T14:02:35.374Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `13` tracked day(s) (`1564` endpoint probes)
- **Gateway Health Avg Latency:** `463 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `515 ms` | `458 / 716 ms` | `265` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `423 ms` | `359 / 523 ms` | `265` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `421 ms` | `358 / 514 ms` | `265` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `436 ms` | `339 / 509 ms` | `265` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `418 ms` | `350 / 550 ms` | `239` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `419 ms` | `350 / 532 ms` | `265` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `92.53%` (`161/174` terminal jobs, P50 `178s`, P95 `472s`)
- **Video 30-Day Delivery Rate:** `91.36%` (`74/81` video jobs, P50 `153s`, P95 `516s`)
- **Failed-Job $0 Auto-Refund Settlement:** `13/13` (`100%` ledger-matched)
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
