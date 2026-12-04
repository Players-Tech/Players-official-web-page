# PLAYERS Technology Website

A responsive React + Vite website for PLAYERS, organized into separate data, shared-component, page, and application files.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
cp .env.example .env
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

The `.env` file is for local configuration and is ignored by Git. Use `.env.example` as the tracked template. Vite variables exposed to the browser must start with `VITE_`; never place private API secrets in a `VITE_` variable.

## Production build
```bash
npm run build
npm run preview
```
The production output is generated in `dist/`.

## Project structure
```text
PLAYERS-Website/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── public/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── data.js
    ├── components/
    │   └── shared.jsx
    └── pages/
        └── pages.jsx
```

## Before publishing
1. Update the GitHub, LinkedIn and X links in `src/data.js` to the official PLAYERS profiles.
2. The portfolio includes clearly labelled demonstration/reference concepts. Keep those labels accurate and replace them with real client work as it becomes available.
3. The contact form validates the enquiry in the browser and prepares a pre-filled email (`mailto:`). It does **not** store or transmit enquiries to a server. Connect a secure backend (for example, a validated API endpoint) before treating it as a production lead form.
4. Review company copy, project claims, privacy notice and legal pages before launch.

## Deployment
This is a static Vite site. Build with `npm run build` and deploy the `dist/` directory to Cloudflare Pages, Vercel, Netlify, or another static hosting provider. Configure the provider's build command as `npm run build` and output directory as `dist`.
