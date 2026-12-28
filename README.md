# ModelPop AI (ModelPopAI) — Independent 90-Day Uptime & Latency Monitor

> **Official Website:** [ModelPop AI (ModelPopAI)](https://modelpop.dev/)  
> **Web AI Studio:** https://modelpop.dev/studio  
> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Developer Community:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-28T15:30:43.393Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `21` tracked day(s) (`2884` endpoint probes)
- **Gateway Health Avg Latency:** `466 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `326 ms` | `451 / 716 ms` | `485` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `154 ms` | `343 / 527 ms` | `485` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `156 ms` | `336 / 514 ms` | `485` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `173 ms` | `358 / 518 ms` | `485` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `157 ms` | `336 / 543 ms` | `459` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `163 ms` | `318 / 532 ms` | `485` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `87.83%` (`166/189` terminal jobs, P50 `175s`, P95 `483s`)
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
