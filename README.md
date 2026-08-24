# Ceramics Studio Online Store — production-ready V e-commerce storefront starter

If you want a self-hosted e-commerce storefront without the vendor lock-in, **Ceramics Studio Online Store** is ready to run. Built with V and Apache-2.0-licensed, Ceramics Studio Online Store ships complete — one clone, one install command. A warm, organic-feeling full‑stack web store for a handmade ceramics studio. [Open Ceramics Studio Online Store on cenius.ai](https://cenius.ai/marketplace/p/ceramics-studio-online-store?ref=gh&utm_campaign=ceramics-studio-online-store-vlang) to customise it without touching a line of Ceramics Studio Online Store code.


[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE) ![Stack](https://img.shields.io/badge/Stack-V-3b82f6) [![Built with cenius.ai](https://img.shields.io/badge/Built%20with-cenius.ai-8b5cf6)](https://cenius.ai)

[![Open in cenius.ai](https://img.shields.io/badge/▶%20Open%20%26%20edit%20in-cenius.ai-8b5cf6?style=for-the-badge)](https://cenius.ai/marketplace/p/ceramics-studio-online-store?ref=gh&utm_campaign=ceramics-studio-online-store-vlang)

> **▶ [Open & edit in cenius.ai](https://cenius.ai/marketplace/p/ceramics-studio-online-store?ref=gh&utm_campaign=ceramics-studio-online-store-vlang)** — one click to an editable workspace: describe changes in plain English, get an instant preview, one-click deploy and host. Modifications made on the platform come with full rebrand & relicense rights.

_Local clone? See [Quick start](#quick-start) below. cenius.ai is the zero-setup path._

## Demo

![Ceramics Studio Online Store — e-commerce storefront](.github/media/poster.png)

![Ceramics Studio Online Store demo — e-commerce storefront built with V](.github/media/hero_flagship.gif)

▶ **[Full demo walkthrough](https://cenius.ai/marketplace/p/ceramics-studio-online-store?ref=gh&utm_campaign=ceramics-studio-online-store-vlang)** — watch it on the project page · [download MP4](.github/media/demo.mp4)

## Screenshots

<img src=".github/media/shot-1.png" width="32%" alt="Ceramics Studio Online Store e-commerce storefront screenshot 1"/> <img src=".github/media/shot-2.png" width="32%" alt="Ceramics Studio Online Store e-commerce storefront screenshot 2"/> <img src=".github/media/shot-3.png" width="32%" alt="Ceramics Studio Online Store e-commerce storefront screenshot 3"/>

## Features

- Product catalog with category filtering
- Product detail page
- Shopping cart
- Demo checkout flow
- About the studio page

## Architecture

Everything runs out of the box: a V codebase (55 files). Starting up is just `./install.sh`: it installs what is needed and pre-fills the database so you have data to work with straight away. Top-level layout: `app/`, `components/`, `context/`, `lib/`, `prisma/`, `public/`. For environment-specific setup, see [`INSTALL.md`](INSTALL.md).

## Quick start

```bash
./install.sh   # installs dependencies + seeds demo data
```

See [`INSTALL.md`](INSTALL.md) for full setup and usage instructions.

## Usage guide

Start the development server as described in [INSTALL.md](INSTALL.md) and open `http://localhost:3000` in a browser.

### Routes

#### Home Page `/`

Displays the product catalog. A category filter (driven by `CategoryFilter` component) lets you narrow items by type. Each product is rendered as a `ProductCard` in a responsive grid.

#### Product Detail `/products/[id]`

Shows a single product with image, name, price, description, and an `AddToCartButton`. Below the button, key details (material, finish, care) are listed.

#### Cart `/cart`

Lists all added items using `CartItemRow` components. Shows a subtotal and provides buttons to **Clear Cart**, **Proceed to Checkout**, or **Continue Shopping**.

#### Checkout `/checkout`

Collects shipping/payment details via a `CheckoutForm` and submits a demo order. On success, an `OrderConfirmation` component is displayed with the order summary.

#### About `/about`

Static page telling the story of Terra & Kiln Ceramics Studio.

### API Endpoints

The application exposes several API routes that can be used programmatically:

- `GET /api/products` – list all products
- `GET /api/products/[id]` – get a single product
- `GET /api/categories` – list all categories
- `POST /api/checkout` – submit an order (demo)

Example using `curl`:
```bash
curl http://localhost:3000/api/products
```
```bash
curl http://localhost:3000/api/categories
```
```bash
curl -X POST http://localhost:3000/api/checkout \
  -H "Content-Type: application/json" \
  -d '{"cart":[{"productId":1,"quantity":1}]}'
```

_Full guide: [`USAGE.md`](USAGE.md)_

## FAQ

### What's the quickest way to self-host Ceramics Studio Online Store?

It runs entirely on your own machine. Clone, run `./install.sh`, and follow [`INSTALL.md`](INSTALL.md) — the whole stack is in this repo, no external dependencies required.

### Which technology stack does Ceramics Studio Online Store use?

Ceramics Studio Online Store runs on V. This repo holds the full production source: you can inspect every part of it before deploying. Highlights include product detail page.

### Can I remove the Ceramics Studio Online Store name and use my own?

Absolutely. [Open it on cenius.ai](https://cenius.ai/marketplace/p/ceramics-studio-online-store?ref=gh&utm_campaign=ceramics-studio-online-store-vlang) and remix it there — platform modifications come with full rebrand and relicense rights over your derivative, so the result is entirely yours.

### Can I use Ceramics Studio Online Store in a commercial project?

Yes — it ships under the Apache-2.0 license, which permits commercial use, modification and redistribution. The full text is in [LICENSE](LICENSE).

### Can I change Ceramics Studio Online Store without writing code?

Open it on [cenius.ai](https://cenius.ai/marketplace/p/ceramics-studio-online-store?ref=gh&utm_campaign=ceramics-studio-online-store-vlang) and describe the changes you want in plain English — the platform modifies the app and gives you a new, downloadable build.

## License & rebranding

Released under the [Apache License 2.0](LICENSE) (© 2026 Cenius AI) — free for personal and commercial use. The Cenius name/logo are trademarks (see NOTICE).

**Need a customized version?** [Remix this app on cenius.ai](https://cenius.ai/marketplace/p/ceramics-studio-online-store?ref=gh&utm_campaign=ceramics-studio-online-store-vlang) — modifications made on the platform come with **full rebrand & relicense rights** over your derivative.

## Built with cenius.ai

This entire application — code, design, seeded demo data — was generated on **[cenius.ai](https://cenius.ai)** from a plain-English description.

- 🚀 [Build your own app on cenius.ai](https://cenius.ai)
- 🎛️ [Remix Ceramics Studio Online Store on the marketplace](https://cenius.ai/marketplace/p/ceramics-studio-online-store?ref=gh&utm_campaign=ceramics-studio-online-store-vlang) — open it in a workspace, prompt for changes, and ship your own version.

More open-source apps: [the Cenius-ai catalog](https://github.com/Cenius-ai) · [showcase index](https://github.com/Cenius-ai/showcase)
