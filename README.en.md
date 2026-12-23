[Español](README.md) · **English**

<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-oscuro.svg">
    <img alt="Demo Bolsa" src="docs/logo/logo-claro.svg" width="420">
  </picture>
</h1>

<p align="center">US stock quotes at a glance.</p>

<p align="center">
  <a href="https://demobolsa-31.web.app/"><strong>Visit the site →</strong></a>
</p>

A web app integrated with the [Twelve Data](https://twelvedata.com/) API: it shows prices and charts for four stocks without exposing the access key, and keeps working even when the API fails.

[![CI](https://github.com/hrking31/DemoBolsa/actions/workflows/ci.yml/badge.svg)](https://github.com/hrking31/DemoBolsa/actions/workflows/ci.yml)

## Screenshots

<p align="center">
  <img src="docs/capturas/pc.png" alt="Stock list and intraday chart in dark mode, on a computer" width="100%">
</p>

<p align="center">
  <img src="docs/capturas/movil.png" alt="Intraday chart in dark mode, on a phone" width="28%">
</p>

<details>
<summary><b>See the monthly view and light theme</b></summary>

<p align="center">
  <img src="docs/capturas/pc-mes.png" alt="Last month chart in dark mode, on a computer" width="100%">
</p>

<p align="center">
  <img src="docs/capturas/pc-claro.png" alt="Intraday chart in light mode, on a computer" width="100%">
</p>

</details>

## Features

| | |
|---|---|
| 📈 **Quotes** | Price, change and sparkline for IBM, Apple, Microsoft and Alphabet |
| 🔍 **Detailed chart** | 1-day or 1-month view, with the value of each point |
| 🕒 **Market status** | Shows whether the New York market is open or closed |
| 🔒 **Protected key** | My own proxy keeps it on the server |
| 🛟 **Fallback** | If the API fails, it shows the last copy or sample data, clearly labeled |
| 🌗 **Themes** | Light and dark |
| 🌎 **Languages** | Spanish and English |
| 📱 **Responsive** | Phones, tablets and computers, with keyboard navigation |
| 📲 **Installable** | Installs as an app, opens offline and tells you when there is a new version |

## Tech stack

JavaScript · React 19 · Vite · Tailwind CSS 4 · Chart.js · i18next · Cloudflare Workers · Vitest · Testing Library · GitHub Actions · Firebase Hosting

## How it works

1. The app requests prices from my own proxy on Cloudflare.
2. The proxy adds the key and queries Twelve Data.
3. Responses are cached for a while to stay within the request limit.
4. If something fails, the last saved copy or sample data is shown.

## Running it locally

Requirement: Node.js 22.12 or later.

```bash
git clone https://github.com/hrking31/DemoBolsa.git
cd DemoBolsa
npm install
npm run dev      # http://localhost:5173
```

## Environment variables

No setup needed: [`.env`](.env) already points to the published proxy. To change it, copy [`.env.example`](.env.example) to `.env.local` and fill in one option:

| Variable | Purpose |
|---|---|
| `VITE_API_PROXY_URL` | URL of your own proxy ([`worker/`](worker/) folder) |
| `VITE_TWELVE_DATA_API_KEY` | Twelve Data key to call the API directly. Development only: it is visible in the browser |

## Tests

| Command | What it does |
|---|---|
| `npm test` | Runs the 66 tests; none of them call the real API |
| `npm run lint` | Lints the code |
| `npm run build` | Builds the app |

## License

The code is released under the [MIT](LICENSE) license. © 2026 Hernando Rey. Market data from Twelve Data is not covered by this license.

---

<p align="center">
  <a href="https://hernandorey-31.web.app/en">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/firma-en-oscuro.svg">
      <img alt="Hernando Rey, Full Stack Developer and Electronics Engineer" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/firma-en-claro.svg" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://hernandorey-31.web.app/en"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-portfolio-oscuro.svg"><img alt="Portfolio" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-portfolio-claro.svg" height="41"></picture></a>
  <a href="https://www.linkedin.com/in/hernandorey/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-linkedin-oscuro.svg"><img alt="LinkedIn" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-linkedin-claro.svg" height="41"></picture></a>
  <a href="https://github.com/hrking31"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-github-oscuro.svg"><img alt="GitHub" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-github-claro.svg" height="41"></picture></a>
  <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=hrking31@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-correo-oscuro.svg"><img alt="hrking31@gmail.com" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-correo-claro.svg" height="41"></picture></a>
</p>
