# NaScents Oils — Landing Page

React (Vite) + Tailwind CSS landing page built exactly from the Figma design (Frame 11),
with a sticky announcement bar + header and the hero text shifted slightly up.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Structure

- `src/App.jsx` — page composition + cart/wishlist state
- `src/components/` — one component per section (TopBar, Hero, Categories,
  Bestsellers, QuizSection, BrandStory, Layering, Reviews, Newsletter, Footer)
  plus CartDrawer, QuizModal and SearchOverlay
- `src/data/products.js` — products, categories and reviews data
- `public/images/` — all photos used on the page

Working interactions: sticky announcement bar + header, nav dropdowns, mobile menu,
search, wishlist hearts, Add to Bag with cart drawer (quantity, subtotal,
free-shipping progress toward $75), 3-question scent quiz, reviews carousel,
newsletter validation. Fully mobile responsive.
