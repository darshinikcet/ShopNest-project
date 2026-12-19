# ShopNest architecture

## Design direction

The storefront uses a **quiet editorial market** direction. It combines warm paper tones, ink-black typography, and a coral signal color so product photography remains the focus.

- **Core principles:** calm browsing, clear hierarchy, useful motion, and strong touch targets.
- **Color philosophy:** a warm canvas makes the interface feel tactile, dark ink keeps reading contrast high, and coral marks actions without turning every element into an alert.
- **Layout paradigm:** a left-aligned editorial rail introduces the collection, while the product grid and cart rows use generous breathing room instead of dense panels.
- **Signature elements:** a small coral brand mark, rounded image frames, and uppercase eyebrow labels create a consistent shop language.
- **Interaction philosophy:** actions provide immediate visual feedback and never hide essential cart information.
- **Animation:** use short opacity and translate transitions for cards and buttons. Avoid motion that delays shopping or shifts layout unexpectedly.
- **Typography system:** system sans-serif for readable product data, with strong display sizing and generous line height for editorial headings.
- **Brand essence:** ShopNest is a calm, practical storefront for people who want to discover useful finds without visual noise. Personality: warm, selective, dependable.
- **Brand voice:** direct and inviting. Example lines: “Find something worth keeping.” and “Your shortlist, in one place.”
- **Wordmark & logo:** the wordmark pairs the ShopNest name with a compact coral nest-dot mark, built in CSS so the identity remains portable.
- **Signature brand color:** coral `#e5654f`.

## Runtime architecture

- Vite serves the React single-page application on port 3000.
- React Router owns `/`, `/product/:id`, `/cart`, and the catch-all 404 route.
- `src/api/products.js` contains the Fake Store API request functions.
- `src/pages/HomePage.jsx` owns listing data, category data, and discovery controls.
- `src/pages/ProductDetailPage.jsx` owns one-product loading and error states.
- `src/context/CartContext.jsx` exposes cart state and mutations to the whole app.
- `src/utils/cart.js` contains pure cart calculations and is covered by Vitest tests.
- CSS is kept in `src/styles.css` with mobile-first breakpoints and no component library.
- `public/manus-routes.json` documents all non-404 routes for the managed preview.
