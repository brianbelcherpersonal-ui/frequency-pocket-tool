# Frequency Pocket Tool

Web app for frequency search of wireless model types and band variants.

## What it does

- **By frequency** — enter a center frequency (MHz) and see which manufacturer / family / band codes cover it
- **By low–high range** — mark a window and get manufacturer / model suggestions that work in that span
- **By ZIP / city** — enter a ZIP to list avoid frequencies within 25 miles (seed metros + national bands), or search by city/state
- Active location persists across tabs and flags conflicts on frequency / range / model results
- Spectrum strip shows matching bands, search markers/zones, license avoid overlays, and optional local RF scan waveforms (checkbox toggle)

## Location license data

`data/licenses.js` includes national protected bands, some state public-safety blocks, and metro seed lists (Nashville, Atlanta, Chicago, NYC, LA, Dallas, etc.). This is **not** a live FCC ULS feed — always verify on [FCC ULS](https://www.fcc.gov/wireless/systems-utilities/universal-licensing-system) before deployment.

## Run it

**Easiest (Mac):** double-click `start.command` — it starts a local server and opens your browser.

Or from Terminal:

```bash
ruby -run -ehttpd . -p5173 -b 127.0.0.1
```

Then open [http://127.0.0.1:5173](http://127.0.0.1:5173).

A ready-to-test zip is also available as `Frequency-Pocket-Tool.zip` (includes the launcher). Unzip it, then double-click `start.command`. Do **not** open `index.html` directly via File → Open; use the local server so scripts load correctly.

The entry page (`index.html`) asks for first name, last name, a valid email, and what to do first, then opens `app.html` on that workflow.

## Data

Seed catalog lives in `data/models.js`. Ranges are approximate (USA-oriented) for coordination planning — verify against manufacturer band charts before deployment.

## Note

Git could not be initialized on this machine because Apple Command Line Tools are not installed (`xcode-select`). Install them if you want version control:

```bash
xcode-select --install
```
