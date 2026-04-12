# Aura Microfrontend Ecosystem

Welcome to the **Aura** monorepo, a high-performance microfrontend (MFE) ecosystem built with **Turborepo** and **Next.js Multi-Zones**.

## 🚀 Architecture Overview

This project uses a "Multi-Zone" architecture where multiple Next.js applications are stitched together into a single user experience. 

### Apps Structure
- **Shell (`apps/shell`)**: The entry point. It manages routing and serves as a proxy for all sub-applications.
- **Marketing (`apps/marketing`)**: A dedicated zone for landing pages, branding, and conversion.
- **Dashboard (`apps/dashboard`)**: A private, high-interaction zone for user tools and data management.

### Ports Mapping
| App | Port | Route |
| :--- | :--- | :--- |
| **Shell** | `3002` | `/` (Host) |
| **Marketing** | `3000` | `/marketing` |
| **Dashboard** | `3001` | `/dashboard` |

## 🛠 Navigation Flow

The ecosystem supports **Bi-directional Navigation**. Every application shares a global `Navbar` component from `packages/ui`. 

1. **Host Discovery**: Access the platform via `http://localhost:3002`.
2. **Proxying**: When you navigate to `/marketing`, the **Shell** proxies the request to the **Marketing** app running on port 3000.
3. **Seamless Transition**: Because all apps use the same domain (`localhost:3002`) in your browser and share the same `Navbar`, the transition between ports is completely transparent to the user.

## 📦 Shared Packages
- **`@repo/ui`**: Contains the shared design system (Navbar, Button, Card) and global CSS variables for Glassmorphism.
- **`@repo/typescript-config`**: Shared TS configurations.
- **`@repo/eslint-config`**: Shared linting rules.

## 🚦 Getting Started

To run the entire ecosystem in development mode:

```bash
npm install
npm run dev
```

Turborepo will concurrently start all microfrontends. You can verify the routing by clicking the links in the top navigation bar.

## 💎 Design System
The project uses a premium **Glassmorphic** design system defined in `packages/ui/src/styles.css`. This system provides consistency in blurring, borders, and smooth transitions across independent applications.
