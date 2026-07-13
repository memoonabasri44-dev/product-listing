# Product Listing Page

Dynamic Product Listing built with React + Vite — Week 2, Monday task.

## What's included
- An array of 12 products (`src/products.js`)
- A reusable `ProductCard` component
- Products rendered dynamically using `.map()`

## Why React needs keys
When React re-renders a list, it uses the `key` prop to match each item
in the new list back to the same item in the old list. Without a stable,
unique key, React can't tell which items were added, removed, or reordered,
so it may re-render items incorrectly or lose their internal state
(like input values). Using an array index as a key works but is unreliable
if items are added/removed/reordered, since indexes shift. A stable unique
id (like `product.id`) is the recommended key.

## Setup

```bash
npm install
npm run dev
```

## Push to GitHub

```bash
git init
git add .
git commit -m "Week 2 Monday task: Dynamic Product Listing Page"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

## Deploy with GitHub Pages

1. Update `base` in `vite.config.js` to match your repo name:
   ```js
   base: '/<your-repo-name>/',
   ```
2. Run:
   ```bash
   npm run deploy
   ```
3. On GitHub: repo → Settings → Pages → Branch → select `gh-pages` → Save
