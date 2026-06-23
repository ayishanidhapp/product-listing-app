# ShopVault — Product Listing App

A responsive product listing page built with **Next.js 14 (App Router)**, fetching data from the [FakeStore API](https://fakestoreapi.com/products).

---

## Features

- **Product cards** — image, title, price, category badge, short description, star rating
- **View Details modal** — full product info in an accessible dialog (keyboard + click-outside to close)
- **Search** — real-time filter by product title
- **Category filter** — toggle between All / Electronics / Jewellery / Men's Clothing / Women's Clothing
- **Pagination** — 8 products per page
- **Loading skeleton** — shimmer placeholders while fetching
- **Error state** — clear message if the API call fails
- **Responsive layout** — CSS Grid, works from mobile to widescreen
- Clean, modular architecture: custom hooks, utility helpers, CSS Modules

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | CSS Modules + CSS custom properties |
| Images | `next/image` with remote pattern config |
| Data fetching | Native `fetch` with `AbortController` |
| State | React `useState` / `useMemo` / `useCallback` |

---

## Getting Started

### Prerequisites
- Node.js **18+**
- npm / yarn / pnpm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/product-listing-app.git
cd product-listing-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
src/
├── app/
│   ├── layout.js          # Root layout + metadata
│   ├── page.js            # Entry point
│   └── globals.css        # Global styles & CSS variables
├── components/
│   ├── ProductListingPage  # Top-level page controller
│   ├── Header              # Sticky navbar
│   ├── SearchBar           # Search input + category filters
│   ├── ProductGrid         # Responsive card grid
│   ├── ProductCard         # Individual product card
│   ├── ProductModal        # View Details dialog
│   ├── LoadingSkeleton     # Shimmer loading state
│   ├── ErrorState          # API error display
│   └── Pagination          # Page navigation
├── hooks/
│   └── useProducts.js      # Data fetching + filter logic
└── utils/
    └── helpers.js          # truncate, formatPrice, formatRating, etc.
```

---

## API

Data is fetched from:
```
GET https://fakestoreapi.com/products
```

No API key required.

---

## License

MIT
