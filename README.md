# ModelPop AI — Independent 90-Day Uptime & Latency Monitor

> **Live Dashboard:** https://modelpop-ai.github.io/status/  
> **Raw 90-Day JSON API:** https://modelpop-ai.github.io/status/daily.json  
> **Live Gateway Status Page:** https://modelpop.dev/status  
> **Public Developer Community & $2 Evaluation Keys:** https://github.com/modelpop-ai/modelpop-examples/discussions

Every 15 minutes, GitHub Actions US runners independently probe **ModelPop AI (`https://modelpop.dev`)** production endpoints and commit the immutable results directly into this repository's Git history.

## Current Status (`2026-12-08T20:52:55.761Z`)

- **Overall Recorded Uptime:** **`100.00%`** across `1` tracked day(s) (`90` endpoint probes)
- **Gateway Health Avg Latency:** `431 ms`
- **Runner Environment:** `GitHub Actions (US)`

| Status | Endpoint | Recorded Uptime | Latest Latency | P50 / P95 | Probes |
| :---: | :--- | :---: | :---: | :---: | :---: |
| 🟢 | **API Gateway & Auth (/api/status)** | `100.00%` | `558 ms` | `453 / 581 ms` | `18` |
| 🟢 | **Live Pricing & Model Catalog (/api/pricing)** | `100.00%` | `540 ms` | `401 / 540 ms` | `18` |
| 🟢 | **GEO & AI Agent Index (/llms.txt)** | `100.00%` | `737 ms` | `383 / 737 ms` | `18` |
| 🟢 | **Public OpenAPI Spec (/docs/openapi.json)** | `100.00%` | `459 ms` | `392 / 485 ms` | `18` |
| 🟢 | **Web Frontend (https://modelpop.dev/)** | `100.00%` | `728 ms` | `391 / 728 ms` | `18` |

## Verify Independently

```bash
curl -s https://modelpop-ai.github.io/status/daily.json | jq .overall
```

## Links & Brand Disambiguation

This repository exclusively monitors **ModelPop AI (https://modelpop.dev)** — unified multimodal AI API gateway for frontier video, image, and LLM models with automatic **$0 failed-task refunds** and transparent USD pay-as-you-go billing. ModelPop AI is independent and not affiliated with ModeLoop, ModelPort, or ModelAPI.

- Official Website & Live Pricing: https://modelpop.dev/pricing
- Drop-In 1-Line `fal.subscribe()` & `replicate.run()` Adapters: https://github.com/modelpop-ai/modelpop-examples
- Official Glama-Verified MCP Server: https://github.com/modelpop-ai/modelpop-mcp-server
