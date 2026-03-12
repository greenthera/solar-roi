# Solar ROI Calculator

A professional, fully client-side solar return-on-investment analysis tool built for solar installation companies. Generate accurate financial projections, branded PDF proposals, and share results with customers — all without a backend or internet connection.

---

## Overview

Solar ROI Calculator is a browser-based tool that allows solar installation companies to:

- Perform detailed financial analyses for solar installations during customer meetings
- Produce branded PDF proposals with company logo, colours, and contact information
- Save company defaults so every new quote starts pre-filled
- Work completely offline after the first load (installed as a PWA)

All data is stored in the browser's **localStorage** — nothing is ever sent to a server.

---

## Features

### ROI Calculator
- Real-time calculation as inputs change
- Compound panel degradation applied year-on-year
- Compound electricity price inflation modelled annually
- Split self-consumption vs. grid export at separate tariffs
- Outputs: annual generation, annual savings, payback period, total savings, net profit, ROI %, CO₂ reduction
- Cumulative savings chart with break-even year marker
- Full year-by-year breakdown table

### Company Settings
- Company name, logo (uploaded and stored as base64), address, email, phone, website
- Brand colour picker (primary and secondary) — applied live across the UI
- PDF footer text customisation
- Country/currency selector with one-click preset loading
- Solar assumptions: specific yield, panel degradation, system losses, lifetime
- Financial assumptions: electricity inflation, discount rate, default cost per kW

### Country Presets
- **195 countries** with localised defaults:
  - Currency code and display symbol
  - Typical specific solar yield (kWh/kWp/yr) based on regional irradiance
  - Default electricity price in local currency
  - Electricity price inflation rate
  - Grid CO₂ emission factor (kg CO₂/kWh)

### PDF Report Export
- Fully branded, multi-page A4 PDF generated client-side via jsPDF
- Includes: company header with logo, customer info, system overview, financial results, CO₂ banner, cumulative savings chart, complete year-by-year table, assumptions & disclaimers
- Break-even year highlighted in the table
- "Developed by Shivantra" clickable link on every page footer
- Filename includes company name, customer name, and date

### Settings Import / Export
- Export all settings to `solar-roi-settings.json` for backup or sharing between devices
- Import a settings file to restore configuration instantly

### URL Sharing
- Calculator inputs are encoded as base64 in the URL hash (`#share=…`)
- Copy a shareable link to send the exact scenario to a customer

### Progressive Web App (PWA)
- Installable on desktop and mobile from the browser
- Full offline support via Workbox service worker
- Works on tablets during on-site sales meetings without internet

---

## Technical Implementation

### Stack

| Technology | Purpose |
|---|---|
| **React 18** | Component-based UI with hooks |
| **TypeScript** | Full static typing across all modules |
| **Vite 5** | Build tooling and dev server |
| **TailwindCSS 3** | Utility-first styling |
| **Chart.js 4 + react-chartjs-2** | Cumulative savings line chart |
| **jsPDF 2** | Client-side PDF generation |
| **html2canvas** | Chart canvas → PNG for PDF embed |
| **Lucide React** | Icon set |
| **vite-plugin-pwa** | Service worker and PWA manifest |

### Project Structure

```
src/
├── components/
│   ├── Layout.tsx          — Sidebar + main content wrapper
│   ├── Sidebar.tsx         — Responsive navigation with brand colour support
│   └── SavingsChart.tsx    — Chart.js line chart with break-even annotation
├── pages/
│   ├── Calculator.tsx      — ROI calculator UI, results cards, table
│   ├── Settings.tsx        — Company settings form with country presets
│   └── About.tsx           — App overview, methodology, privacy policy
├── hooks/
│   ├── useSettings.ts      — localStorage settings state + CSS variable injection
│   └── useCalculator.ts    — Calculator form state, ROI runner, URL encode/decode
├── utils/
│   ├── roiCalculator.ts    — Core financial mathematics (pure functions)
│   ├── storage.ts          — Typed localStorage read/write, import/export JSON
│   └── pdfGenerator.ts     — Multi-page branded PDF layout via jsPDF
└── data/
    └── countries.json      — 195-country preset dataset
```

### ROI Calculation Model

All calculations are performed in `src/utils/roiCalculator.ts` as pure, testable functions.

```
Annual Generation  = System Size (kWp) × Specific Yield (kWh/kWp/yr)

Year N Generation  = Annual Generation × (1 − Degradation%) ^ (N−1)

Year N Elec Price  = Base Price × (1 + Inflation%) ^ (N−1)

Year N Savings     = Self-consumed kWh × Year N Price
                   + Exported kWh × Year N Export Tariff

Payback Period     = System Cost ÷ Year-1 Annual Savings

Total Savings      = Σ Year N Savings  (N = 1 to Lifetime)

Net Profit         = Total Savings − System Cost

ROI                = Net Profit ÷ System Cost × 100%

CO₂ Reduction      = Total Lifetime Generation × 0.5 kg/kWh ÷ 1000  (tonnes)
```

### Brand Colour System

Company brand colours are stored in settings and injected as CSS custom properties on `<html>`:

```css
--color-brand-primary:   /* e.g. #f59e0b */
--color-brand-secondary: /* e.g. #0ea5e9 */
```

All themed components reference these properties, so changing colours in Settings updates the entire UI instantly without a page reload.

### PDF Generation

The PDF is built programmatically using jsPDF's drawing API — no DOM capture except for the chart. The process:

1. Draw the header band with company logo, name, and contact details
2. Render system overview, financial results, and CO₂ banner as positioned boxes
3. Embed the Chart.js canvas as a PNG image via `chart.toBase64Image()`
4. Render the full year-by-year table, adding new pages automatically when content overflows
5. Stamp all page footers once the total page count is known

### Data Persistence

```
localStorage key: "solar_roi_settings"
Value: JSON-serialised CompanySettings object
```

New fields added in future versions are merged with `DEFAULT_SETTINGS` on load, so existing stored data is never lost on update.

### URL Sharing

Calculator inputs are serialised to JSON, URI-encoded, then base64-encoded and appended to the URL hash:

```
https://your-domain.com/#share=<base64-encoded-inputs>
```

On load, the hash is detected and decoded to pre-populate the calculator form.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run build
```

Output is written to `dist/`. The folder is fully self-contained and can be served from any static file host.

### Deploy to GitHub Pages

Deploy manually to the `gh-pages` branch using the `gh-pages` package:

```bash
npm install
npm run deploy
```

This builds with the correct base path and publishes `dist/` to the `gh-pages` branch.

In GitHub repo settings, set:

1. **Settings → Pages**
2. **Source**: Deploy from a branch
3. **Branch**: `gh-pages` (root)

Your app will be available at:

```
https://<username>.github.io/<repository-name>/
```

---

## Privacy

- All user data (settings, inputs) is stored exclusively in **browser localStorage**
- No data is ever transmitted to any external server
- **Google Analytics** is used for anonymous usage statistics (page views and feature interactions)
- No personally identifiable information is collected
- No accounts or login required

---

## Developer

**Shivantra Solutions Private Limited**

Shivantra is a software consultancy and development organisation, delivering customised software development and integrations of existing systems. With over a decade of experience building everything from simple websites to complex enterprise applications.

- Website: [shivantra.com](https://shivantra.com)
- Email: [contact@shivantra.com](mailto:contact@shivantra.com)

---

© 2023 – present Shivantra Solutions Private Limited
