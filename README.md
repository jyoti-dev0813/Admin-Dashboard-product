# Nexora Admin

Nexora Admin is a premium React admin dashboard template for SaaS products, startups, and agencies. It includes a complete application shell, commerce modules, analytics, and a reusable component library.

This repository is a **frontend demo**. Authentication, billing, and persistence are simulated in the browser. No production backend is included.

## Demo

| Field | Value |
| --- | --- |
| Email | `zara.a@example.net` |
| Password | `NexoraDemo1!` |

Open the login page and use **Use demo account** to enter the workspace.

## Features

- Collapsible navy sidebar, top bar, global search, notifications, and profile menu
- Light and dark themes with persisted preference
- Dashboard and analytics with interactive charts
- Users, products, orders, customers, and invoices with CRUD, filters, and CSV export
- Reports, calendar, messages, and settings
- Login, register, forgot password, reset password, and email verification UI
- Product landing page with pricing placeholders
- Centralized branding, mock data, routes, and TypeScript types

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Lucide React
- Recharts
- React Hook Form and Zod
- Zustand
- TanStack Table
- Local mock data and LocalStorage

## Getting started

```bash
npm install
npm run dev
```

The app runs at [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Typecheck and create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

## Project structure

```text
src/
  components/     Layout and reusable UI
  config/         Branding, navigation, and routes
  data/           Mock records
  pages/          Application and marketing screens
  stores/         Auth, theme, UI, and persisted demo data
  types/          Shared TypeScript models
docs/             Installation, customization, and deployment notes
```

## Customization

1. Update `src/config/branding.ts` to change product name, logo mark, colors, font, and demo credentials.
2. Update `src/config/navigation.ts` to change sidebar items.
3. Replace records in `src/data/mock.ts`.
4. Adjust design tokens in `src/index.css`.

See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md) for more detail.

## Documentation

- [Installation](docs/INSTALLATION.md)
- [Customization](docs/CUSTOMIZATION.md)
- [Components](docs/COMPONENTS.md)
- [Feature list](docs/FEATURES.md)
- [Deployment](docs/DEPLOYMENT.md)

## Deployment

```bash
npm run build
```

Upload the `dist` directory to any static host and configure SPA fallback to `index.html`.

## License

See [LICENSE.md](LICENSE.md). This template does not include a payment integration. Landing page purchase buttons are placeholders.
