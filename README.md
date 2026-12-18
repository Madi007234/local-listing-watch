# Local Listing Watch

Use this when you have a CSV of listings and want to see what fits a budget without opening every row. Set a budget, optionally add an area filter, and review the deduplicated shortlist.

## Run locally

You need Node.js 22 or later. Download the ZIP from GitHub and extract it, or run:

```bash
git clone https://github.com/Madi007234/local-listing-watch.git
cd local-listing-watch
npm start
```

Open [http://127.0.0.1:3090](http://127.0.0.1:3090). Click **Load sample**, then **Run workflow**. Click **Export JSON** to save the result. There is no need to run `npm install`.

### Запуск на Windows

1. Установи Node.js 22 или новее и распакуй ZIP.
2. Дважды нажми `START-WINDOWS.cmd` или открой PowerShell в папке проекта и выполни `npm start`.
3. Открой `http://127.0.0.1:3090`, нажми **Load sample**, затем **Run workflow**.

Если PowerShell не запускает `npm.ps1`, используй `npm.cmd start`. Если порт занят, выполни две команды и открой `http://127.0.0.1:3100`:

```powershell
$env:PORT = "3100"
npm start
```

## Example

The example includes a duplicate and a listing over budget. When you filter by area, the report shows how many listings remain and their minimum, median, and maximum prices. See the [sample input](examples/input.json), [example report](docs/example-report.md), and [JSON result](examples/report.json).

To run the same sample from the terminal:

```bash
npm run cli -- examples/input.json
```

### Optional Telegram digest

Set the budget with `$env:ATLAS_BUDGET_KZT = "150000"` in PowerShell, then run `npm run cli -- listing-digest examples/listings.csv` to preview. To send to your own configured chat, set `ATLAS_TELEGRAM_TOKEN` and `ATLAS_TELEGRAM_CHAT_ID` and append `--send`. Keep these values out of Git.

## Optional Ollama explanation

The report works without a model. To ask a local Ollama model to explain a report, set `ATLAS_OLLAMA_MODEL` to an installed model, restart the app, then click **Explain with local Ollama** after running the report. Compare any suggestions with the report before acting on them.

## Limits and privacy

The figures describe only the supplied shortlist, not the rental market. The app does not scrape sites or send any messages by default. The CLI can preview a Telegram digest, and sends only if you configure your own bot and explicitly append --send. The report runs locally. No information leaves your computer unless you explicitly use an optional connector. The app listens on loopback only.

## Tests and license

Run `npm test` or `npm run test:coverage`. GitHub Actions runs the tests on Windows and Linux using Node.js 22 and 24. Optional integrations are tested with mocks. [MIT license](LICENSE).
