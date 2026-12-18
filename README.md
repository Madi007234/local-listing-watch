<p align="center"><img src="docs/cover.svg" alt="Local Listing Watch project banner" width="1080"></p>

<p align="center">
 <a href="#quick-start">Quick start</a> · <a href="docs/example-report.md">Example report</a> · <a href="#tests">Tests</a> · <a href="LICENSE">MIT license</a>
</p>

# Local Listing Watch

**Cut duplicate listings. Keep a usable shortlist.** Pasted exports can contain the same apartment several times at different prices. Choose a budget and let the tool keep the lowest-priced copy per matching listing key.

> **At a glance:** Personal decision support · Node.js 22+ · zero npm dependencies · local browser UI, JSON API and CLI.

## Quick start

Use **Code → Download ZIP** and extract the project, or clone it:

```bash
git clone https://github.com/Madi007234/local-listing-watch.git
cd local-listing-watch
npm start
```

Open **http://127.0.0.1:3090**, choose **Load sample**, and select **Run workflow**. On Windows, you can also double-click `START-WINDOWS.cmd`. No `npm install` is required.

Import a CSV with title, area, price and optional photoId, or paste structured listing records.

```bash
npm run cli -- examples/input.json
```

## What the output looks like

The bundled example shows a shortlist, a likely duplicate, and an item over budget. Open the [report walkthrough](docs/example-report.md) or compare the [sample input](examples/input.json) and [raw output](examples/report.json). From the browser, **Export JSON** saves the current result.

## Optional local AI explanation

The base report is deterministic and does not use a model. For a separate explanation, run Ollama locally, set `ATLAS_OLLAMA_MODEL` to a model you already installed, and restart the app. Then select **Explain with local Ollama** after running a report. The explanation is separate from the findings; verify suggestions before relying on them.

**Optional Telegram digest.** Set `ATLAS_BUDGET_KZT` (numeric), then run `npm run cli -- listing-digest examples/listings.csv` for a local preview. To send to your own configured chat, set `ATLAS_TELEGRAM_TOKEN` and `ATLAS_TELEGRAM_CHAT_ID` and append `--send`. Never commit these values.

## Boundaries and data

No marketplace scraping or automatic monitoring. Duplicate grouping is approximate. The optional Telegram action sends only when explicitly invoked from the CLI with your own bot configuration. The Node server listens only on loopback. Reports are not automatically uploaded; labeled optional connectors are the exception and use only the inputs noted in the interface.

## Tests

```bash
npm test
npm run test:coverage
```

Tests cover the bundled report, invalid input, the CLI, browser assets, and the local API. Integration tests for optional providers use mocked responses; no credentials or outbound provider action are required. GitHub Actions runs on Windows and Linux with Node.js 22 and 24.

| Path | Purpose |
|:--|:--|
| `src/agents/listings.js` | Deterministic analysis engine |
| `src/server.js`, `static/` | Loopback-only web workbench |
| `src/cli.js` | Scriptable JSON report |
| `examples/` | Reproducible input and output |
| `tests/` | Workflow tests and integration checks |

[MIT license](LICENSE)
