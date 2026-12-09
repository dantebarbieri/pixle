# Pixle

A Wordle-like game for guessing artwork from a pixelated rendering.

Play at <https://dantebarbieri.github.io/pixle/>.

## Development

Use Node.js 24 LTS (24.15.0 or newer; see `.nvmrc`) and npm.

```sh
npm ci
npm start
```

Open <http://localhost:3000/pixle/>. The app uses React, Material UI and Vite.

## Checks and production builds

```sh
npm audit
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

`npm run test:watch` runs interactive tests. `npm run build` type-checks the
project and writes the production site to `dist`. `npm run preview` serves that
build at <http://localhost:4173/pixle/>.

The browser smoke test serves the production build on port 4187 and checks the
Pages base path, image canvas, SVG logo and a complete guessing round. It uses
a local image fixture instead of depending on Wikimedia's uptime.

## GitHub Pages

The **Check and deploy Pixle** workflow runs the checks on pull requests and
pushes to `main`. Successful builds of `main` deploy `dist` using the official
GitHub Pages actions. Set **Settings > Pages > Source** to **GitHub Actions**.
The workflow can also be run manually from the Actions tab.

Vite's base URL is `/pixle/`; the HTML, bundled assets and public files retain
that prefix. Deployment no longer uses the `gh-pages` npm package or a local
`npm run deploy` command.

Dependabot checks npm dependencies and GitHub Actions weekly, grouping compatible
npm updates and security updates separately. Major upgrades remain separate PRs.
