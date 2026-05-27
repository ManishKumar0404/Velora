# E-Commerce Store

A responsive MERN shopping app with product browsing, cart management, authentication, and a demo checkout flow backed by MongoDB and Express.

## Structure

- `client/` - React storefront built with Vite
- `server/` - Express API with MongoDB, JWT auth, products, and orders

## Environment

Create these files from the examples:

- `server/.env.example`
- `client/.env.example`

If MongoDB is not running locally, the server falls back to an in-memory database so the app still starts for development.

## Development

```bash
npm install
npm run dev
```

The client runs on Vite and proxies API requests to the server during development.

## Production

```bash
npm run build
npm start
```

The Express server serves the built client from `client/dist` when available.
