# ModelPop AI (ModelPopAI) — Independent 90-Day Uptime & Latency Monitor

> **Official Website:** [ModelPop AI (ModelPopAI)](https://modelpop.dev/)  
> **Web AI Studio:** https://modelpop.dev/studio  
> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Developer Community:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2027-01-02T14:39:42.958Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `26` tracked day(s) (`3184` endpoint probes)
- **Gateway Health Avg Latency:** `463 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `345 ms` | `450 / 716 ms` | `535` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `327 ms` | `344 / 527 ms` | `535` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `306 ms` | `339 / 514 ms` | `535` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `460 ms` | `360 / 519 ms` | `535` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `303 ms` | `337 / 529 ms` | `509` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `298 ms` | `318 / 511 ms` | `535` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `87.43%` (`327/374` terminal jobs, P50 `231s`, P95 `600s`)
- **Video 30-Day Delivery Rate:** `86.83%` (`178/205` video jobs, P50 `415s`, P95 `632s`)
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
