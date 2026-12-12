# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-12T01:27:00.808Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `5` tracked day(s) (`376` endpoint probes)
- **Gateway Health Avg Latency:** `494 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `231 ms` | `480 / 716 ms` | `67` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `158 ms` | `406 / 540 ms` | `67` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `157 ms` | `412 / 604 ms` | `67` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `129 ms` | `384 / 624 ms` | `67` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `163 ms` | `410 / 653 ms` | `41` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `158 ms` | `403 / 585 ms` | `67` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `95.77%` (`68/71` terminal jobs, P50 `152s`, P95 `495s`)
- **Video 30-Day Delivery Rate:** `96.23%` (`51/53` video jobs, P50 `157s`, P95 `495s`)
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
