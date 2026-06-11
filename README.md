# ⚡ ShopZone – E-Commerce Landing Page

A professional UI-only e-commerce landing page built with **React + Vite**.

## 📁 Project Structure

```
shopzone/
├── index.html                  # App entry HTML
├── vite.config.js              # Vite configuration
├── package.json                # Dependencies & scripts
├── .gitignore
├── README.md
└── src/
    ├── main.jsx                # React DOM entry point
    ├── App.jsx                 # Root component (state & logic)
    ├── App.module.css          # App-level styles
    ├── index.css               # Global CSS variables & reset
    ├── data/
    │   └── products.js         # Product array with categories
    └── components/
        ├── Header.jsx          # Sticky header, search, nav, account dropdown
        ├── Header.module.css
        ├── Banner.jsx          # Auto-play carousel with 3 slides
        ├── Banner.module.css
        ├── ProductCard.jsx     # Individual product card
        ├── ProductCard.module.css
        ├── Cart.jsx            # Slide-in cart sidebar
        ├── Cart.module.css
        ├── Footer.jsx          # Full footer with newsletter
        └── Footer.module.css
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🛠 Tech Stack
- React 18
- Vite 5
- CSS Modules
- Google Fonts (Playfair Display + DM Sans)

## ✅ Features
- Category filtering & live search
- Sort by price / rating / reviews
- Add to cart with quantity control
- Wishlist toggle per product
- Auto-play banner carousel
- Fully responsive (mobile / tablet / desktop)
- No backend, no payment — UI only
