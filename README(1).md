# Side Kitchen Café — Frontend

> Developer documentation for the Side Kitchen Café food-ordering website and role-based management dashboard.

This README documents the **frontend application**. The supplied backend project was also inspected to verify the frontend's API paths, authentication flow, role permissions, checkout behaviour, and integration requirements. Backend implementation details are included only where they affect frontend development or setup.

---

## 1. Project Overview

The frontend is a responsive food-ordering and café-management application built with the Next.js App Router.

It contains five functional areas:

1. **Public storefront** — visitors can browse food, search and filter products, add items to a cart, place orders, track orders, make pre-order reservations, and submit food requests.
2. **Authentication** — customers can register and sign in; administrators and staff complete an email OTP step during login.
3. **Customer account** — customers can review orders and reservations, manage their profile and delivery address, change their password, and view food requests.
4. **Staff dashboard** — staff can review and update orders and manage food availability.
5. **Admin dashboard** — administrators can manage products, categories, orders, payments, users, coupons, pre-order events, wishlists, reports, restaurant settings, and website information pages.

The frontend communicates with a separate Express API. It does not contain its own database or frontend API route handlers.

### Current route/page inventory

The frontend archive contains:

- **46 `page.tsx` route modules**
- **44 explicit application pages**
- **2 catch-all fallback routes** (one for Admin and one for Staff)

| Area | Explicit pages | Catch-all modules | Total route modules |
|---|---:|---:|---:|
| Public storefront and content | 14 | 0 | 14 |
| Authentication | 4 | 0 | 4 |
| Customer account | 6 | 0 | 6 |
| Admin dashboard | 16 | 1 | 17 |
| Staff dashboard | 4 | 1 | 5 |
| **Total** | **44** | **2** | **46** |

Page counts are based on the `page.tsx` files in the supplied frontend archive. Route groups such as `(public)` and `(dashboard)` are Next.js organizational folders and do not appear in browser URLs.

---

## 2. Technology Stack

| Technology | Version in `package.json` | Purpose |
|---|---|---|
| Next.js | `16.4.5` | App Router, routing, rendering and production build |
| React | `19.3.0` | UI component framework |
| TypeScript | `^5` | Static typing |
| Tailwind CSS | `^4` | Utility-first styling |
| TanStack React Query | `^5.107.1` | API/server-state management and caching |
| TanStack React Form | `^1.33.5` | Form state and submission |
| Zod | `^4.6.7` | Form and data validation |
| ofetch | `^1.5.1` | HTTP client |
| Sonner | `^2.0.8` | Toast notifications |
| Lucide React | `^1.73.0` | Icons |
| ESLint | `^9` | Code linting |

The application uses the Next.js App Router and the `@/*` import alias, which points to the frontend project root.

---

## 3. Application Pages and Routes

The following table describes every explicit page found in the source code.

### 3.1 Public storefront and information pages — 14 pages

These pages are available without signing in, except that some actions may optionally use a customer account.

| URL | Source file | Main responsibility |
|---|---|---|
| `/` | `app/(public)/page.tsx` | Homepage. Displays the category navigation, hero section, featured-food slider, menu categories, featured products, restaurant information and ordering prompts. |
| `/foods` | `app/(public)/foods/page.tsx` | Main food catalogue. Loads products and categories, supports keyword search (`q`), category filtering (`categoryId`), price filtering, sorting and pagination. The product query uses 8 items per page. |
| `/foods/[id]` | `app/(public)/foods/[id]/page.tsx` | Individual food details. Loads a product by ID, lets the visitor choose a quantity and add it to the cart, and shows related products from the same category. |
| `/cart` | `app/(public)/cart/page.tsx` | Shopping cart. Displays saved cart items, supports quantity changes and item removal, and provides the order summary and coupon application area. |
| `/checkout` | `app/(public)/checkout/page.tsx` | Checkout form. Collects customer and delivery details, accepts an optional order note and coupon, creates the order, and starts Cash on Delivery or bKash checkout. Guest checkout is supported by the backend contract. |
| `/pre-orders` | `app/(public)/pre-orders/page.tsx` | Public pre-order event listing. Displays active events and opens a reservation modal where a visitor can provide contact, delivery and quantity details. |
| `/track-order` | `app/(public)/track-order/page.tsx` | Public order tracking. Looks up an order using the order number and the phone number used when placing it; no customer login is required. |
| `/wishlist` | `app/(public)/wishlist/page.tsx` | Public food-request form. Visitors can request food that is not currently listed. The form supports guest and customer usage in the intended flow. |
| `/contact` | `app/(public)/contact/page.tsx` | Contact and restaurant information. Uses restaurant settings for phone, WhatsApp, address, map link, social links and opening hours. |
| `/about` | `app/(public)/about/page.tsx` | Displays the published About Us content page using the `about` slug. |
| `/terms` | `app/(public)/terms/page.tsx` | Displays the published Terms & Conditions content page using the `terms` slug. |
| `/refund-policy` | `app/(public)/refund-policy/page.tsx` | Displays the published Refund & Cancellation content page using the `refund-policy` slug. |
| `/privacy-policy` | `app/(public)/privacy-policy/page.tsx` | Displays the published Privacy Policy content page using the `privacy-policy` slug. |
| `/payment/bkash/callback` | `app/(public)/payment/bkash/callback/page.tsx` | Handles the browser return from bKash. Reads the callback parameters, verifies the transaction with the backend, displays the result and supports retry or re-verification where possible. |

#### Food catalogue query parameters

The `/foods` page reads the following query parameters:

- `q` — search keyword.
- `categoryId` — selected category ID.

The page also maintains local state for:

- Current page.
- Minimum and maximum price filters.
- Sort selection.

The available sort choices in the current source are:

- Newest first.
- Price: low to high.
- Price: high to low.
- Name: A to Z.

### 3.2 Authentication pages — 4 pages

| URL | Source file | Main responsibility |
|---|---|---|
| `/login` | `app/(public)/(auth)/login/page.tsx` | Email/password login. Customers can sign in directly; Admin and Staff login may return an OTP requirement. |
| `/register` | `app/(public)/(auth)/register/page.tsx` | Customer registration. The backend creates new public registrations with the `CUSTOMER` role. |
| `/verify-otp` | `app/(public)/(auth)/verify-otp/page.tsx` | Verifies the email OTP required by the Admin/Staff login flow. |
| `/forgot-password` | `app/(public)/(auth)/forgot-password/page.tsx` | Two-step password recovery: request an email OTP, then submit the OTP and a new password. The page also supports resending the code. |

**Authentication note:** In the inspected backend, Admin and Staff login requires email OTP verification. Customer login does not use that additional login OTP step. Password-reset OTP is a separate flow.

### 3.3 Customer account pages — 6 pages

All customer account pages are under the `CustomerShell` layout. The shell checks the current session and requires an active user with the `CUSTOMER` role.

| URL | Source file | Main responsibility |
|---|---|---|
| `/customer` | `app/(public)/(customer)/customer/page.tsx` | Customer dashboard. Shows customer account information and order activity, including recent and in-progress orders. |
| `/customer/orders` | `app/(public)/(customer)/customer/orders/page.tsx` | Lists the customer's orders, filters by order status, opens order details and provides available order actions. |
| `/customer/pre-orders` | `app/(public)/(customer)/customer/pre-orders/page.tsx` | Lists the customer's pre-order reservations and related order/payment information. Cancellation is offered only when the reservation status and event booking deadline allow it. |
| `/customer/wishlist` | `app/(public)/(customer)/customer/wishlist/page.tsx` | Shows the customer's submitted food requests, request status, expected time and any admin note. Includes pagination and a new-request form. |
| `/customer/addresses` | `app/(public)/(customer)/customer/addresses/page.tsx` | Updates the saved default delivery address, city, area and postal code. |
| `/customer/profile` | `app/(public)/(customer)/customer/profile/page.tsx` | Updates the customer's name and phone number. Email is displayed as read-only. The page also includes the change-password form. |

### 3.4 Admin dashboard pages — 16 explicit pages

Admin pages are wrapped by `AdminShell`. The shell calls the current-user endpoint and only renders the dashboard for an active `ADMIN` account.

| URL | Source file | Main responsibility |
|---|---|---|
| `/dashboard/admin` | `app/(dashboard)/dashboard/admin/page.tsx` | Admin overview. Displays summary cards and operational information such as orders, order statuses, user roles, products, categories and coupons. |
| `/dashboard/admin/reports` | `app/(dashboard)/dashboard/admin/reports/page.tsx` | Sales and operational reporting. Displays date-range-based sales summaries, daily sales, order-status distribution and popular products. |
| `/dashboard/admin/orders` | `app/(dashboard)/dashboard/admin/orders/page.tsx` | Order management. Search, filter, paginate, inspect order details, update status, cancel and delete orders. Bulk deletion is available to Admin. |
| `/dashboard/admin/pre-orders` | `app/(dashboard)/dashboard/admin/pre-orders/page.tsx` | Creates and manages special pre-order events, event status and booking capacity, and provides access to event reservations. |
| `/dashboard/admin/payments` | `app/(dashboard)/dashboard/admin/payments/page.tsx` | Lists and filters payments, displays payment summaries and allows Admin to update payment status. |
| `/dashboard/admin/users` | `app/(dashboard)/dashboard/admin/users/page.tsx` | Lists user accounts, opens user details, updates user information and roles, and enables or disables accounts. |
| `/dashboard/admin/products` | `app/(dashboard)/dashboard/admin/products/page.tsx` | Product CRUD. Creates and edits products, uploads product images, manages price and availability, controls featured status and deletes products. |
| `/dashboard/admin/categories` | `app/(dashboard)/dashboard/admin/categories/page.tsx` | Category CRUD. Creates and edits categories, uploads category images, changes active status and deletes categories. |
| `/dashboard/admin/coupons` | `app/(dashboard)/dashboard/admin/coupons/page.tsx` | Coupon management. Creates, edits, activates/deactivates and deletes coupons, with usage and validity rules managed through the backend. |
| `/dashboard/admin/wishlists` | `app/(dashboard)/dashboard/admin/wishlists/page.tsx` | Reviews submitted food requests, updates request status and admin notes, and deletes requests. |
| `/dashboard/admin/profile` | `app/(dashboard)/dashboard/admin/profile/page.tsx` | Admin profile page using the shared dashboard profile component. |
| `/dashboard/admin/restaurant-settings` | `app/(dashboard)/dashboard/admin/restaurant-settings/page.tsx` | Updates restaurant name, tagline, contact details, description, logo, delivery area, social links, map link and weekly opening hours. Also links to the website content editors. |
| `/dashboard/admin/restaurant-settings/pages/about` | `app/(dashboard)/dashboard/admin/restaurant-settings/pages/about/page.tsx` | Edits the About Us page content. |
| `/dashboard/admin/restaurant-settings/pages/terms` | `app/(dashboard)/dashboard/admin/restaurant-settings/pages/terms/page.tsx` | Edits the Terms & Conditions page content. |
| `/dashboard/admin/restaurant-settings/pages/refund-policy` | `app/(dashboard)/dashboard/admin/restaurant-settings/pages/refund-policy/page.tsx` | Edits the Refund & Cancellation page content. |
| `/dashboard/admin/restaurant-settings/pages/privacy-policy` | `app/(dashboard)/dashboard/admin/restaurant-settings/pages/privacy-policy/page.tsx` | Edits the Privacy Policy page content. |

The four website content editors use a shared `ContentPageEditor` component. They update page text and sections without requiring changes to the public page layout.

### 3.5 Staff dashboard pages — 4 explicit pages

Staff pages are wrapped by `StaffShell`. The shell requires an active user with the `STAFF` role.

| URL | Source file | Main responsibility |
|---|---|---|
| `/dashboard/staff` | `app/(dashboard)/dashboard/staff/page.tsx` | Staff overview. Shows total, pending, preparing and ready order counts, recent orders and quick links. |
| `/dashboard/staff/orders` | `app/(dashboard)/dashboard/staff/orders/page.tsx` | Allows staff to review orders and update order statuses. The page passes `allowCancel={false}` to the shared order-management component. The component restricts staff deletion to cancelled orders. |
| `/dashboard/staff/products` | `app/(dashboard)/dashboard/staff/products/page.tsx` | Food availability management. Staff can mark products available or unavailable based on kitchen stock. |
| `/dashboard/staff/profile` | `app/(dashboard)/dashboard/staff/profile/page.tsx` | Staff profile page using the shared dashboard profile component. |

### 3.6 Catch-all routes — 2 modules

| URL pattern | Source file | Purpose |
|---|---|---|
| `/dashboard/admin/[...notFound]` | `app/(dashboard)/dashboard/admin/[...notFound]/page.tsx` | Admin dashboard fallback for unmatched nested paths. |
| `/dashboard/staff/[...slug]` | `app/(dashboard)/dashboard/staff/[...slug]/page.tsx` | Staff dashboard fallback for unmatched nested paths. |

These two modules are included in the total of 46 route modules but are not counted as explicit business pages.

---

## 4. Layout and Navigation Architecture

### Root layout

File: `app/layout.tsx`

Responsibilities:

- Loads the Plus Jakarta Sans font.
- Imports the global Tailwind stylesheet.
- Wraps the application in the shared Providers component.
- Displays Sonner toast notifications.
- Defines the root document language and metadata.

### Public layout

File: `app/(public)/layout.tsx`

Responsibilities:

- Renders the public website header.
- Renders the page content inside the main area.
- Renders the public website footer.

The authentication and customer route groups are nested under `(public)` in the current folder structure. They therefore inherit the public layout unless a more specific nested layout is introduced.

### Dashboard layout

File: `app/(dashboard)/dashboard/layout.tsx`

Provides the common dashboard route wrapper. The Admin and Staff layouts then add their own shells.

### Admin shell

File: `components/admin/admin-shell.tsx`

- Calls `useGetMe()` to verify the session.
- Requires `role === "ADMIN"` and an active account.
- Provides desktop and mobile navigation.
- Displays the logged-in administrator's name and email.
- Provides logout.
- Shows a session-loading screen and an access-denied state.

### Staff shell

File: `components/staff/staff-shell.tsx`

- Calls `useGetMe()` to verify the session.
- Requires `role === "STAFF"` and an active account.
- Provides staff navigation and a responsive mobile sidebar.
- Provides logout and session-loading/error states.

### Customer shell

File: `components/customer/customer-shell.tsx`

- Calls `useGetMe()` to verify the session.
- Requires an active `CUSTOMER` account.
- Provides customer navigation for dashboard, orders, pre-orders, wishlist, addresses and profile.
- Provides logout and a sign-in prompt for unauthenticated visitors.

**Important:** Frontend role checks are for navigation and user experience. Backend authorization is still required for every protected operation; hiding a page or button is not a security boundary.

---

## 5. Source Code Folder Structure

The main frontend source structure is:

```text
frontend/
├── app/
│   ├── (public)/
│   │   ├── (auth)/
│   │   ├── (customer)/
│   │   ├── about/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── contact/
│   │   ├── foods/
│   │   ├── payment/
│   │   ├── pre-orders/
│   │   ├── privacy-policy/
│   │   ├── refund-policy/
│   │   ├── terms/
│   │   ├── track-order/
│   │   ├── wishlist/
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   └── dashboard/
│   │       ├── admin/
│   │       ├── staff/
│   │       └── layout.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── error.tsx
│   ├── global-error.tsx
│   └── not-found.tsx
├── api/                 # HTTP request functions grouped by domain
├── components/
│   ├── admin/           # Admin dashboard and management components
│   ├── cart/            # Cart item and order summary
│   ├── customer/        # Customer account components
│   ├── foods/           # Food cards and product details
│   ├── form/            # Forms and filters
│   ├── homepage/        # Homepage sections
│   ├── order/           # Order tracking
│   ├── pre-order/       # Pre-order cards, list and reservation modal
│   ├── share/           # Shared header, footer, navigation and UI
│   └── staff/           # Staff dashboard components
├── hooks/               # React Query hooks and cart state
├── lib/                 # API client and shared helpers
├── providers/           # React Query provider
├── types/               # TypeScript domain and API types
├── validation/          # Zod validation schemas
├── public/              # Static assets
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

### Folder responsibilities

| Folder | Responsibility |
|---|---|
| `app/` | URL routing, page entry points, layouts, loading states and error boundaries. |
| `api/` | Low-level API functions. These functions define HTTP methods, endpoint paths, query parameters, request bodies and response types. |
| `components/` | Reusable UI and feature components. Page files generally compose these components instead of containing all feature logic. |
| `hooks/` | React Query queries and mutations, cache invalidation and shared client-side state logic. |
| `lib/` | Shared API client, date/money formatting, role routing, restaurant-hour calculations and error helpers. |
| `providers/` | Application-level context providers, currently including TanStack Query. |
| `types/` | TypeScript interfaces and unions for users, products, orders, payments, coupons, pre-orders and other domain objects. |
| `validation/` | Zod schemas used to validate authentication, checkout, products, categories, customers and pre-order forms. |
| `public/` | Static files served directly by Next.js. |

The supplied archive contains 71 TypeScript/TSX component files, 19 API TypeScript files, 19 hook TypeScript files, 18 type files and 8 validation files.

---

## 6. Frontend Architecture and Data Flow

The main data flow is:

```text
Next.js Page
    │
    ▼
Feature Component
    │
    ▼
Custom React Hook
    │
    ▼
API Function (api/)
    │
    ▼
Shared ofetch Client (lib/apiClient.ts)
    │
    ▼
Express Backend (/api/v1)
    │
    ▼
Database / External Services
```

### 6.1 API client

File: `lib/apiClient.ts`

The shared HTTP client:

- Uses `NEXT_PUBLIC_API_URL` as its base URL.
- Uses `credentials: "include"` so browser requests can send authentication cookies.
- Uses `ofetch` for JSON requests and error handling.
- Detects selected access-token-related `401` responses.
- Calls `/api/v1/auth/refresh-token` and retries the original request once.
- Shares an in-progress refresh request so simultaneous failed requests do not independently start multiple refresh calls.

The frontend does not need to manually read an HttpOnly authentication cookie.

### 6.2 React Query provider

Files:

- `providers/index.tsx`
- `providers/query.provider.tsx`

The application creates a TanStack Query client and wraps the application in `QueryClientProvider`.

The default query `staleTime` is **60 seconds**. Individual hooks can override this value. For example:

- Product list and product detail queries use shorter cache windows.
- Admin order queries refresh periodically.
- Customer order and pre-order reservation queries refresh periodically.
- Mutations invalidate relevant query keys so updated data can be fetched again.

### 6.3 Forms and validation

The application uses:

- TanStack Form for form state and submission.
- Zod for schema validation.
- Native browser inputs for simpler settings forms.
- Sonner for success and error notifications.

Validation schemas are located in `validation/`. When changing a form, update the matching schema and TypeScript payload type as well as the UI.

### 6.4 Error handling

Shared helper: `lib/utils.ts`

- `getErrorMessage()` extracts a useful API or JavaScript error message.
- `getFieldError()` extracts the first field-level validation error.
- `roleRoutes()` maps `ADMIN`, `STAFF` and `CUSTOMER` to their dashboard destinations.

The application also contains root-level `error.tsx`, `global-error.tsx` and `not-found.tsx` files, plus dashboard-specific loading and not-found UI.

---

## 7. Client-Side State and Browser Storage

### Shopping cart

File: `hooks/cart.hook.ts`

The cart is stored in browser `localStorage` under:

```text
freshlya-cart
```

Each stored item contains:

- `productId`
- `name`
- `price`
- `imageUrl`
- `quantity`

Zod validates the stored cart structure when it is read. A custom browser event (`freshlya-cart-updated`) notifies components when the cart changes. The hook also listens for the browser `storage` event so changes from another tab can be reflected.

The hook supports:

- Adding an available product.
- Updating quantity.
- Removing an item.
- Clearing the cart.
- Calculating total item quantity.

The current quantity limit is 99 per product.

**Pricing/security rule:** Cart prices are display snapshots, not trusted order totals. The checkout request sends product IDs and quantities. The backend must re-read current product prices and availability and calculate the order total.

### Coupon state

The applied coupon code is stored in `sessionStorage` under:

```text
freshlya-coupon
```

Checkout revalidates the saved coupon when the page opens and again before creating an order. The backend also validates and redeems the coupon during order creation.

### Pending bKash payment

The pending order information is stored in `sessionStorage` under:

```text
freshlya-pending-payment
```

It contains the order ID, order number and, for guest orders, the guest token. This allows the callback page to identify the order after the browser returns from bKash.

Session storage is temporary browser state. It is not a substitute for backend payment verification or durable order records.

---

## 8. Authentication and Role-Based Access

### Roles

The frontend types define three roles:

| Role | Main destination | Main access |
|---|---|---|
| `ADMIN` | `/dashboard/admin` | Full administration and management screens. |
| `STAFF` | `/dashboard/staff` | Order operations and food availability. |
| `CUSTOMER` | `/customer` | Customer dashboard, orders, reservations, wishlist, address and profile. |

### Authentication flow

1. The user submits email and password on `/login`.
2. The frontend calls `POST /api/v1/auth/login`.
3. If the response contains `requiresOtp: true`, the Admin/Staff user is sent through the OTP verification page.
4. The frontend submits the email and OTP to `POST /api/v1/auth/verify-login-otp`.
5. The backend sets the access and refresh cookies.
6. The frontend calls `GET /api/v1/auth/me` to load the current user.
7. The user's role determines the dashboard destination.

The inspected backend sets authentication cookies as HttpOnly cookies. In development it uses `SameSite=Lax`; in production it uses `SameSite=None` with `Secure`.

### Session refresh

When a protected request fails with one of the configured access-token errors, `apiClient.ts` attempts a refresh request and retries the original request once. Authentication endpoints that should not trigger automatic refresh are excluded in the client.

### Authorization

The frontend shells check the current role, but the backend must independently validate the token, account status and role. Protected admin and staff operations must never rely only on frontend navigation checks.

---

## 9. Checkout, Orders and Payment Workflows

### 9.1 Standard checkout

The checkout page currently exposes these payment methods:

- Cash on Delivery (`CASH_ON_DELIVERY`)
- bKash (`BKASH`)

The customer provides a name, phone number and delivery address. An order note and coupon code are optional.

The frontend sends product IDs and quantities to the backend. The backend validates product availability, calculates item totals, applies coupon rules and creates the order.

### 9.2 Cash on Delivery

1. The user submits the checkout form.
2. The frontend creates the order using `POST /api/v1/orders`.
3. The backend returns an order ID and order number.
4. The frontend displays the confirmation.
5. The frontend clears the cart after successful COD order creation.

### 9.3 bKash

1. The frontend creates the order.
2. It stores the pending order details in `sessionStorage`.
3. It calls `POST /api/v1/payments/initiate/:orderId`.
4. The backend returns a checkout URL.
5. The browser redirects to the bKash checkout page.
6. bKash returns the browser to `/payment/bkash/callback`.
7. The callback page reads the payment ID and status.
8. The frontend calls `POST /api/v1/payments/verify`.
9. The cart is cleared only after the backend confirms `PAID`.

The callback page distinguishes success, failure, cancellation, pending and error states. It also provides a verification retry action and, where the original order information is available, a payment retry action.

### 9.4 Public order tracking

The tracking page requests:

```text
GET /api/v1/orders/track/:orderNumber?phone=:phone
```

It displays the order status, delivery details, items and payment information. The order number and phone number are both required by the frontend form.

### 9.5 Pre-order reservation

The public pre-order page loads available events. A visitor selects an event and submits a reservation containing:

- Customer name.
- Customer phone.
- Delivery address.
- Quantity.
- Optional order note.
- Payment method.

The reservation flow supports Cash on Delivery and bKash. A logged-in customer can have their profile information prefilled. The customer account page lists the customer's reservations.

---

## 10. API Integration Reference

All frontend API functions use the `/api/v1` prefix. The base origin is supplied by `NEXT_PUBLIC_API_URL`.

The backend's standard response envelope is:

```json
{
  "success": true,
  "message": "Request completed",
  "data": {}
}
```

The `data` property may be omitted for operations that do not return a data object. Error responses use `success: false` and a `message`.

### 10.1 Authentication — `/auth`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/register` | Register a customer. |
| POST | `/api/v1/auth/login` | Sign in with email and password. |
| POST | `/api/v1/auth/verify-login-otp` | Verify Admin/Staff login OTP. |
| GET | `/api/v1/auth/me` | Get the current authenticated user. |
| POST | `/api/v1/auth/logout` | Clear authentication cookies. |
| POST | `/api/v1/auth/refresh-token` | Refresh the access cookie. |
| POST | `/api/v1/auth/forgot-password` | Request a password-reset OTP. |
| POST | `/api/v1/auth/reset-password` | Reset password using email and OTP. |

### 10.2 Public catalogue — `/categories` and `/products`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/categories` | Load public categories. |
| GET | `/api/v1/products` | Load and filter public products. |
| GET | `/api/v1/products/featured` | Load featured products. |
| GET | `/api/v1/products/:id` | Load one product. |

Admin and Staff catalogue operations are listed below.

### 10.3 Cart, coupons and orders

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/coupons/validate` | Validate a coupon against cart items. |
| POST | `/api/v1/orders` | Create an order. |
| GET | `/api/v1/orders/track/:orderNumber?phone=:phone` | Public order tracking. |
| POST | `/api/v1/payments/initiate/:orderId` | Start online payment. |
| POST | `/api/v1/payments/verify` | Verify the bKash callback/payment. |

### 10.4 Customer account

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/orders/my-orders` | List the authenticated customer's orders. |
| GET | `/api/v1/orders/my-orders/:id` | Get one customer order. |
| PATCH | `/api/v1/orders/:id/cancel` | Cancel an eligible customer order. |
| GET | `/api/v1/pre-orders/my-reservations` | List the customer's pre-order reservations. |
| GET | `/api/v1/wishlists/my-wishlists` | List the customer's food requests. |
| POST | `/api/v1/wishlists` | Submit a food request. |
| PATCH | `/api/v1/users/me` | Update customer profile or delivery information. |
| PATCH | `/api/v1/users/me/change-password` | Change the current user's password. |

### 10.5 Pre-order events

| Method | Endpoint | Access/use |
|---|---|---|
| GET | `/api/v1/pre-orders` | Public active-event listing. |
| GET | `/api/v1/pre-orders/:id` | Public event details. |
| POST | `/api/v1/pre-orders/:id/reserve` | Customer or guest reservation. |
| GET | `/api/v1/pre-orders/admin` | Admin event listing. |
| POST | `/api/v1/pre-orders` | Admin creates an event. |
| PATCH | `/api/v1/pre-orders/:id` | Admin updates an event. |
| PATCH | `/api/v1/pre-orders/:id/status` | Admin changes event status. |
| DELETE | `/api/v1/pre-orders/:id` | Admin deletes an event. |
| GET | `/api/v1/pre-orders/:id/reservations` | Admin/Staff views event reservations. |

### 10.6 Admin and Staff management

| Module | Endpoint(s) | Purpose/access |
|---|---|---|
| Orders | `GET /api/v1/orders`, `GET /api/v1/orders/:id` | Admin/Staff list and inspect orders. |
| Orders | `PATCH /api/v1/orders/:id/status` | Admin/Staff update order status. |
| Orders | `PATCH /api/v1/orders/:id/cancel` | Admin/Customer cancellation endpoint; the Staff UI disables cancellation. |
| Orders | `DELETE /api/v1/orders/:id` | Admin/Staff endpoint. The current UI limits Staff deletion to cancelled orders and reserves bulk deletion for Admin. |
| Products | `GET /api/v1/products/admin` | Admin/Staff product list. |
| Products | `POST /api/v1/products`, `PATCH /api/v1/products/:id`, `DELETE /api/v1/products/:id` | Admin product management. |
| Products | `PATCH /api/v1/products/:id/availability` | Admin/Staff availability update. |
| Products | `PATCH /api/v1/products/:id/featured` | Admin featured status update. |
| Categories | `GET /api/v1/categories/admin`, `POST /api/v1/categories`, `PATCH /api/v1/categories/:id`, `DELETE /api/v1/categories/:id` | Admin category management. |
| Coupons | `GET /api/v1/coupons`, `GET /api/v1/coupons/:id`, `POST /api/v1/coupons`, `PATCH /api/v1/coupons/:id`, `PATCH /api/v1/coupons/:id/status`, `DELETE /api/v1/coupons/:id` | Admin coupon management. |
| Payments | `GET /api/v1/payments`, `PATCH /api/v1/payments/:id/status` | Admin payment management. |
| Users | `GET /api/v1/users`, `GET /api/v1/users/:id`, `PATCH /api/v1/users/:id`, `PATCH /api/v1/users/:id/status` | Admin user and role management. |
| Wishlists | `GET /api/v1/wishlists`, `GET /api/v1/wishlists/:id`, `PATCH /api/v1/wishlists/:id/status`, `DELETE /api/v1/wishlists/:id` | Admin food-request management. |
| Reports | `GET /api/v1/reports/sales` | Admin sales reporting. |
| Restaurant settings | `GET /api/v1/restaurant-settings`, `PUT /api/v1/restaurant-settings` | Public settings read; Admin settings update. |
| Website content | `GET /api/v1/content-pages/:slug` | Public published content. |
| Website content | `GET /api/v1/content-pages/admin/:slug`, `PUT /api/v1/content-pages/admin/:slug` | Admin content editing. |

The backend is the authority for access control. Refer to the backend route definitions and validation schemas before changing a request method, payload or permission expectation.

---

## 11. Environment Configuration

The frontend source reads this environment variable:

| Variable | Required | Description | Local example |
|---|---|---|---|
| `NEXT_PUBLIC_API_URL` | Yes | Base URL of the Express backend. | `http://localhost:5000` |

Create a `.env.local` file in the frontend project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

`NEXT_PUBLIC_API_URL` is exposed to the browser by Next.js, so it must contain only the API origin and must not contain private credentials.

The uploaded frontend archive also contains an `AUTH_COOKIES_SHARED` entry in its local environment file, but no usage of that variable was found in the inspected frontend source. Do not treat it as a required setting unless the implementation is changed to use it.

### Backend integration settings

The backend must be configured separately. At minimum:

- Its `FRONTEND_URL` must match the actual frontend origin.
- Its `DATABASE_URL` must point to the configured PostgreSQL database.
- Authentication secrets must be configured.
- SMTP settings are needed for OTP and email delivery.
- Cloudinary settings are needed for remote image uploads.
- bKash settings and a valid callback URL are needed for online payment.

The supplied backend `.env.example` uses `http://localhost:5173` for `FRONTEND_URL`, but the default Next.js development server runs on `http://localhost:3000`. For local development, update the backend origin setting to `http://localhost:3000`, unless the frontend is intentionally started on another port.

The backend enables credentialed CORS for the configured frontend origin. The browser API client uses credentials, so the CORS origin and authentication-cookie settings must be compatible with the deployed frontend and backend domains.

---

## 12. Local Development Setup

### Requirements

- Node.js compatible with the installed Next.js version.
- npm.
- A running instance of the backend API.
- A configured PostgreSQL database and backend services for the features being tested.

### Install dependencies

Open a terminal in the frontend project root:

```bash
npm install
```

### Configure the API URL

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Restart the Next.js development server whenever an environment variable changes.

### Start the frontend

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Starts the Next.js development server. |
| `npm run build` | Creates the production build. |
| `npm run start` | Starts the production server after a successful build. |
| `npm run lint` | Runs ESLint. |

The supplied frontend `package.json` does not define a test script. Do not assume that `npm test` is available.

---

## 13. Production Build and Deployment

The current `next.config.ts` includes:

- `output: "standalone"` for a standalone production output.
- `cacheComponents: true`.
- `partialPrefetching: true`.
- A Turbopack CSS rule for Tailwind CSS.
- Remote image patterns for:
  - `res.cloudinary.com`
  - `images.unsplash.com`

### Build locally

```bash
npm run lint
npm run build
npm run start
```

### Deployment checklist

1. Set `NEXT_PUBLIC_API_URL` to the production backend API origin.
2. Set the backend `FRONTEND_URL` to the exact production frontend origin.
3. Enable HTTPS for production frontend and backend.
4. Confirm the backend allows credentialed requests from the frontend origin.
5. Confirm authentication cookies work across the deployed domains.
6. Configure the bKash callback URL to point to the deployed frontend callback route and the backend's expected callback configuration.
7. Confirm Cloudinary and other required image hosts are configured.
8. Test customer registration and login.
9. Test Admin/Staff login including email OTP.
10. Test guest and customer checkout.
11. Test successful, failed and cancelled bKash callbacks.
12. Test order tracking, pre-order reservations and dashboard permissions.

If a new image provider is introduced, update `images.remotePatterns` in `next.config.ts` before using its remote URLs with `next/image`.

The frontend archive does not include a `package-lock.json`. For reproducible deployments, generate and commit a lock file using the package manager selected by the project.

---

## 14. UI and Design System

The current UI uses a green, cream and yellow visual theme.

Common visual conventions include:

- Deep green for headers, dashboards and primary actions.
- Cream/off-white backgrounds for public pages.
- Yellow accents for highlighted actions and navigation states.
- Plus Jakarta Sans as the main application font.
- Lucide React icons.
- Responsive layouts with desktop sidebars and mobile navigation drawers.

Shared UI components include:

- `components/share/Header.tsx`
- `components/share/Footer.tsx`
- `components/share/Logo.tsx`
- `components/share/FoodCategoryNav.tsx`
- `components/share/HeaderSearchForm.tsx`
- `components/share/RestaurantStatus.tsx`
- `components/share/SessionChecking.tsx`
- `components/share/InfoPageLayout.tsx`

Use shared components where possible instead of creating a second implementation of an existing header, form, status label or layout.

---

## 15. Development Guidelines

When adding or changing a feature, follow this sequence:

1. **Identify the route.** Find the relevant `page.tsx` and layout.
2. **Find the feature component.** Reuse an existing component when appropriate.
3. **Check the domain type.** Update the relevant file in `types/`.
4. **Check validation.** Update or add a schema in `validation/`.
5. **Add or update the API function.** Keep HTTP request details in `api/`.
6. **Add or update the React Query hook.** Keep query keys, mutations and invalidation in `hooks/`.
7. **Connect the component.** Keep UI rendering separate from request construction where practical.
8. **Handle all request states.** Include loading, empty, error and success states.
9. **Check permissions.** Confirm the backend route enforces the required role.
10. **Run lint and build.** Check for TypeScript, lint and production-build errors.

### Naming and organization

- Use PascalCase for React component files and component names where consistent with the existing code.
- Use descriptive domain names for API modules, hooks and types.
- Keep request/response interfaces in `types/`.
- Keep reusable formatting and business-independent helpers in `lib/`.
- Keep feature-specific UI in the relevant `components/` subfolder.
- Use the `@/` import alias for project-root imports.

### Query and mutation practices

- Use stable, descriptive React Query keys.
- Pass the provided `AbortSignal` to API functions where supported.
- Invalidate related query keys after successful mutations.
- Avoid duplicating backend data in local component state unless it is temporary form or interaction state.
- Keep server-calculated prices, order status and payment status authoritative.

### Form practices

- Validate user input before sending it.
- Keep validation messages understandable.
- Disable submit controls while mutations are pending.
- Show success and failure notifications.
- Do not trust client-side validation as a replacement for backend validation.

---

## 16. Current Implementation Notes and Items to Verify

The following observations come from inspecting the supplied frontend and backend source. They are included to prevent the documentation from claiming that unfinished or mismatched behaviour is already supported.

### 16.1 Language switcher

The public header displays a `বাংলা` button, but the inspected button has no click handler or locale-switching implementation. The current application should therefore be documented as English-first; the visible button is not evidence of a working bilingual system.

### 16.2 Delivery charge calculation

The frontend displays delivery-related information, but the inspected backend `priceCart()` implementation currently sets `deliveryChargeCents` to zero. No Dhaka/Chattogram/other-district delivery tier calculation was found in the inspected order-pricing code.

If location-based delivery fees are required, implement and test the pricing rules in the backend before presenting them as active checkout functionality.

### 16.3 Payment methods

The current checkout and pre-order forms expose Cash on Delivery and bKash. The inspected backend order-creation service also accepts only these two payment methods. Do not describe Nagad, Stripe or other payment methods as active checkout options based only on broader payment type declarations.

### 16.4 Guest wishlist detection

The public wishlist component checks for a guest authentication error using `statusCode === 400` and the message `Access token not found.` The inspected backend `Auth()` middleware returns HTTP `401` for a missing access token. The frontend API client may also attempt token refresh before returning an error.

Verify this flow end-to-end and align the guest detection with the actual `ofetch` error properties and backend response. Otherwise, a guest may see an account-check error instead of the guest wishlist form.

### 16.5 Default logo asset

The authentication pages use `/images/logo.png` as a fallback when no restaurant logo URL is available. That file was not present in the supplied `public/` directory. Add the asset or provide a valid restaurant logo URL so the fallback does not result in a missing image.

### 16.6 Brand naming consistency

The visible application metadata and dashboard use “Side Kitchen”, while some fallback text and browser storage keys use “Freshlya”/`freshlya-*`. Confirm the intended final brand and standardize user-facing labels, metadata, storage keys and email wording where appropriate. Do not rename storage keys casually after deployment without considering existing browser data.

### 16.7 Metadata

The root metadata description still contains the generic create-next-app text. Update the title and description to the approved production brand and search-engine description.

### 16.8 Environment variable usage

`NEXT_PUBLIC_API_URL` is the frontend environment variable read by the current source. `AUTH_COOKIES_SHARED` appears in the supplied local environment file but was not found in the frontend source. Remove unused settings only after confirming they are not required by an external deployment process.

### 16.9 Image host allowlist

Next.js remote images are configured for Cloudinary and Unsplash only. If a product or category image is served from another host, add that host to `images.remotePatterns` or use an approved image-delivery approach.

### 16.10 Lock file and tests

The supplied frontend archive does not include a `package-lock.json`, and the frontend package scripts do not include a test command. Add a lock file and an automated test strategy if repeatable CI builds and regression testing are required.

---

## 17. Troubleshooting

| Problem | Things to check |
|---|---|
| API requests fail or return 404 | Confirm `NEXT_PUBLIC_API_URL`, backend port and `/api/v1` route prefix. |
| Browser reports a CORS error | Confirm backend `FRONTEND_URL` exactly matches the frontend origin and credentialed CORS is enabled. |
| Login works but dashboard redirects or fails | Check `/api/v1/auth/me`, cookie delivery, account `isActive` and user role. |
| Admin/Staff cannot complete login | Check the email provider, OTP delivery, OTP expiry and `/verify-otp` flow. |
| Session repeatedly expires | Check access/refresh cookie configuration, refresh-token validity and the API client's refresh request. |
| Product images do not render | Confirm the image URL and that its hostname is allowed in `next.config.ts`. |
| Cart is empty after reopening the browser | Check browser localStorage and the `freshlya-cart` key. |
| Coupon is rejected | Confirm the coupon is active, within its date range, meets minimum order amount and usage limits, and is valid for the current user. |
| bKash callback cannot verify | Check callback query parameters, backend bKash credentials, callback configuration, pending session data and guest token. |
| Public content page is unavailable | Confirm the content page exists, is published and the public slug matches the admin editor slug. |
| Guest wishlist does not open | Verify the guest-detection mismatch described in Section 16.4. |

---

## 18. Key Files for Future Developers

| File | Why it matters |
|---|---|
| `app/layout.tsx` | Root providers, global styles, font and metadata. |
| `app/(public)/layout.tsx` | Public header, footer and main layout. |
| `components/admin/admin-shell.tsx` | Admin session and role guard, navigation and logout. |
| `components/staff/staff-shell.tsx` | Staff session and role guard, navigation and logout. |
| `components/customer/customer-shell.tsx` | Customer session and role guard, navigation and logout. |
| `lib/apiClient.ts` | Shared HTTP configuration, cookies and access-token refresh. |
| `providers/query.provider.tsx` | TanStack Query client configuration. |
| `hooks/cart.hook.ts` | Local cart storage and cart operations. |
| `components/form/checkout-form.tsx` | Order creation, coupon revalidation and bKash initiation. |
| `app/(public)/payment/bkash/callback/page.tsx` | bKash return and verification UI. |
| `api/` | API request definitions. |
| `hooks/` | Query and mutation definitions. |
| `types/` | Shared domain and API types. |
| `validation/` | Zod validation schemas. |

---

## 19. Scope of This README

This document describes the frontend files supplied in `frontentzip.zip` and uses `backendzip.zip` only to verify the frontend's integration contracts and the implementation notes above.

It does not claim that the frontend has been successfully built, deployed or tested against a live backend. Before production release, run the lint/build commands and perform end-to-end testing with the actual backend, database, email provider, image service and bKash environment.

