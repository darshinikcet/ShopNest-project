# ShopNest requirements

## Product goal

Build a responsive e-commerce front end with React for Milestone Project 2. Use the free Fake Store API as the data source. Users must be able to explore products, view details, add products to a client-side cart, and manage an accurate total.

## Required features

- Fetch and display all products from `GET https://fakestoreapi.com/products`.
- Show product image, title, price, and rating on reusable product cards.
- Show a loading indicator while API requests are pending.
- Show a friendly message when an API request fails.
- Open product details at `/product/:id` with description, image, category, price, and rating.
- Add products to the cart from product cards and product details.
- Provide a cart page at `/cart` with images, titles, prices, quantities, increase/decrease controls, remove actions, item totals, and grand total.
- Show a live cart item-count badge in the navigation bar.
- Support routes for home/product listing, product details, cart, and a 404 page.
- Work on mobile, tablet, and desktop layouts.
- Filter by categories from `GET /products/categories`.
- Search by product title as the user types.
- Sort by price from low to high or high to low.
- Persist the cart through refresh with `localStorage`.
- Show an empty cart state with a “Continue Shopping” link.

## Technical rules

- Use React, React Router, Context API, functional components, hooks, and plain CSS.
- Fetch product data from the API. Do not hard-code the product list.
- Keep cart state in React state. Do not use the API cart endpoints for the application cart.
- Keep components reusable and use stable keys when rendering lists.
- Do not use class components or a UI component library.

## Deliverables

- A GitHub-ready repository with a `.gitignore` that excludes `node_modules`.
- A deployable React app suitable for Vercel or Netlify.
- A complete `README.md` with project description, features, screenshots, tech stack, setup steps, live-link placeholder, and API/usage note.
- Meaningful Git commits for the project history.
- A short demo walkthrough can be recorded by the learner if requested by the trainer.
