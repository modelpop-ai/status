# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-23T21:21:26.343Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `16` tracked day(s) (`2068` endpoint probes)
- **Gateway Health Avg Latency:** `460 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `2996 ms` | `452 / 716 ms` | `349` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `860 ms` | `349 / 530 ms` | `349` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `2834 ms` | `348 / 520 ms` | `349` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `7885 ms` | `346 / 514 ms` | `349` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `1672 ms` | `344 / 530 ms` | `323` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `859 ms` | `329 / 540 ms` | `349` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `89.09%` (`196/220` terminal jobs, P50 `172s`, P95 `472s`)
- **Video 30-Day Delivery Rate:** `91.01%` (`81/89` video jobs, P50 `166s`, P95 `516s`)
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
