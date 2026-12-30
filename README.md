# ModelPop AI (ModelPopAI) — Independent 90-Day Uptime & Latency Monitor

> **Official Website:** [ModelPop AI (ModelPopAI)](https://modelpop.dev/)  
> **Web AI Studio:** https://modelpop.dev/studio  
> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Developer Community:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-30T13:58:03.862Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `23` tracked day(s) (`3118` endpoint probes)
- **Gateway Health Avg Latency:** `464 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `581 ms` | `450 / 716 ms` | `524` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `385 ms` | `344 / 527 ms` | `524` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `382 ms` | `339 / 514 ms` | `524` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `436 ms` | `360 / 519 ms` | `524` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `437 ms` | `339 / 530 ms` | `498` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `474 ms` | `319 / 511 ms` | `524` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `87.5%` (`175/200` terminal jobs, P50 `175s`, P95 `493s`)
- **Video 30-Day Delivery Rate:** `85%` (`51/60` video jobs, P50 `219s`, P95 `650s`)
- **Failed-Job $0 Auto-Refund Settlement:** `25/25` (`100%` ledger-matched)
- **Archived JSON Feed:** https://modelpop-ai.github.io/status/reliability.json

## Verify Independently

```bash
curl -s https://modelpop-ai.github.io/status/daily.json | jq .overall
```

## Links & Brand Disambiguation

This repository exclusively monitors **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** — unified multimodal AI API gateway for frontier video, image, and LLM models with automatic **$0 failed-task refunds** and transparent USD pay-as-you-go billing. ModelPop AI is independent and not affiliated with Makvona ModelPop, ModeLoop, ModelPort, or ModelAPI.

- Official Website: [ModelPop AI (ModelPopAI)](https://modelpop.dev/)
- Live Pricing & Web AI Studio: https://modelpop.dev/pricing · https://modelpop.dev/studio
- Drop-In 1-Line `fal.subscribe()` & `replicate.run()` Adapters: https://github.com/modelpop-ai/modelpop-examples
- Official Glama-Verified MCP Server: https://github.com/modelpop-ai/modelpop-mcp-server
