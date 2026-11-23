"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand } from "@/components/site-header";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";
import type { AuthUser } from "@/lib/auth-server";

const roleLinks = {
  customer: [
    { href: "/dashboard/customer", label: "Overview" },
    { href: "/dashboard/customer/bookings", label: "My Bookings" },
    { href: "/dashboard/customer/payments", label: "Payment History" },
  ],
  technician: [
    { href: "/dashboard/technician", label: "Overview" },
    { href: "/dashboard/technician/add-service", label: "Add Service" },
    { href: "/dashboard/technician/my-services", label: "My Services" },
    { href: "/dashboard/technician/requests", label: "Repair Requests" },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview" },
    { href: "/dashboard/admin/users", label: "Manage Users" },
    { href: "/dashboard/admin/services", label: "Service Approval" },
    { href: "/dashboard/admin/bookings", label: "All Bookings" },
    { href: "/dashboard/admin/transactions", label: "Transactions" },
  ],
} as const;

function DashboardLinks({ role, onNavigate }: { role: AuthUser["role"]; onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Dashboard navigation" className="flex flex-col gap-1">
      {roleLinks[role].map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onNavigate}
          aria-current={pathname === link.href ? "page" : undefined}
          className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${pathname === link.href ? "bg-[#e8f3ed] text-[#075f50]" : "text-[#52645c] hover:bg-[#f2f7f3] hover:text-[#075f50]"}`}
        >
          {link.label}
        </Link>
      ))}
      <Link
        href="/dashboard/profile"
        onClick={onNavigate}
        aria-current={pathname === "/dashboard/profile" ? "page" : undefined}
        className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${pathname === "/dashboard/profile" ? "bg-[#e8f3ed] text-[#075f50]" : "text-[#52645c] hover:bg-[#f2f7f3] hover:text-[#075f50]"}`}
      >
        Update Profile
      </Link>
    </nav>
  );
}

export function DashboardShell({ user, children }: { user: AuthUser; children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: session } = authClient.useSession();
  const displayUser = session?.user ?? user;

  return (
    <div className="dashboard-shell min-h-screen bg-[#f7faf6] md:grid md:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="hidden border-r border-[#dce7de] bg-white p-6 md:flex md:flex-col">
        <Brand />
        <div className="mt-10"><DashboardLinks role={user.role} /></div>
        <Link href="/" className="mt-auto px-4 pt-8 text-sm font-semibold text-[#075f50] hover:underline">Back to Home</Link>
      </aside>

      <div className="min-w-0">
        <header className="flex min-h-20 items-center justify-between gap-4 border-b border-[#dce7de] bg-white px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="md:hidden" aria-label="Open dashboard menu">Menu</Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-72">
                <SheetHeader><SheetTitle>Dashboard menu</SheetTitle><SheetDescription>Navigate your FixMate account.</SheetDescription></SheetHeader>
                <div className="px-4"><DashboardLinks role={user.role} onNavigate={() => setMenuOpen(false)} /></div>
                <Link href="/" onClick={() => setMenuOpen(false)} className="mt-auto px-8 pb-6 text-sm font-semibold text-[#075f50]">Back to Home</Link>
              </SheetContent>
            </Sheet>
            <span className="font-semibold">{user.role[0].toUpperCase() + user.role.slice(1)} Dashboard</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/" className="hidden text-sm font-semibold text-[#075f50] hover:underline sm:block">Home</Link>
            <div className="hidden text-right sm:block"><strong className="block text-sm">{displayUser.name}</strong><Badge variant="secondary" className="capitalize">{displayUser.role}</Badge></div>
            <Avatar size="lg"><AvatarImage src={displayUser.image || undefined} alt={displayUser.name} /><AvatarFallback>{displayUser.name?.slice(0, 1).toUpperCase()}</AvatarFallback></Avatar>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
