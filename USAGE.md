# Usage Guide

Start the development server as described in [INSTALL.md](INSTALL.md) and open `http://localhost:3000` in a browser.

## Routes

### Home Page `/`

Displays the product catalog. A category filter (driven by `CategoryFilter` component) lets you narrow items by type. Each product is rendered as a `ProductCard` in a responsive grid.

### Product Detail `/products/[id]`

Shows a single product with image, name, price, description, and an `AddToCartButton`. Below the button, key details (material, finish, care) are listed.

### Cart `/cart`

Lists all added items using `CartItemRow` components. Shows a subtotal and provides buttons to **Clear Cart**, **Proceed to Checkout**, or **Continue Shopping**.

### Checkout `/checkout`

Collects shipping/payment details via a `CheckoutForm` and submits a demo order. On success, an `OrderConfirmation` component is displayed with the order summary.

### About `/about`

Static page telling the story of Terra & Kiln Ceramics Studio.

## API Endpoints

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