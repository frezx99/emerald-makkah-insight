# Makkah Twin

**An AI-powered digital twin concept for smarter crowd and city management in Makkah.**

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

## Overview

Makkah Twin is an interactive command-center dashboard created as a hackathon prototype. It explores how a digital twin could help decision-makers understand crowd density, traffic flow, neighborhood risk levels, and predicted congestion across Makkah.

The project combines a bilingual Arabic–English interface with simulated analytics and alerts to demonstrate how city data could be presented in one operational view.

> [!IMPORTANT]
> **Prototype disclaimer:** This application uses simulated and hard-coded demonstration data. It is not connected to any government entity, security authority, emergency-response service, camera network, sensor network, or live crowd-management system. Displayed predictions, population figures, alerts, dispatch actions, model specifications, and operational metrics must not be treated as official or real-time information.

## Features

- Command-center dashboard with key city indicators
- Neighborhood density and risk matrix
- Simulated crowd and traffic-flow monitoring
- Prototype AI prediction and alert feed
- Neighborhood-specific smart analysis
- Responsive dark-mode interface
- Arabic and English content
- Interactive charts and data visualizations

## Technology Stack

- **React 19** — user interface
- **TypeScript** — type-safe development
- **TanStack Start and Router** — application framework and routing
- **Tailwind CSS 4** — styling and responsive layout
- **Recharts** — charts and visual analytics
- **Lucide React** — interface icons
- **Vite** — development and build tooling
- **Bun** — package management and lockfile

## Data and AI Status

This repository demonstrates the **interface and product concept** only.

- Neighborhood figures are locally defined sample values.
- Alerts are generated from a predefined simulation pool.
- No external APIs, databases, cameras, sensors, or official datasets are connected.
- No production AI model is included or executed by this application.
- Labels such as predictions, dispatch actions, confidence scores, and latency are illustrative.

Any future production version would require verified data sources, formal authorization, privacy and cybersecurity controls, model validation, and coordination with the appropriate authorities.

## Getting Started

### Prerequisites

Install one of the following:

- [Bun](https://bun.sh/), or
- [Node.js](https://nodejs.org/) with npm

### Installation with Bun

```bash
git clone https://github.com/frezx99/emerald-makkah-insight.git
cd emerald-makkah-insight
bun install
bun run dev
```

### Installation with npm

```bash
git clone https://github.com/frezx99/emerald-makkah-insight.git
cd emerald-makkah-insight
npm install
npm run dev
```

Open the local address shown in the terminal, typically `http://localhost:3000` or the port selected by Vite.

## Available Commands

| Command | Purpose |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Create a production build |
| `bun run preview` | Preview the production build locally |
| `bun run lint` | Run ESLint checks |
| `bun run format` | Format the project with Prettier |

The same commands can be run with `npm run` instead of `bun run`.

## Project Structure

```text
src/
├── components/
│   ├── MakkahTwinDashboard.tsx  # Main dashboard and views
│   └── ui/                      # Reusable interface components
├── hooks/                       # React hooks
├── lib/
│   ├── makkah-data.ts           # Simulated neighborhood data and alerts
│   └── utils.ts                 # Shared utilities
├── routes/                      # Application routes
├── server.ts                    # Server entry and error handling
└── styles.css                   # Global styles and design system
```

## Future Development

- Replace simulated values with authorized and validated data sources
- Add geospatial mapping and time-series analysis
- Develop and validate predictive models
- Add role-based access and audit logging
- Implement privacy, security, and data-governance controls
- Add Arabic localization across all interface elements
- Conduct usability and accessibility testing

## Responsible Use

Makkah Twin is intended for education, ideation, and prototype demonstration. It must not be used for operational crowd control, emergency decisions, public-safety guidance, or representations of official Makkah conditions without formal validation and authorization.

## Repository

[View the source code on GitHub](https://github.com/frezx99/emerald-makkah-insight)

## License

No open-source license has been added yet. Unless a license is provided, the repository remains protected by standard copyright rules and should not be reused or redistributed without permission.

