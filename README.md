**Español** · [English](README.en.md)

<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo/logo-oscuro.svg">
    <img alt="Demo Bolsa" src="docs/logo/logo-claro.svg" width="420">
  </picture>
</h1>

<p align="center">Cotizaciones de acciones de EE. UU., en un vistazo.</p>

<p align="center">
  <a href="https://demobolsa-31.web.app/"><strong>Visitar el sitio →</strong></a>
</p>

Aplicación web integrada con la API de [Twelve Data](https://twelvedata.com/): muestra precios y gráficos de cuatro acciones sin exponer la clave de acceso, y sigue funcionando aunque la API falle.

[![CI](https://github.com/hrking31/DemoBolsa/actions/workflows/ci.yml/badge.svg)](https://github.com/hrking31/DemoBolsa/actions/workflows/ci.yml)

## Capturas

<p align="center">
  <img src="docs/capturas/pc.png" alt="Lista de acciones y gráfico del día en tema oscuro, en un computador" width="100%">
</p>

<p align="center">
  <img src="docs/capturas/movil.png" alt="Gráfico del día en tema oscuro, en un celular" width="28%">
</p>

<details>
<summary><b>Ver capturas de la vista mensual y el tema claro</b></summary>

<p align="center">
  <img src="docs/capturas/pc-mes.png" alt="Gráfico del último mes en tema oscuro, en un computador" width="100%">
</p>

<p align="center">
  <img src="docs/capturas/pc-claro.png" alt="Gráfico del día en tema claro, en un computador" width="100%">
</p>

</details>

## Funciones

| | |
|---|---|
| 📈 **Cotizaciones** | Precio, variación y mini gráfico de IBM, Apple, Microsoft y Alphabet |
| 🔍 **Gráfico detallado** | Vista de 1 día o 1 mes, con el valor de cada punto |
| 🕒 **Estado del mercado** | Indica si la bolsa de Nueva York está abierta o cerrada |
| 🔒 **Clave protegida** | Un intermediario propio la guarda en el servidor |
| 🛟 **Respaldo** | Si la API falla, muestra la última copia o datos de ejemplo, con aviso |
| 🌗 **Temas** | Claro y oscuro |
| 🌎 **Idiomas** | Español e inglés |
| 📱 **Adaptable** | Celulares, tabletas y computadores, con navegación por teclado |
| 📲 **Instalable** | Se instala como app, abre sin conexión y avisa cuando hay versión nueva |

## Tecnologías

JavaScript · React 19 · Vite · Tailwind CSS 4 · Chart.js · i18next · Cloudflare Workers · Vitest · Testing Library · GitHub Actions · Firebase Hosting

## Cómo funciona

1. La app pide los precios a un intermediario propio en Cloudflare.
2. El intermediario agrega la clave y consulta a Twelve Data.
3. Las respuestas se guardan un tiempo para no gastar el límite de consultas.
4. Si algo falla, se muestra la última copia guardada o datos de ejemplo.

## Probar en local

Requisito: Node.js 22.12 o superior.

```bash
git clone https://github.com/hrking31/DemoBolsa.git
cd DemoBolsa
npm install
npm run dev      # http://localhost:5173
```

## Variables de entorno

No hace falta configurar nada: [`.env`](.env) ya apunta al intermediario publicado. Para cambiarlo, copia [`.env.example`](.env.example) como `.env.local` y completa una opción:

| Variable | Para qué sirve |
|---|---|
| `VITE_API_PROXY_URL` | Dirección de tu propio intermediario (carpeta [`worker/`](worker/)) |
| `VITE_TWELVE_DATA_API_KEY` | Clave de Twelve Data para llamar directo. Solo para desarrollo: queda visible en el navegador |

## Pruebas

| Comando | Qué hace |
|---|---|
| `npm test` | Ejecuta las 66 pruebas; ninguna llama a la API real |
| `npm run lint` | Revisa el código |
| `npm run build` | Compila la app |

## Licencia

El código se publica bajo la licencia [MIT](LICENSE). © 2026 Hernando Rey. Los datos de mercado de Twelve Data no están cubiertos por esta licencia.

---

<p align="center">
  <a href="https://hernandorey-31.web.app/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/firma-es-oscuro.svg">
      <img alt="Hernando Rey, Desarrollador Full Stack e Ingeniero Electrónico" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/firma-es-claro.svg" width="100%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://hernandorey-31.web.app/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-portafolio-oscuro.svg"><img alt="Portafolio" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-portafolio-claro.svg" height="41"></picture></a>
  <a href="https://www.linkedin.com/in/hernandorey/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-linkedin-oscuro.svg"><img alt="LinkedIn" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-linkedin-claro.svg" height="41"></picture></a>
  <a href="https://github.com/hrking31"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-github-oscuro.svg"><img alt="GitHub" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-github-claro.svg" height="41"></picture></a>
  <a href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=hrking31@gmail.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-correo-oscuro.svg"><img alt="hrking31@gmail.com" src="https://raw.githubusercontent.com/hrking31/hrking31/main/firma/boton-correo-claro.svg" height="41"></picture></a>
</p>
