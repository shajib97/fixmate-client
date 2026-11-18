# FixMate

FixMate is an in-progress device and home appliance repair platform. Customers will be able to find a local technician, request a repair, track its status, and pay after the job is completed. Technicians will manage services and requests; admins will review listings and oversee the platform.

## Current state

The public client includes a responsive landing page, a service catalog with search, filters, sorting and pagination, service detail pages, an About page, and loading/error/404 states. The public pages read approved services from the separate `fixmate-server` API when `FIXMATE_API_URL` is set. Without that setting, they show 12 clearly marked **preview entries from `src/lib/catalog.ts`**. Sign-in and sign-up routes currently explain that account access is being built; they do not accept credentials.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To use live database services, run the sibling `fixmate-server` project and copy `.env.local.example` to `.env.local`. The API URL is server-side only. If a configured API is unavailable, the page shows an error instead of silently showing preview data.

## Planned next milestones

1. BetterAuth registration and login, with role-based protected routes and JWT-verified API access.
2. Technician service management and admin approval in the separate backend.
3. Customer repair requests, enforced job-status transitions, dashboards, and Stripe Checkout after completion.
4. ImgBB uploads, seeded connected test data, deployment configuration, and production checks.

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and custom CSS. The separate backend uses Express and MongoDB. Authentication, image upload, and payment packages have not been installed yet.

Live URL and test credentials will be added when those systems are implemented and deployed.
