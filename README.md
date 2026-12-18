# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-18T21:31:19.608Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `11` tracked day(s) (`1228` endpoint probes)
- **Gateway Health Avg Latency:** `473 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `469 ms` | `469 / 716 ms` | `209` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `370 ms` | `369 / 535 ms` | `209` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `367 ms` | `370 / 536 ms` | `209` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `394 ms` | `338 / 514 ms` | `209` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `362 ms` | `364 / 584 ms` | `183` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `366 ms` | `361 / 551 ms` | `209` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `91.43%` (`96/105` terminal jobs, P50 `142s`, P95 `495s`)
- **Video 30-Day Delivery Rate:** `90.79%` (`69/76` video jobs, P50 `152s`, P95 `495s`)
- **Failed-Job $0 Auto-Refund Settlement:** `9/9` (`100%` ledger-matched)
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
