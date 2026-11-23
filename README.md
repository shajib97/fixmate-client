# FixMate

FixMate is a device and home appliance repair platform. Customers find technicians, request repairs, track jobs, and pay after completion. Technicians manage services and requests; admins review listings, users, bookings, and transactions.

## Project status and features

Live site: [fixmate-client-gray.vercel.app](https://fixmate-client-gray.vercel.app). The production API is [fixmate-server-sajib10.vercel.app](https://fixmate-server-sajib10.vercel.app). Public catalog pages, demo sign-in and dashboard sessions, and private API role guards have been checked on the deployed sites. The webhook accepts signed events. A Stripe Sandbox Checkout payment was recorded, marked its booking paid, and appeared in customer history and admin transactions. Production client aliases redirect to the public hostname so Checkout returns to the same browser session.

- Responsive home, About, service catalog, and service detail pages; server-side search, filters, sorting, and pagination.
- BetterAuth registration and sign-in, protected role-based dashboards, profile editing, and ImgBB photo uploads.
- Technician service management, admin service approval, customer bookings, technician job status updates, and admin bookings.
- Stripe Sandbox Checkout, payment verification and webhook handling, customer payment history, and admin transactions with revenue totals.
- Dashboard overview statistics and booking timelines, loading skeletons, error pages, and empty states.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Start the sibling [FixMate server](https://github.com/shajib97/fixmate-server), copy `.env.local.example` to `.env.local`, and set `FIXMATE_API_URL` to the server URL. Set `NEXT_PUBLIC_FIXMATE_AUTH_URL` to the client origin (locally, `http://localhost:3000`); Next.js proxies `/api/*` to the server so dashboard session cookies stay on the client host. Without `FIXMATE_API_URL`, public pages show labeled sample services; repair requests require a connected server. Footer contact and social links can be configured in `.env.local`.

## Demo accounts and submission

The server's `npm run seed:demo -- --apply` command creates two technician accounts, one customer account, 12 approved services, and six bookings. Demo emails: `fixmate.demo.arif@example.com`, `fixmate.demo.samira@example.com`, and `fixmate.demo.customer@example.com`. Their shared password is in the server's Git ignored `.demo-credentials.json`; provide it privately to the reviewer.

| Submission item                  | Status                                                                    |
| -------------------------------- | ------------------------------------------------------------------------- |
| Live site URL                    | https://fixmate-client-gray.vercel.app                                    |
| Production API                   | https://fixmate-server-sajib10.vercel.app                                 |
| Client repository                | https://github.com/shajib97/fixmate-client                                |
| Server repository                | https://github.com/shajib97/fixmate-server                                |
| Admin account                    | `fixmate.admin.14064371@example.com`; password must be provided privately |
| Technician and customer accounts | Demo emails above; password in the server's ignored credentials file      |

## Stack

Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, BetterAuth, Sonner, and Lucide icons. The server uses Express, MongoDB, JWT, ImgBB, and Stripe. Run `npm run lint` and `npm run build` to check the client.

Do not commit account passwords, database credentials, or Stripe keys.
