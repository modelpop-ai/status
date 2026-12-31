# ModelPop AI (ModelPopAI) — Independent 90-Day Uptime & Latency Monitor

> **Official Website:** [ModelPop AI (ModelPopAI)](https://modelpop.dev/)  
> **Web AI Studio:** https://modelpop.dev/studio  
> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Developer Community:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-31T16:42:38.456Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `24` tracked day(s) (`3142` endpoint probes)
- **Gateway Health Avg Latency:** `463 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `405 ms` | `450 / 716 ms` | `528` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `361 ms` | `345 / 527 ms` | `528` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `358 ms` | `340 / 514 ms` | `528` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `291 ms` | `360 / 519 ms` | `528` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `385 ms` | `340 / 529 ms` | `502` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `350 ms` | `319 / 511 ms` | `528` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `86.22%` (`294/341` terminal jobs, P50 `205s`, P95 `577s`)
- **Video 30-Day Delivery Rate:** `83.73%` (`139/166` video jobs, P50 `403s`, P95 `650s`)
- **Failed-Job $0 Auto-Refund Settlement:** `47/47` (`100%` ledger-matched)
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
