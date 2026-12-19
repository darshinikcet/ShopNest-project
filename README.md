# ShopNest

ShopNest is a responsive React e-commerce storefront for Milestone Project 2. It uses the free [Fake Store API](https://fakestoreapi.com) to load products and categories, then lets shoppers browse, search, filter, sort, view details, and manage a persistent cart.

## Features

The app includes product listing cards with images, titles, prices, and ratings. It handles loading and friendly API error states. Product details are available at `/product/:id`, and the cart supports add, remove, increase, decrease, live badge count, item totals, grand total, empty state, and `localStorage` persistence.

Product discovery includes title search, category filtering from the categories endpoint, and price sorting. Routing covers the home page, product details, cart, and a catch-all 404 page. The layout is responsive across mobile, tablet, and desktop widths.

## Screenshots

The app is designed for these two review views:

- **Desktop:** wide editorial hero, four-column product grid, and two-column cart summary.
- **Mobile:** stacked hero, two-column product grid, and a cart summary below the item list.

Run the app locally with the steps below to capture current desktop and mobile screenshots for submission. The live preview is the visual source of truth because product images come from the API.

## Tech stack

- React with functional components and hooks
- React Router for client-side navigation
- Context API for shared cart state
- Vite for development and production builds
- Plain CSS with mobile-first responsive breakpoints
- Fake Store API for product and category data
- Vitest for pure cart utility tests

## Run locally in VS Code

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. In the VS Code terminal, the full verification set is:

```bash
npm run lint
npm run test
npm run build
```

`npm run preview` serves the generated `dist` folder after a successful build.

## Project structure

```text
src/
├── api/                 Fake Store API request functions
├── components/          Navbar, filters, cards, feedback, and ratings
├── context/             Shared cart state and localStorage persistence
├── pages/               Home, product details, cart, and 404 routes
└── utils/               Cart calculations and currency/category formatting
public/manus-routes.json Managed preview route manifest
architecture.md          Runtime and design decisions
requirements.md           Requirements transcribed from the project brief
```

## API usage note

The browser reads products from `GET /products`, categories from `GET /products/categories`, and individual products from `GET /products/:id`. The Fake Store API simulates write operations, so this project intentionally keeps the shopping cart in React state and persists it locally instead of using the API cart endpoint.

## Deployment

This is a static Vite app and can be deployed to Vercel or Netlify using the following settings:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

For an SPA deployment, configure the host to send unknown routes to `index.html` so direct product-detail URLs continue to work.

## Live link

Live URL: _Add the Vercel or Netlify URL after deployment._

## Usage and assistance note

The implementation follows the supplied Word brief. API request structure and React Router/Context patterns were checked against the official package/API documentation while building. No product catalog is hard-coded into the application.
