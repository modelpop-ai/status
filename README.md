# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-24T10:50:21.024Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `17` tracked day(s) (`2152` endpoint probes)
- **Gateway Health Avg Latency:** `460 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `381 ms` | `452 / 716 ms` | `363` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `320 ms` | `346 / 527 ms` | `363` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `277 ms` | `347 / 514 ms` | `363` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `368 ms` | `348 / 513 ms` | `363` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `297 ms` | `343 / 530 ms` | `337` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `297 ms` | `328 / 532 ms` | `363` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `89.14%` (`197/221` terminal jobs, P50 `172s`, P95 `472s`)
- **Video 30-Day Delivery Rate:** `91.11%` (`82/90` video jobs, P50 `164s`, P95 `516s`)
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
