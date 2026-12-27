# El baúl del bebé

Website for El baúl del bebé, a baby clothing, toy and accessory store in Villa Morelos, Michoacán, Mexico. Families can browse the catalog, find the store and ask about a product on WhatsApp.

**Live site:** [elbauldelbebe.netlify.app](https://elbauldelbebe.netlify.app) (in Spanish)

![Home page of El baúl del bebé](docs/screenshot.jpg)

## Features

- **Catalog:** nine product categories with photo carousels, plus filters for clothing, toys and accessories.
- **WhatsApp inquiries:** every category has a button that opens WhatsApp with a message already written, including the product name.
- **Google reviews:** a button takes customers straight to the store's review form.
- **Store information:** address, opening hours, a photo of the storefront and Google Maps directions.
- **Responsive layout:** works on phones, tablets and desktops.
- **Lighter photos:** converting 32 large images to resized WebP files cut them from 126 MB to 6.8 MB.

## Tech stack

- React 18 and TypeScript
- Tailwind CSS 4
- Vite 6
- Lucide and React Icons
- Netlify for hosting

## Run it locally

You need Node.js 20.

```bash
git clone https://github.com/bazanadriana/El-baul-del-bebe.git
cd El-baul-del-bebe
npm ci
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |

## Project structure

```text
src/
├── assets/       Photos and logo
├── components/   Navbar, footer, carousel and other shared pieces
├── data/         Product catalog
├── lib/          Helper functions
├── sections/     Hero, catalog, features, visit and contact sections
├── styles/       Shared button styles
└── types/        TypeScript types
```

To add or edit products, change `src/data/products.ts` and put the photos in `src/assets/catalogo/`.

## Author

Adriana Bazan, [@bazanadriana](https://github.com/bazanadriana)

## Copyright

Code and design © 2025–2026 Adriana Bazan. The store's name, logo and photos belong to El baúl del bebé. All rights reserved.

This repository is public so the project can be viewed as part of my portfolio. No license is granted: the code, design, logo and photos may not be copied, modified, reused or distributed without written permission from their owner.
