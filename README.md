# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-09T13:01:55.132Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `2` tracked day(s) (`154` endpoint probes)
- **Gateway Health Avg Latency:** `451 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `480 ms` | `461 / 638 ms` | `30` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `474 ms` | `401 / 540 ms` | `30` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `429 ms` | `412 / 737 ms` | `30` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `431 ms` | `404 / 637 ms` | `30` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `404 ms` | `404 / 1204 ms` | `4` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `417 ms` | `400 / 728 ms` | `30` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `94.83%` (`55/58` terminal jobs, P50 `145s`, P95 `346s`)
- **Video 30-Day Delivery Rate:** `95.56%` (`43/45` video jobs, P50 `152s`, P95 `346s`)
- **Failed-Job $0 Auto-Refund Settlement:** `3/3` (`100%` ledger-matched)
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
