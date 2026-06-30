# Okaeri Store

A Miniso-style e-commerce web app built with Next.js App Router, MongoDB, and TypeScript.

## Deployment

**Live URL:** [https://okaeri.dev-ramaatha.my.id](https://okaeri.dev-ramaatha.my.id)

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Database:** MongoDB (native driver)
- **Auth:** JWT with `jose` (Edge Runtime) + `jsonwebtoken` (Node Runtime)
- **Styling:** Tailwind CSS v4
- **Icons:** lucide-react
- **Toast:** Sonner
- **Pagination:** react-infinite-scroll-component

## Features

- Product listing with infinite scroll and search
- Product detail page with category, tags, and breadcrumb
- User authentication (register & login) with cookie-based JWT
- Wishlist — add/remove toggle with persistent state
- Form validation with Sonner toast notifications
- Responsive UI

## Getting Started

1. Clone the repo and install dependencies:

```bash
cd app
npm install
```

2. Create `.env.local`:

```env
MONGODB_URI=your_mongodb_uri
MONGODB_DB_NAME=your_db_name
JWT_SECRET=your_jwt_secret
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.
