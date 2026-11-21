# FixMate

FixMate is an in-progress device and home appliance repair platform. Customers will be able to find a local technician, request a repair, track its status, and pay after the job is completed. Technicians will manage services and requests; admins will review listings and oversee the platform.

## Current state

The public client includes a responsive landing page, a service catalog with search, filters, sorting and pagination, service detail pages, an About page, and loading/error/404 states. The public pages read approved services from the separate `fixmate-server` API when `FIXMATE_API_URL` is set. Without that setting, they show 12 clearly marked **preview entries from `src/lib/catalog.ts`**. BetterAuth sign-in and sign-up support customer and technician accounts. Technicians can add, edit, and delete their own service listings; admins can approve or reject them. New and edited services are pending until approved.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To use live database services, run the sibling `fixmate-server` project and copy `.env.local.example` to `.env.local`. `FIXMATE_API_URL` is used by server-rendered public pages; `NEXT_PUBLIC_FIXMATE_AUTH_URL` is used by the browser for BetterAuth and JWT-protected APIs. If a configured API is unavailable, the page shows an error instead of silently showing preview data. Service image uploads require `IMGBB_API_KEY` in the server's `.env`.

## Planned next milestones

1. Customer repair requests and role-specific booking dashboards.
2. Enforced job-status transitions and Stripe Checkout after completion.
3. Seeded connected test data, deployment configuration, and production checks.

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, and BetterAuth. The separate backend uses Express, MongoDB, BetterAuth, and ImgBB. Stripe is installed on the backend for the later payment milestone.

Live URL and test credentials will be added when those systems are implemented and deployed.
