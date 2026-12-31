# PixelMart Web

PixelMart Web is the Next.js client for PixelMart, a digital-product marketplace where buyers discover and purchase assets, sellers manage storefronts and products, and administrators moderate the platform.

## Project Overview

This directory contains the browser-facing Next.js App Router application. It provides the public marketplace, authentication screens, role-based dashboards, seller onboarding, product management, purchase and download flows, reviews, payment result pages, support tickets, and an AI assistant.

The web app is a frontend over a separate REST API exposed at `NEXT_PUBLIC_API_URL`. Authentication is handled inside the Next.js app by Better Auth using a MongoDB adapter, and backend API calls are authorized with JWTs issued by Better Auth. The repository also contains an `api/` directory at its root; this README documents only the application in `web/`.

### Implementation status

- **Implemented:** storefront, product exploration and details, authentication, buyer purchasing and downloads, seller application and product management, seller sales/reviews, admin moderation, support tickets, payment result pages, and the AI assistant.
- **Partial / sample data:** the seller overview's average-rating card and parts of the admin overview when summary APIs fail or lack data.
- **Placeholder:** cart and checkout, the buyer reviews page, public product/legacy account pages, and legal pages. There is no persistent shopping cart in this client; purchases start directly from a product page with **Buy Now**.

## Key Features

### Storefront and discovery

- `Implemented` — **Home page** with hero search, trending products from the API, marketplace value propositions, a "how it works" section, an auto-advancing marketplace review carousel, and a signed-in marketplace review form.
- `Implemented` — **Explore catalog** at `/explore` with server-side search, category, min/max price, minimum rating, and file-type filters; sorting by recent, price ascending/descending, or best selling; and pagination at 12 products per page.
- `Implemented` — **Product detail** at `/explore/[id]` with image gallery and zoom lightbox, pricing and discount display, seller information, product reviews, wishlist toggle, payment status, and the Buy Now purchase form.
- `Implemented` — **Public seller storefront** at `/sellers/[id]` with seller profile, store stats, and product listing.
- `Implemented` — **About page** and **Support page**. The support ticket form supports topics, order references, and messages, but submission requires a signed-in session (otherwise the user is sent to `/login`).
- `Implemented` — **AI assistant** available from the public layout. Sends chat messages to the backend AI endpoint and renders responses as Markdown.

### Accounts and buyer features

- `Implemented` — **Authentication** with Better Auth: email/password, Google sign-in, optional profile-photo upload during registration, JWT issuance, and session management.
- `Implemented` — **Role-aware dashboard entry**: `/dashboard` redirects to the signed-in user's role dashboard.
- `Implemented` — **Buyer overview** with purchase totals, spending, last purchase date, and recent purchases.
- `Implemented` — **Buyer purchases** list with search, sorting, and pagination; purchase detail with payment and pricing information, secure download button, and create/edit product review.
- `Implemented` — **Buyer profile** editing for name and profile photo.
- `Implemented` — **Seller application** workflow: submit a store application, edit while pending, cancel, view rejection reason and resubmit after rejection, and view application history. A rejected application or an approved-but-demoted account is handled explicitly in the UI.

### Seller features

- `Implemented` — **Seller overview** with date-period switching, sales trend, net earnings, live/pending/rejected product counts, catalogue status chart, and top-products chart powered by API endpoints.
- `Implemented` — **Product management**: searchable/filterable/paginated product list, create and edit forms, and product detail with order activity, status, and deletion.
- `Implemented` — **Product creation and uploads** with client-side validation:
  - Required title, category, and descriptions; positive regular price; optional discount lower than the regular price; one to five tags.
  - Thumbnail image up to 1 MB; one to three preview images up to 3 MB each; digital product file up to 8 MB.
  - Digital files reject image, video, and audio MIME types.
  - Images are uploaded directly to ImgBB and digital files directly to Cloudinary from the browser.
- `Implemented` — **Seller sales** list and sale detail, **seller reviews** summary and read-only review list, shared **shopping/purchases** views, and **seller profile**.
- `Implemented` — **Seller profile updates**: personal name and phone update directly; store details are submitted as change requests that require administrator approval and can be cancelled while pending.

### Admin features

- `Implemented` — **User management** with search, role/status filters, pagination, user detail, and role/status updates.
- `Implemented` — **Seller application review** with approve/reject actions, required rejection reason, and history; blocked accounts cannot be approved from the review UI.
- `Implemented` — **Store update review** with request list/detail and approve/reject actions.
- `Implemented` — **Product moderation** with filters, pagination, detail view, approve/reject actions, and deletion.
- `Implemented` — **Order management** with stats, filters, pagination, order detail, and payment/order information.
- `Implemented` — **Support tickets** with stats, status tabs, sorting, pagination, a detail sheet, internal notes, and open/resolved toggling.

### Partial and placeholder scope

- `Partial / sample data` — The **Average rating** card on the seller overview uses hardcoded sample values (4.6 from 128 reviews). Other seller overview cards and charts use API data.
- `Partial / sample data` — The **admin overview** merges live summary APIs with sample defaults for metrics that do not have dedicated API coverage yet, and always displays a `Sample data preview` badge.
- `Placeholder` — **Cart and checkout**: no cart state or checkout flow exists. `/checkout` renders only a heading; product purchases use the direct Buy Now flow described under [Payment Integration](#payment-integration).
- `Placeholder` — **Buyer reviews page** at `/dashboard/buyer/reviews` renders only a heading. Product reviews are created and edited from a purchase detail page.
- `Placeholder` — `/products/[id]`, `/become-a-seller`, `/privacy-policy`, `/terms`, `/checkout`, and `/profile` render heading-only placeholder pages. The working product page is `/explore/[id]`, and the working seller application is `/dashboard/buyer/seller_application`.
- `Partial / sample data` — Root metadata in `src/app/layout.tsx` still uses the default `Create Next App` title and description, although several pages define their own metadata. There is no configured favicon or brand metadata set at the root.

## Technology Stack

All versions below match `web/package.json`; `package-lock.json` locks the npm dependency tree. Next.js 16.5.3 declares a Node.js requirement of `>=20.9.0`.

| Category | Package / technology | Version | Use |
| --- | --- | --- | --- |
| Framework | `next` | `16.5.3` | App Router, server components, route handlers, image optimization |
| UI runtime | `react`, `react-dom` | `19.3.1` | React 19 client and server rendering |
| Language | `typescript` | `^5` | TypeScript source |
| Styling | `tailwindcss`, `@tailwindcss/turbopack` | `4.3.3` | Tailwind CSS v4 with CSS-first theme configuration |
| Component system | `shadcn` | `^4.24.1` | shadcn components using the `base-nova` style |
| Primitives | `@base-ui/react` | `^1.10.0` | Accessible UI primitives behind shadcn components |
| Icons | `lucide-react` | `^1.94.0` | Interface icons |
| Theming | `next-themes` | `^0.4.6` | Light, dark, and system theme switching |
| Authentication | `better-auth` | `^1.7.31` | Email/password, Google OAuth, sessions, JWT plugin |
| Auth database | `@better-auth/mongo-adapter`, `mongodb` | `^1.7.31`, `^7.10.1` | MongoDB persistence for Better Auth |
| Forms | `react-hook-form`, `zod`, `@hookform/resolvers` | `^7.94.0`, `^4.6.7`, `^7.0.24` | Form state and schema validation |
| Charts | `recharts` | `^3.11.3` | Seller and admin dashboard charts |
| Animation | `motion` | `^15.0.3` | Navigation and page motion |
| Carousel | `embla-carousel-react` | `^8.6.0` | Marketplace review carousel |
| Lightbox | `yet-another-react-lightbox` | `^3.33.2` | Product image gallery zoom/lightbox |
| Ratings | `@smastrom/react-rating` | `^1.5.0` | Review rating display and input |
| Markdown | `streamdown` | `^2.8.4` | Rendering AI assistant Markdown replies |
| Loading UI | `react-loader-spinner` | `^8.0.2` | Chat loading indicator |
| Dates | `date-fns` | `^4.4.0` | Date formatting in dashboards and reviews |
| Styling utilities | `class-variance-authority`, `clsx`, `tailwind-merge`, `cn`, `tw-animate-css` | `^0.7.1`, `^2.1.1`, `^3.7.3`, `^0.5.2`, `^1.5.0` | Variant styling, class merging, and animation utilities |
| Compiler | `babel-plugin-react-compiler` | `1.0.0` | Enables Next.js React Compiler support |
| Quality | `eslint`, `eslint-config-next` | `^10`, `16.5.3` | Linting |
| Types | `@types/node`, `@types/react`, `@types/react-dom` | `^20`, `^19`, `^19` | TypeScript ambient types |

## Project Architecture

The application uses the Next.js App Router with React Server Components by default and `"use client"` components for interactive UI. There is no separate state-management library; server components fetch read data where possible, while interactive mutations and token-aware requests run in client components.

- **Routing groups:** `src/app/(public)` holds the public site layout, including the navbar, footer, and chatbot. `src/app/(protected)` contains payment result pages plus placeholder account routes; despite the folder name, this group has no layout-level authentication guard. `src/app/dashboard` contains the shared dashboard shell and role-specific areas.
- **Authorization boundaries:** `src/components/dashboard/role-guard/requireRole.ts` runs in the buyer, seller, and admin layouts. It compares the server session's `user.role` with the required role and redirects mismatches to `/unauthorized`.
- **Authentication:** `src/lib/auth.ts` configures Better Auth and the MongoDB adapter. `src/app/api/auth/[...all]/route.ts` mounts Better Auth as a Next.js route handler.
- **API access:** `src/lib/fetcher.ts` wraps `fetch`, adds JSON content-type for non-GET requests, optionally adds a `Bearer` token, and returns the raw `Response` for callers to parse. Server components obtain a token with `getJwtInServer`; client components obtain one with `getJwtTokenInClient`.
- **Uploads:** `src/lib/imgbb.ts` uploads images to ImgBB using the public ImgBB key. `src/lib/cloudinary.ts` uploads digital files to Cloudinary using the public cloud name and upload preset.
- **Configuration:** `src/app/env.ts` is the single mapping from `process.env` to the application's environment object.
- **UI composition:** reusable shadcn/Base UI components live in `src/components/ui`; feature components are grouped under `src/components/(public)`, `src/components/(auth)`, and `src/components/dashboard/{buyer,seller,admin,shared,sidebar}`.

### Directory tree

```text
web/
├── public/
│   └── Chibi_Boy_Stop_Sign_Sticker.png
├── src/
│   ├── app/
│   │   ├── (public)/                 # Public pages and public layout (navbar, footer, chatbot)
│   │   │   ├── explore/[id]/         # Product detail
│   │   │   ├── sellers/[id]/         # Public seller storefront
│   │   │   ├── login/, register/
│   │   │   ├── about/, support/
│   │   │   └── products/[id]/, become-a-seller/, privacy-policy/, terms/  # Placeholders
│   │   ├── (protected)/              # Payment result pages + placeholder account routes
│   │   │   ├── payment/success/, payment/failed/, payment/cancelled/
│   │   │   └── checkout/, profile/   # Placeholders
│   │   ├── api/auth/[...all]/        # Better Auth route handler
│   │   ├── dashboard/
│   │   │   ├── buyer/                # Buyer dashboard pages and role layout
│   │   │   ├── seller/               # Seller dashboard pages and role layout
│   │   │   ├── admin/                # Admin dashboard pages and role layout
│   │   │   ├── layout.tsx            # Dashboard shell/sidebar
│   │   │   └── page.tsx              # Redirects to /dashboard/<role>
│   │   ├── unauthorized/page.tsx
│   │   ├── env.ts                    # Environment variable mapping
│   │   ├── globals.css               # Tailwind v4 import and design tokens
│   │   └── layout.tsx                # Root layout, fonts, theme provider, toaster
│   ├── components/
│   │   ├── (auth)/                   # Login, registration, Google sign-in, sign-out
│   │   ├── (public)/                 # Home, explore, product detail, seller, support, chatbot
│   │   ├── dashboard/
│   │   │   ├── admin/                # User, seller, product, order, ticket moderation UIs
│   │   │   ├── buyer/                # Buyer overview, profile, seller application
│   │   │   ├── seller/               # Product forms, overview charts, sales/reviews/profile
│   │   │   ├── shared/               # My purchases and purchase detail/review/download UI
│   │   │   ├── sidebar/              # Dashboard shell, navigation, header, user menu
│   │   │   └── role-guard/           # Server-side role guard
│   │   ├── ui/                       # shadcn/Base UI component library
│   │   └── theme-provider.tsx
│   ├── hooks/                        # Shared hooks (mobile detection)
│   ├── lib/                          # Auth, API helper, JWT helpers, uploads, formatting, utils
│   └── types/                        # Shared TypeScript types
├── components.json                   # shadcn configuration (base-nova, neutral, RSC, TSX)
├── eslint.config.mjs
├── next.config.ts                    # Remote images, React Compiler, Tailwind Turbopack rule
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js `20.9.0` or newer (required by Next.js 16.5.3) and npm.
- A running PixelMart backend API reachable from both the Next.js server and the browser.
- A MongoDB deployment reachable by the Next.js server for Better Auth. The auth adapter uses the hardcoded database name `pixelMart`.
- Google OAuth credentials if Google sign-in is required.
- ImgBB API key and Cloudinary cloud name/upload preset if image and digital-file uploads are required.

### Steps

1. Move into the web application directory:

   ```bash
   cd web
   ```

2. Install dependencies using the committed lockfile:

   ```bash
   npm ci
   ```

   Use `npm install` instead if you intentionally need to update the lockfile.

3. Create `web/.env` manually. The repository has no `.env.example`, and `.env*` files are ignored by Git. Use the [Environment Variables](#environment-variables) section as a template.

4. Start the backend API and ensure MongoDB and any external services are reachable. Backend setup is outside this README.

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:3000` in a browser. The app expects the API origin configured in `NEXT_PUBLIC_API_URL`.

### Before running in production mode

```bash
npm run lint
npm run build
npm run start
```

`npm run start` serves the production build created by `npm run build`.

## Environment Variables

Environment variables are read through `src/app/env.ts` or by Better Auth directly. Create `web/.env` for local development and configure the same names in the deployment environment.

| Variable | Exposed to browser | Required for | Purpose and format |
| --- | --- | --- | --- |
| `MONGODB_URL` | No — server only | Authentication | MongoDB connection string used by Better Auth's MongoDB adapter. The database name `pixelMart` is hardcoded in `src/lib/auth.ts`. |
| `BETTER_AUTH_SECRET` | No — server only | Authentication | Signing secret for Better Auth. Mapped in `src/app/env.ts` and read by Better Auth. Use a long random value in production. |
| `BETTER_AUTH_URL` | No — server-side configuration | Authentication | Public origin of the web application, without `/api`. Configured as the Better Auth server base URL and referenced by the browser auth client (where the code notes the base URL is optional when the app and auth server share a domain). Example: `http://localhost:3000`. Must match the deployed web origin in production. |
| `GOOGLE_CLIENT_ID` | No — server only | Google sign-in | Google OAuth client ID configured in the Better Auth Google provider. |
| `GOOGLE_CLIENT_SECRET` | No — server only | Google sign-in | Google OAuth client secret configured in the Better Auth Google provider. |
| `NEXT_PUBLIC_API_URL` | Yes | API integration | Origin of the backend API, without `/api` and without a trailing slash. The code appends `/api/v1/...`. Example: `http://localhost:5000`. |
| `NEXT_PUBLIC_IMGBB_API_KEY` | Yes | Image uploads | ImgBB API key used by the browser for profile photos and product images. |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Yes | Digital-file uploads | Cloudinary cloud name used in the browser upload URL. |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | Yes | Digital-file uploads | Cloudinary upload preset sent with browser raw uploads; it must permit the required client-side uploads. |

### Example `web/.env`

The values below are placeholders. Replace every value with your own configuration; never commit a populated `.env` file.

```dotenv
MONGODB_URL=mongodb://<username>:<password>@<host>:27017/
BETTER_AUTH_SECRET=<long-random-secret>
BETTER_AUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=<google-client-id>
GOOGLE_CLIENT_SECRET=<google-client-secret>
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_IMGBB_API_KEY=<imgbb-api-key>
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=<cloudinary-cloud-name>
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=<cloudinary-upload-preset>
```

> **Security:** Every `NEXT_PUBLIC_*` variable is embedded in the browser bundle and is readable by anyone using the app. Never put MongoDB connection strings, `BETTER_AUTH_SECRET`, OAuth client secrets, payment gateway secrets, or administrative credentials in a `NEXT_PUBLIC_*` variable. Only client-safe values belong there.

### URL format notes

- `NEXT_PUBLIC_API_URL` is an origin only. Do not append `/api` or `/api/v1`. For example, with `http://localhost:5000`, requests become `http://localhost:5000/api/v1/products`.
- `BETTER_AUTH_URL` is the web application origin, not the backend API origin.
- `src/app/env.ts` is the source of truth for variable names used by this application.

## Available Scripts

The following scripts are defined in `web/package.json`:

| Command | Underlying command | Purpose |
| --- | --- | --- |
| `npm run dev` | `next dev` | Start the development server with hot reload. |
| `npm run build` | `next build` | Create an optimized production build. |
| `npm run start` | `next start` | Serve the production build. Run `npm run build` first. |
| `npm run lint` | `eslint` | Run ESLint across the project configuration. |

There is no test script, type-check script, or formatting script in `package.json`. To run TypeScript's compiler check with the installed dependency, use `npx tsc --noEmit`; this is not an npm package script.

## Application Routes

Routes are defined by files under `src/app`. Route groups such as `(public)` and `(protected)` do not appear in the URL.

### Public and standalone routes

| Route | Access | Status | Description |
| --- | --- | --- | --- |
| `/` | Public | Implemented | Home page with search, trending products, marketing sections, reviews, and chatbot entry point. |
| `/explore` | Public | Implemented | Searchable, filterable, sortable, paginated product catalog. |
| `/explore/[id]` | Public | Implemented | Product detail page with gallery, seller info, reviews, wishlist, and Buy Now form. |
| `/sellers/[id]` | Public | Implemented | Public seller storefront with profile, stats, and products. |
| `/about` | Public | Implemented | About PixelMart content page. |
| `/support` | Public | Implemented | Support information and ticket form. Submitting a ticket requires a signed-in user. |
| `/login` | Public | Implemented | Email/password and Google sign-in. Supports a `redirect` query parameter for post-login navigation. |
| `/register` | Public | Implemented | Account registration with optional profile photo; redirects to `/dashboard/buyer` after signup. |
| `/products/[id]` | Public | Placeholder | Heading-only placeholder. The implemented product page is `/explore/[id]`. |
| `/become-a-seller` | Public | Placeholder | Heading-only placeholder. The implemented seller application is `/dashboard/buyer/seller_application`. |
| `/privacy-policy` | Public | Placeholder | Heading-only placeholder. |
| `/terms` | Public | Placeholder | Heading-only placeholder. |
| `/unauthorized` | Public | Implemented | Role-mismatch page used by dashboard guards. |
| `/api/auth/[...all]` | Public route handler | Implemented | Better Auth HTTP handler for sign-in, sign-up, OAuth callbacks, session, and token endpoints. |

### Unguarded `(protected)` routes

These pages live in the `(protected)` route group, but the group has no layout guard. Payment pages read the session only to build role-aware links.

| Route | Access | Status | Description |
| --- | --- | --- | --- |
| `/payment/success` | Unguarded; session-aware | Implemented | Payment success message and role-aware link to `/dashboard/<role>/purchases`. |
| `/payment/failed` | Unguarded; session-aware | Implemented | Payment failure message; optional `productId` controls the retry link to `/explore/[id]` or `/explore`; links to buyer purchases. |
| `/payment/cancelled` | Unguarded; session-aware | Implemented | Payment cancellation message; optional `productId` controls retry; role-aware purchases link. |
| `/checkout` | Unguarded | Placeholder | Heading-only placeholder. No checkout implementation exists. |
| `/profile` | Unguarded | Placeholder | Heading-only placeholder. Role-specific profile pages exist in the dashboards. |

### Dashboard entry

| Route | Access | Status | Description |
| --- | --- | --- | --- |
| `/dashboard` | Signed-in user; role redirect | Implemented | Redirects to `/dashboard/<session-user-role>`. |

### Buyer dashboard (`/dashboard/buyer`)

Protected by the buyer layout guard, which redirects non-buyers to `/unauthorized`.

| Route | Status | Description |
| --- | --- | --- |
| `/dashboard/buyer` | Implemented | Overview with purchase count, total spending, last purchase, and recent purchases. |
| `/dashboard/buyer/purchases` | Implemented | Purchase list with search, sorting, and pagination. |
| `/dashboard/buyer/purchases/[id]` | Implemented | Purchase detail with secure download and review create/edit UI. |
| `/dashboard/buyer/seller_application` | Implemented | Seller application submission, pending/rejected states, editing, cancellation, and history. |
| `/dashboard/buyer/profile` | Implemented | Buyer name and profile photo updates. |
| `/dashboard/buyer/reviews` | Placeholder | Heading-only placeholder; not present in the sidebar navigation. |

### Seller dashboard (`/dashboard/seller`)

Protected by the seller layout guard, which redirects non-sellers to `/unauthorized`.

| Route | Status | Description |
| --- | --- | --- |
| `/dashboard/seller` | Implemented (partial sample data) | Overview KPIs, period selector, catalogue status, sales trend, earnings, and top products. Average rating is sample data. |
| `/dashboard/seller/products` | Implemented | Seller product list with filters, search, and pagination. |
| `/dashboard/seller/create` | Implemented | Create-product form with client validation and ImgBB/Cloudinary uploads. |
| `/dashboard/seller/products/details/[id]` | Implemented | Product detail with metadata, media, order activity, status, and delete action. |
| `/dashboard/seller/products/edit/[id]` | Implemented | Edit product metadata and tags. |
| `/dashboard/seller/sales` | Implemented | Seller sales list with filters/search/pagination. |
| `/dashboard/seller/sales/[id]` | Implemented | Seller sale detail. |
| `/dashboard/seller/reviews` | Implemented | Review summary and read-only review list. |
| `/dashboard/seller/shopping` | Implemented | Shared purchases view for the signed-in seller. |
| `/dashboard/seller/purchases` | Implemented | Shared purchases list. |
| `/dashboard/seller/purchases/[id]` | Implemented | Shared purchase detail with download and review support. |
| `/dashboard/seller/profile` | Implemented | Personal information and store-information change request management. |

### Admin dashboard (`/dashboard/admin`)

Protected by the admin layout guard, which redirects non-admins to `/unauthorized`.

| Route | Status | Description |
| --- | --- | --- |
| `/dashboard/admin` | Implemented (partial sample data) | Platform overview charts/KPIs with API integration, sample fallback, and `Sample data preview` badge. |
| `/dashboard/admin/users` | Implemented | User search, role/status filters, and pagination. |
| `/dashboard/admin/users/[slug]` | Implemented | User detail with role and status controls. |
| `/dashboard/admin/sellers` | Implemented | Seller application list, filters, and pagination. |
| `/dashboard/admin/sellers/[id]` | Implemented | Seller application detail and approve/reject actions. |
| `/dashboard/admin/store-update-review` | Implemented | Store update request list, search, filters, and pagination. |
| `/dashboard/admin/store-update-review/[id]` | Implemented | Store update request detail with approve/reject actions. |
| `/dashboard/admin/products` | Implemented | Product moderation list, filters, search, and pagination. |
| `/dashboard/admin/products/[id]` | Implemented | Product moderation detail with approve/reject/delete actions. |
| `/dashboard/admin/orders` | Implemented | Order stats, filters, sorting, and pagination. |
| `/dashboard/admin/orders/[id]` | Implemented | Order detail. |
| `/dashboard/admin/support-tickets` | Implemented | Support ticket stats, status tabs, sorting, pagination, detail sheet, notes, and status toggling. |

## API Integration

All backend requests use `NEXT_PUBLIC_API_URL` as the origin and append `/api/v1/...`. Requests are made from server components, route handlers, or client components; there is no catch-all Next.js proxy for the backend API. When the web app and API are on different origins, the API must allow cross-origin requests from the web origin for the methods and headers used (`Authorization`, `Content-Type`).

`src/lib/fetcher.ts` provides the common client:

- Adds `Content-Type: application/json` for non-GET methods.
- Adds `Authorization: Bearer <token>` when a token is supplied.
- Serializes `body` as JSON when defined.
- Supports an optional `cache` mode.
- Returns the raw `Response`; callers handle status codes and JSON parsing.

Server components generally use `getJwtInServer()` to obtain a token from the current request's Better Auth session. Client components use `getJwtTokenInClient()`. Most API responses follow a `{ success, data, meta, message }` envelope, though some endpoints return different fields such as `GatewayPageURL` or `insertedId`.

### Backend endpoint families consumed

All paths below are relative to `NEXT_PUBLIC_API_URL`.

| Area | Endpoints used | Purpose |
| --- | --- | --- |
| Public catalog and storefront | `GET /api/v1/products`, `GET /api/v1/products/trending`, `GET /api/v1/products/:id`, `GET /api/v1/seller/profile/:id`, `GET /api/v1/seller/profile/:id/products`, `GET /api/v1/seller/profile/:id/stats` | Explore listing, home trending products, product detail, and public seller storefront. |
| Reviews | `GET /api/v1/reviews/product/:productId`, `GET /api/v1/reviews/my/:productId`, `POST /api/v1/reviews`, `PATCH /api/v1/reviews/:id`, `GET /api/v1/marketplace-reviews`, `POST /api/v1/marketplace-reviews` | Product reviews, the current user's review, and marketplace reviews on the home page. |
| Wishlist | `GET /api/v1/whiteList/:productId`, `POST /api/v1/whiteList/set/:productId`, `DELETE /api/v1/whiteList/delete/:productId` | Product-detail wishlist state and toggling. |
| AI assistant | `POST /api/v1/ai` | Sends the user message and conversation id; receives an answer and conversation id. |
| Support | `POST /api/v1/support-tickets`, `GET /api/v1/support-tickets`, `PATCH /api/v1/support-tickets/:id` | Ticket submission, admin ticket listing, and admin status/internal-note updates. |
| Orders and payments | `POST /api/v1/orders`, `GET /api/v1/orders/payment-status/:productId`, `GET /api/v1/orders/buyer-overview`, `GET /api/v1/orders/my`, `GET /api/v1/orders/my/:id`, `GET /api/v1/orders/seller/sales`, `GET /api/v1/orders/seller/sales/:id` | Buy Now order creation, product payment status, buyer overview, buyer purchases/detail, and seller sales. |
| Downloads | `POST /api/v1/downloads` | Requests a download URL for a purchased order. |
| Buyer profile and seller application | `PATCH /api/v1/buyer/profile`, `GET /api/v1/seller-applications/:userId`, `POST /api/v1/seller-applications`, `PATCH /api/v1/seller-applications/:userId`, `DELETE /api/v1/seller-applications/:userId` | Buyer profile updates and seller application read/create/update/cancel operations. |
| Seller products | `GET`/`POST /api/v1/seller/products`, `GET`/`PATCH /api/v1/seller/products/:id`, `GET /api/v1/seller/products/:id/orders`, `DELETE /api/v1/seller/products/delete` | Seller product listing, creation, detail, editing, order activity, and deletion. |
| Seller profile and summaries | `GET /api/v1/seller/profile`, `PATCH /api/v1/seller/profile/personal-info`, `GET`/`POST`/`DELETE /api/v1/seller/profile/store-info`, `GET /api/v1/seller/summary`, `GET /api/v1/seller/summary/products`, `GET /api/v1/seller/summary/earnings?period=...`, `GET /api/v1/seller/summary/sales?period=...`, `GET /api/v1/seller/summary/top-products?period=...`, `GET /api/v1/seller/reviews` | Seller profile/personal info, store change requests, review summary, and overview metrics/charts. |
| Admin users | `GET /api/v1/admin/users`, `GET /api/v1/admin/users/:id`, `PATCH /api/v1/admin/users/:id/role`, `PATCH /api/v1/admin/users/:id/status` | User listing, detail, role updates, and active/blocked status updates. |
| Admin moderation | `GET /api/v1/admin/seller-applications`, `GET`/`PATCH /api/v1/admin/seller-applications/:id`, `GET /api/v1/admin/store-update-requests`, `GET /api/v1/admin/store-update-requests/:id`, `POST /api/v1/admin/store-update-requests/:id/approve`, `POST /api/v1/admin/store-update-requests/:id/reject`, `GET /api/v1/admin/products`, `GET`/`DELETE /api/v1/admin/products/:id`, `PATCH /api/v1/admin/products/:id/status` | Seller application review, store update approval/rejection, and product approval/rejection/deletion. |
| Admin orders and summaries | `GET /api/v1/admin/orders`, `GET /api/v1/admin/orders/:id`, `GET /api/v1/admin/summary/orders-over-time?period=...`, `GET /api/v1/admin/summary/users-over-time?period=...`, `GET /api/v1/admin/summary/user-composition`, `GET /api/v1/admin/summary/payment-health?period=...` | Admin orders and overview charts. |

Authentication traffic does not go to the backend API base URL; it goes to the local Next.js Better Auth handler at `/api/auth/[...all]`.

## Authentication and Authorization

### Better Auth configuration

`src/lib/auth.ts` configures Better Auth with:

- **MongoDB adapter:** connects with `MONGODB_URL` and uses the `pixelMart` database.
- **Email and password:** enabled with a minimum password length of 6.
- **Google OAuth:** configured from `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.
- **JWT plugin:** enabled so the app can request JWTs for backend API authorization.
- **Session cookie cache:** enabled for 30 seconds using the `jwt` strategy.
- **Additional user fields:** `role` defaults to `buyer`; `status` defaults to `active`. Neither is user-input on signup.
- **Base URL:** `BETTER_AUTH_URL`.

`src/lib/auth-client.ts` creates the browser auth client with inferred additional fields and the JWT client plugin. The exported helpers include `signIn`, `signUp`, `useSession`, and `signOut`.

### Registration and sign-in

- Registration requires first and last name, a valid email, a password of 6–100 characters containing at least one uppercase and one lowercase letter, and a matching confirmation.
- The registration form supports an optional profile photo. The browser accepts PNG, JPEG, or WebP images up to 5 MB, uploads the photo to ImgBB, and stores the returned URL as the user's image.
- Successful email registration pushes the user to `/dashboard/buyer`. Registration also supplies `/dashboard/buyer` as the auth callback URL.
- Google sign-in is available from the login and registration forms.
- After login, the user is sent to the `redirect` query target when present, otherwise to `/`.

### Session and JWT flow

1. Better Auth stores the session in MongoDB and issues the session cookie.
2. Server components/pages call `getSessionFormServer()` for session data.
3. Protected dashboard layouts call `RequireRole(role)`. If the session role does not equal the required role, including when no valid session exists, the user is redirected to `/unauthorized`.
4. To call the backend, server code calls `getJwtInServer()`, which requests a token from `auth.api.getToken({ headers })`; client code calls `getJwtTokenInClient()`, which calls `authClient.token()`.
5. The token is sent to the API as `Authorization: Bearer <token>` through `fetcher` or direct `fetch` headers.

### Role access matrix

| Area | Buyer | Seller | Admin | Unauthenticated |
| --- | --- | --- | --- | --- |
| Public pages, explore, public seller storefront, payment result pages | Allowed | Allowed | Allowed | Allowed; some actions (wishlist, Buy Now, submitting a ticket or marketplace review) require sign-in |
| `/dashboard/buyer/*` | Allowed | Redirected to `/unauthorized` | Redirected to `/unauthorized` | Redirected to `/unauthorized` |
| `/dashboard/seller/*` | Redirected to `/unauthorized` | Allowed | Redirected to `/unauthorized` | Redirected to `/unauthorized` |
| `/dashboard/admin/*` | Redirected to `/unauthorized` | Redirected to `/unauthorized` | Allowed | Redirected to `/unauthorized` |

There is no Next.js middleware or proxy file performing authentication; access control is implemented in the server layouts and page-level session checks. Final enforcement of admin actions, resource ownership, role permissions, blocked status, and download authorization depends on the backend API validating the Bearer token.

## Payment Integration

The frontend does not include a payment gateway SDK, gateway secret key, or payment verification logic. Payment gateway integration is handled by the backend API.

### Implemented Buy Now flow

1. A signed-in non-admin user opens `/explore/[id]`.
2. The page requests product data, wishlist state, and payment status. If the product is already purchased, the page shows an "Already Purchased" state instead of the purchase form.
3. The purchase form asks for a Bangladeshi phone number and validates it with `^01[3-9]\d{8}$`.
4. The client gets a JWT and sends `POST /api/v1/orders` with `{ productId, phone }`.
5. On success, the API response is expected to contain `success` and `GatewayPageURL`. The browser navigates to `GatewayPageURL` using `window.location.href`.
6. After the gateway redirect, the user lands on one of `/payment/success`, `/payment/failed`, or `/payment/cancelled`.
7. The success page is informational and links to the role-specific purchases page. Failed and cancelled pages offer a retry link using an optional `productId` query parameter (validated as a 24-character hexadecimal ObjectId) and a link to buyer purchases.
8. Downloads are initiated from a purchase detail page by calling `POST /api/v1/downloads` with the order id. The API returns a download URL, which the browser opens to start the download.

Admins do not see the purchase actions on the product page.

### Not implemented in this client

- Persistent shopping cart and multi-item checkout.
- A real `/checkout` page.
- Payment retry handling beyond redirecting back to the product or catalog.
- Client-side verification of payment callbacks or query parameters.

The backend remains responsible for creating the gateway session, verifying payment status, marking orders paid, and authorizing downloads.

## UI and Design

- **Typography:** Geist and Geist Mono are loaded with `next/font/google` and exposed as CSS variables on the root `<html>` element.
- **Design tokens:** `src/app/globals.css` imports Tailwind CSS v4 and defines CSS custom properties for light and dark themes, including background, foreground, card, primary, secondary, accent, muted, destructive, border, input, ring, chart, and sidebar tokens.
- **Theme switching:** `next-themes` uses the `class` attribute, defaults to `system`, enables system detection, and disables transitions during theme changes. Theme toggles appear in the public navigation and dashboard. `suppressHydrationWarning` is set on `<html>` for theme hydration.
- **Component library:** shadcn components in `src/components/ui` use the `base-nova` style and Base UI primitives. Styling uses Tailwind utility classes, `class-variance-authority` variants, and `cn`/`tailwind-merge` class composition.
- **Icons:** Lucide icons are used throughout navigation, actions, status indicators, and empty states.
- **Responsive navigation:** The public site has desktop and mobile navigation with motion animations; the dashboard has a collapsible/responsive sidebar shell, header, tooltip provider, and loading skeleton.
- **Data visualization:** Recharts renders seller and admin charts, including sales trends, earnings, top products, catalogue status, user composition, user growth, payment health, and review rating distribution.
- **Media and interaction:** Product galleries use `yet-another-react-lightbox` with zoom; the marketplace review carousel uses Embla; review forms use `@smastrom/react-rating`; motion animations are used across the public site and navigation; the chatbot renders Markdown with Streamdown.
- **Feedback:** The root layout wraps the app in a custom `Toaster` used by client actions for success and error notifications. Dashboard routes include loading skeletons and not-found/error states where implemented; empty states and inline validation messages are used in forms and lists.
- **Form accessibility:** Forms use explicit labels, `aria-invalid` states, error descriptions, and semantic controls. Interactive icon buttons include accessible names where implemented.
- **Next.js configuration:** `next.config.ts` enables the React Compiler, configures a Tailwind CSS Turbopack loader rule, and allows `next/image` remote images from any HTTP or HTTPS hostname.

## Deployment

The repository contains no `vercel.json`, no Dockerfile, no static-export configuration, and no custom deployment adapter. `next.config.ts` does not set `output: "export"`. The application must run as a standard Next.js server because it uses server components, server-side session checks, Better Auth route handlers, and server-side API calls.

### Production build and start

```bash
npm ci
npm run build
npm run start
```

The host must provide Node.js `20.9.0` or newer. `next start` listens on port `3000` by default unless the platform configures a different port.

### Deployment checklist

1. **Set environment variables in the hosting platform.** Configure all variables from the [Environment Variables](#environment-variables) table. Set server-only secrets as private platform variables, not as `NEXT_PUBLIC_*`. Public variables are embedded at build time, so set them before building and rebuild if their values change.
2. **Match the deployed origins.**
   - `BETTER_AUTH_URL` must be the deployed web origin.
   - `NEXT_PUBLIC_API_URL` must be the deployed API origin, without `/api` or a trailing slash.
3. **Allow MongoDB access from the Next.js server.** Better Auth needs network access to the MongoDB deployment at runtime and uses the `pixelMart` database.
4. **Configure Google OAuth.** Register the deployed web origin's Better Auth callback URL, `<web-origin>/api/auth/callback/google`, as an authorized redirect URI for the Google OAuth client.
5. **Configure API CORS if separated by origin.** The browser calls the API directly for many actions. Allow the deployed web origin, the required HTTP methods, and the `Authorization` and `Content-Type` headers.
6. **Keep secrets out of source control.** `.env*` is gitignored. Use the hosting platform's secret manager or environment configuration for `MONGODB_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_SECRET`, and any future server-only credentials.
7. **Verify the backend separately.** The frontend requires the deployed API to be reachable from both server and browser environments, and the backing services (MongoDB, ImgBB, Cloudinary, and the payment gateway used by the API) to be configured. Use the variable names and URL formats in this README and `src/app/env.ts` as the source of truth.
