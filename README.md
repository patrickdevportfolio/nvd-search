# NVD Search

A React and TypeScript app for finding public vulnerability records in the National Vulnerability Database.

## Run locally

Use Node.js 24 and npm. From the project directory:

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Try **Safari**, select a filter, then open a CVE. The back link restores the search, filters and page. The search URL is shareable, and you can open a CVE URL directly. Dark mode is the default and your choice is stored in the browser.

## Checks

```sh
npm run format
npm run format:check
npm test
npm run typecheck
npm run lint
npm run build
```

Use `npm run test:watch` while developing and `npm run preview` to serve the production build. Tests use mock NVD responses and do not call the live API.

## Design

- Vite, React Router, Material UI and RTK Query. The API types and the simpler view models live separately.
- Search submits after a 350 ms pause, or immediately on Enter or Search. RTK Query caches requests by keyword, filters and page. Each request fetches ten results.
- NVD searches vulnerability descriptions. The severity filter uses CVSS v3. Exact phrase applies to multiple words. A single word can match the start of a longer word.
- Live searches require internet access and are subject to NVD availability and limits. The app uses public data without an API key.
- Vite forwards `/api/nvd/cves` to the NVD CVE API during local development and preview. The same-origin route preserves HTTP errors such as 429 for the browser.
- A production host must forward `/api/nvd/cves` to `https://services.nvd.nist.gov/rest/json/cves/2.0`, preserving query parameters and status codes, and serve the app shell for direct navigation to `/cve/:cveId`.

[Read the NVD API documentation](https://nvd.nist.gov/developers/vulnerabilities).
