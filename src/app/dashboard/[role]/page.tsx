import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-server";
import { dashboardPath } from "@/lib/auth-routes";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { OverviewStats } from "@/components/overview-stats";

const roleTitles = {
  customer: "Customer",
  technician: "Technician",
  admin: "Admin",
} as const;

type Props = { params: Promise<{ role: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { role } = await params;

  return {
    title: `${roleTitles[role as keyof typeof roleTitles] || "Dashboard"} dashboard`,
  };
}

export default async function RoleDashboard({ params }: Props) {
  const { role } = await params;
  if (!(role in roleTitles)) notFound();

  const user = await getCurrentUser();

  if (!user) {
    redirect(`/sign-in?next=${encodeURIComponent(`/dashboard/${role}`)}`);
  }

  if (user.role !== role) redirect(dashboardPath(user.role));

  return (
    <section className="dashboard-preview">
      <div className="container">
        <Card className="dashboard-card dashboard-overview-card">
          <span className="eyebrow">
            {roleTitles[role as keyof typeof roleTitles].toUpperCase()}{" "}
            DASHBOARD
          </span>

          <h1>Welcome back, {user.name.split(" ")[0]}.</h1>

          <p>
            {role === "technician"
              ? "Manage your repair services and submit new listings for approval."
              : role === "admin"
                ? "Review technician services before they appear in the public catalog."
                : "Track your repair requests and check their status."}
          </p>

          <OverviewStats role={role as keyof typeof roleTitles} />

          <div className="dashboard-preview-actions flex-wrap">
            {role === "customer" && (
              <>
                <Button asChild className="button button-primary">
                  <Link href="/dashboard/customer/bookings">My Bookings</Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="button button-ghost"
                >
                  <Link href="/dashboard/customer/payments">
                    Payment History
                  </Link>
                </Button>
              </>
            )}

            {role === "technician" && (
              <>
                <Button asChild className="button button-primary">
                  <Link href="/dashboard/technician/add-service">
                    Add service <Icon name="arrow" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="button button-ghost"
                >
                  <Link href="/dashboard/technician/my-services">
                    My services
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="button button-ghost"
                >
                  <Link href="/dashboard/technician/requests">
                    Repair Requests
                  </Link>
                </Button>
              </>
            )}

            {role === "admin" && (
              <>
                <Button asChild className="button button-primary">
                  <Link href="/dashboard/admin/services">
                    Review services <Icon name="arrow" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="button button-ghost"
                >
                  <Link href="/dashboard/admin/users">Manage Users</Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="button button-ghost"
                >
                  <Link href="/dashboard/admin/bookings">All Bookings</Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="button button-ghost"
                >
                  <Link href="/dashboard/admin/transactions">Transactions</Link>
                </Button>
              </>
            )}

            <Button asChild variant="outline" className="button button-ghost">
              <Link href="/dashboard/profile">Update profile</Link>
            </Button>

            <Button asChild variant="outline" className="button button-ghost">
              <Link href="/services">Browse services</Link>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
