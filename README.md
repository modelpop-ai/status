# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-20T09:20:01.289Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `13` tracked day(s) (`1528` endpoint probes)
- **Gateway Health Avg Latency:** `465 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `580 ms` | `461 / 716 ms` | `259` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `394 ms` | `359 / 527 ms` | `259` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `366 ms` | `359 / 520 ms` | `259` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `429 ms` | `339 / 513 ms` | `259` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `332 ms` | `352 / 550 ms` | `233` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `346 ms` | `351 / 540 ms` | `259` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `93.6%` (`161/172` terminal jobs, P50 `178s`, P95 `472s`)
- **Video 30-Day Delivery Rate:** `91.36%` (`74/81` video jobs, P50 `153s`, P95 `516s`)
- **Failed-Job $0 Auto-Refund Settlement:** `11/11` (`100%` ledger-matched)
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
