# Network Playground

Network Playground is a professional educational web app for teaching Computer Networks. The first completed lab is **IPv4 Subnet Visualizer**, a visual simulator for IPv4, CIDR and subnetting.

## Stack

- React
- TypeScript
- Vite
- TailwindCSS
- Framer Motion
- Lucide React
- Vitest
- ESLint
- Prettier
- Husky
- lint-staged

## Features

- Modern responsive dashboard with cards for future networking labs.
- Light and dark theme.
- IPv4 and CIDR inputs.
- CIDR slider with automatic calculation.
- Network ID, broadcast, first host, last host and usable hosts.
- Decimal mask, binary mask, wildcard, block size and number of subnets.
- Binary address visualization.
- Visual highlight for network bits, host bits and borrowed bits.
- Animated CIDR changes and borrowed-bit feedback.
- Teacher Mode with all explanations visible.
- Student Mode with answers hidden until "Mostrar solucao".
- Pure mathematical subnetting service with unit tests.

## Getting Started

Install dependencies locally:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

Run lint:

```bash
npm run lint
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## GitHub Pages Deploy

This project is configured for GitHub Pages under the repository name
`network-playground`.

The Vite `base` path is set to:

```ts
base: '/network-playground/';
```

Automatic deployment is handled by GitHub Actions in
`.github/workflows/deploy.yml`.

On every push to the `main` branch, the workflow will:

1. Check out the repository.
2. Set up Node.js 20.
3. Install dependencies with `npm ci`.
4. Build the application with `npm run build`.
5. Upload the `dist` folder as a GitHub Pages artifact.
6. Publish the site automatically to GitHub Pages.

To enable the deployment in GitHub:

1. Open the repository settings.
2. Go to **Pages**.
3. Set **Build and deployment** to **GitHub Actions**.
4. Push to `main`.

After deployment, the app will be available at:

```text
https://<your-github-user>.github.io/network-playground/
```

## Project Structure

```text
src/
  assets/
  components/
    dashboard/
    labs/
    ui/
  data/
  hooks/
  layouts/
  pages/
  services/
  styles/
  types/
  utils/
tests/
```

## Architecture

The subnetting logic lives in `src/services/ipv4Subnetting.ts` as pure functions. React components only handle state, presentation and interaction. This keeps the mathematical domain testable and ready for future labs such as VLSM, routing and packet visualization.

## Quality

The project includes:

- TypeScript strict mode.
- ESLint flat config.
- Prettier formatting.
- Husky pre-commit hook.
- lint-staged for staged file checks.
- Vitest unit tests for subnet math.

## License

MIT
