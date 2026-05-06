# DummyJSON Admin Dashboard

Modern responsive admin dashboard built with Next.js, Material UI, Zustand, NextAuth, and the public [DummyJSON API](https://dummyjson.com/).

## Features

- Admin login with DummyJSON auth through NextAuth credentials provider.
- Token mirrored into Zustand auth state and persisted in localStorage for client-side state continuity.
- Protected `/dashboard` routes using NextAuth middleware.
- Users page with responsive MUI table, debounced search, API-side pagination, and single user details.
- Products page with responsive MUI grid, debounced search, category filter, API-side pagination, and single product details with an image carousel.
- Zustand stores for auth, users, and products with async actions for API calls.

## Login

DummyJSON sample credentials are prefilled on the login page:

- Username: `emilys`
- Password: `emilyspass`

## Why Zustand

Zustand was chosen because it has a small footprint, a simple API, and supports async actions directly inside stores without boilerplate. For a small to medium admin dashboard, this keeps state management easier to read than Redux while still giving clear ownership for auth, users, products, loading states, errors, and cached API responses.

## Caching Strategy

List results are cached in Zustand and persisted with localStorage. Cache keys include the search term, category where relevant, `limit`, and `skip`, so navigating from a list to a detail page and back can reuse the same paginated response instead of making repeat network calls. This improves perceived speed and avoids unnecessary calls to the public API while still preserving API-side pagination.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For local development, `.env.local` includes a development-only `NEXTAUTH_SECRET` and `NEXTAUTH_URL`. Use a unique secret before deploying.

## Scripts

```bash
npm run dev
npm run build
npm run lint
```

## Status

Completed: authentication, route protection, users list/detail, products list/detail, Zustand async state, list caching, responsive MUI UI, and performance-minded memoization/hooks.

Pending: creating and pushing a public GitHub repository requires access to the target GitHub account and remote setup.
