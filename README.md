# ModelPop AI (ModelPopAI) — Independent 90-Day Uptime & Latency Monitor

> **Official Website:** [ModelPop AI (ModelPopAI)](https://modelpop.dev/)  
> **Web AI Studio:** https://modelpop.dev/studio  
> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Developer Community:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-29T09:36:26.696Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `22` tracked day(s) (`2980` endpoint probes)
- **Gateway Health Avg Latency:** `462 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `223 ms` | `449 / 699 ms` | `501` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `152 ms` | `343 / 527 ms` | `501` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `158 ms` | `335 / 514 ms` | `501` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `137 ms` | `356 / 517 ms` | `501` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `133 ms` | `335 / 530 ms` | `475` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `162 ms` | `317 / 511 ms` | `501` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `87.96%` (`168/191` terminal jobs, P50 `173s`, P95 `483s`)
- **Video 30-Day Delivery Rate:** `86.79%` (`46/53` video jobs, P50 `200s`, P95 `650s`)
- **Failed-Job $0 Auto-Refund Settlement:** `23/23` (`100%` ledger-matched)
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
