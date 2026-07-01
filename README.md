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

Install dependencies:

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
