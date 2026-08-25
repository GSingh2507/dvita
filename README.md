# DVITA — Premium Modern Eyewear E-Commerce & Retail Platform
> **Powered by GrowGlobal Strategies**  
> *"See Better. Look Better."*

[![React 19](https://img.shields.io/badge/React-19.0-blue.svg)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8.2-646CFF.svg)](https://vitejs.dev/)
[![TailwindCSS 4](https://img.shields.io/badge/TailwindCSS-4.0-38BDF8.svg)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Optical AI](https://img.shields.io/badge/Optical%20AI-Fit%20Score-emerald.svg)](#-optical-ai-innovations)

---

## 🕶️ Overview

**DVITA** is an intelligent luxury eyewear e-commerce and retail technology platform where fashion, vision, and technology meet. Departing entirely from generic AI-generated templates or dashboard SaaS styling, DVITA embodies an editorial fashion brand aesthetic—combining serif typography (*Playfair Display*), generous whitespace, fine 1px hairline borders, a deep obsidian charcoal `#0D0D0D` and warm off-white `#FBF9F5` base palette with bronzed champagne gold `#C8A97E` accents.

---

## 🌟 Key Platform Modules & Portals

### 1. High-Fashion Editorial Storefront
- **Sticky Header**: Includes DVITA wordmark, category navigation, smart NLP search trigger, Compare drawer, Wishlist, Bag counter, and **Portal Mode Switcher** (`Storefront` / `Smart Mirror Kiosk` / `DVITA Studio Admin`).
- **Hero Banner**: Statement headlines *"SEE BETTER. LOOK BETTER."*, high-fashion photography, and dual action CTAs.
- **Editorial Category Grid**: High-fashion photography tiles for *Eyeglasses*, *Sunglasses*, *Prescription Sunglasses*, *Blue Light Glasses*, and *Premium Titanium*.
- **The Sun Edit**: Dedicated sunglasses section featuring shape tabs (*Aviators*, *Wayfarers*, *Round*, *Square*, *Cat-Eye*, *Oversized*) and tri-laminate polarised lens breakdown.
- **Shop The Look**: Interactive lookbook allowing users to purchase complete lifestyle outfits (Eyewear + Italian Leather Case + Anti-Fog Cleaner Kit).
- **Worn by DVITA**: Editorial community gallery displaying verified customer photos and reviews.

---

### 2. 🤖 Optical AI Innovations

1. **Virtual Try-On Studio™ (`VirtualTryOnModal.jsx`)**:
   - Camera video feed and selfie upload mockup with 3D canvas face overlay.
   - Live color swatch swapping, angle rotation, and **DVITA Fit Score Meter (`94/100`)**.
2. **AI Frame Stylist ("Find My Frame") (`AiStylistModal.jsx`)**:
   - 3-step interactive questionnaire (Style persona, Occasion, Budget) returning curated recommendations.
3. **AI Face Shape Analyzer (`FaceShapeModal.jsx`)**:
   - Classifies facial geometry (Oval, Round, Square, Heart, Diamond) and recommends complementary frame shapes.
4. **Smart NLP Search Engine (`SmartSearchModal.jsx`)**:
   - Natural language search query parser (e.g. *"Black sunglasses under ₹3000 for driving"*).

---

### 3. 🛍️ Optical Vault & Social Commerce

- **80+ Eyewear Catalog**: High-fashion product cards with dual-image hover swap (lifestyle model shot vs clean product shot), color swatches, quick view, and virtual try-on trigger.
- **Compare Drawer**: Side-by-side comparison of up to 3 frames (Price, Shape, Material, Frame Width, Weight, Polarised rating, UV400).
- **Product Detail Modal**: High-res gallery, lens configurator (Zero Power, Prescription Blue Protect, Anti-Glare Single Vision, Progressive HD), and frame dimensions accordion.
- **Wishlist "Ask a Friend"**: Shareable wishlist URL and voting poll generator allowing friends to vote on frames.
- **DVITA Vision Profile & Prescription Vault**: Locked optical records (SPH, CYL, AXIS, ADD, PD, Prescribing Optometrist), active orders, and DVITA Circle reward points (`650 Pts`).

---

### 4. 🏪 Omnichannel Retail & Admin Console

- **Boutique Store Locator**: Flagship store directory (Kala Ghoda Mumbai, Khan Market Delhi, Indiranagar Bengaluru) with optometrist eye test appointment booking.
- **In-Store Frame QR Scanner**: Scans frame tags in retail stores to instantly display optical specs and local boutique stock.
- **Retail Smart Mirror Kiosk Mode**: Fullscreen hands-free kiosk UI for physical boutique mirrors with frame swiping and touchless QR checkout.
- **DVITA Studio Admin Portal**: E-commerce management console featuring weekly sales & unit performance charts (Recharts), SKU inventory management table, and optical prescription verification queue.

---

## 📁 Repository Structure

```
dvita-eyewear-platform/
├── public/
├── src/
│   ├── main.jsx                 # Vite Entry Point
│   ├── App.jsx                  # Root Layout, Storefront Grid & Portal Router
│   ├── index.css                # Editorial Design System & Google Fonts
│   ├── context/
│   │   └── DvitaContext.jsx     # Master State Store (Cart, Wishlist, Compare, Vault)
│   ├── data/
│   │   ├── productsData.js     # 80+ Eyewear Catalog
│   │   ├── collectionsData.js  # Editorial Collections
│   │   └── storesData.js       # Flagship Stores & Appointment Slots
│   └── components/
│       ├── layout/              # Header, Footer, MobileNav
│       ├── home/                # Hero, CategoryGrid, SunEditSection, ShopTheLook, WornByDvita
│       ├── catalog/             # ProductCard, ProductDetailModal, FilterDrawer, CompareDrawer
│       ├── ai/                  # VirtualTryOnModal, AiStylistModal, FaceShapeModal, SmartSearchModal
│       ├── retail/              # StoreLocatorModal, QrScannerModal, SmartMirrorView
│       ├── checkout/            # CartDrawer, CheckoutModal, OrderTrackerModal
│       ├── account/             # CustomerDashboard, AskFriendModal
│       └── admin/               # AdminDashboard (DVITA Studio)
├── index.html                   # Document HTML & Meta Tags
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🚀 Quick Start & Installation

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm (v9.0.0 or higher)

### Setup Steps

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/dvita-eyewear-platform.git
   cd dvita-eyewear-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5174/` in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```
   The optimized bundle will be generated in `dist/`.

---

## 📄 License & Credits

Distributed under the **MIT License**.  
Developed & Maintained by **DVITA Eyewear Pvt. Ltd. / GrowGlobal Strategies**.
