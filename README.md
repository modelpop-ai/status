# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-20T22:44:46.614Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `13` tracked day(s) (`1624` endpoint probes)
- **Gateway Health Avg Latency:** `464 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `313 ms` | `456 / 722 ms` | `275` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `275 ms` | `358 / 530 ms` | `275` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `209 ms` | `357 / 533 ms` | `275` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `264 ms` | `339 / 514 ms` | `275` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `258 ms` | `349 / 558 ms` | `249` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `260 ms` | `347 / 545 ms` | `275` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `92.57%` (`162/175` terminal jobs, P50 `178s`, P95 `472s`)
- **Video 30-Day Delivery Rate:** `91.46%` (`75/82` video jobs, P50 `157s`, P95 `516s`)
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
