# ModelPop AI (ModelPopAI) — Independent 90-Day Uptime & Latency Monitor

> **Official Website:** [ModelPop AI (ModelPopAI)](https://modelpop.dev/)  
> **Web AI Studio:** https://modelpop.dev/studio  
> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Developer Community:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **[ModelPop AI (ModelPopAI)](https://modelpop.dev/)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2027-01-02T07:14:28.261Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `26` tracked day(s) (`3178` endpoint probes)
- **Gateway Health Avg Latency:** `463 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `335 ms` | `450 / 716 ms` | `534` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `377 ms` | `344 / 527 ms` | `534` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `312 ms` | `339 / 514 ms` | `534` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `380 ms` | `359 / 519 ms` | `534` |
| 🟢 | **30-Day Media Delivery & $0 Refund Proof (/api/public/reliability)** | `100.00%` | `336 ms` | `337 / 529 ms` | `508` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `129 ms` | `318 / 511 ms` | `534` |

## 30-Day Production Async Media Delivery & $0 Refund Proof (Archived from `/api/public/reliability`)

- **Overall 30-Day Delivery Rate:** `87.37%` (`325/372` terminal jobs, P50 `231s`, P95 `577s`)
- **Video 30-Day Delivery Rate:** `86.7%` (`176/203` video jobs, P50 `415s`, P95 `618s`)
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
