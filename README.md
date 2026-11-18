# FixMate

FixMate is an in-progress device and home appliance repair platform. Customers will be able to find a local technician, request a repair, track its status, and pay after the job is completed. Technicians will manage services and requests; admins will review listings and oversee the platform.

## Current state

The first client milestone is implemented: a responsive landing page, a browsable sample service catalog with search and filters, service detail pages, an About page, and loading/error/404 states. The 12 catalog entries are **preview data in `src/lib/catalog.ts`**, not database records or approved live services. Sign-in and sign-up routes currently explain that account access is being built; they do not accept credentials.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Planned next milestones

1. Express API and MongoDB collections for users, services, bookings, and payments.
2. BetterAuth registration and login, with role-based protected routes and JWT-verified API access.
3. Technician service management, admin approval, and database-backed public catalog search/filter/sort.
4. Customer repair requests, enforced job-status transitions, dashboards, and Stripe Checkout after completion.
5. ImgBB uploads, seeded connected test data, deployment configuration, and production checks.

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, and custom CSS. The backend, authentication, database, image upload, and payment packages have not been installed yet.

Live URL and test credentials will be added when those systems are implemented and deployed.
