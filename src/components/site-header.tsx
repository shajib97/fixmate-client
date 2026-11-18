"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Icon } from "@/components/icons";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/auth-routes";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "How it works" },
];

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand${light ? " brand-light" : ""}`}
      aria-label="FixMate home"
    >
      <span className="brand-mark">
        <Icon name="tools" />
      </span>
      <span>
        fix<span className="brand-accent">mate</span>
        <span className="brand-period">.</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const user = session?.user;

  async function signOut() {
    const result = await authClient.signOut();
    if (result.error) return toast.error(result.error.message || "Could not sign out.");
    toast.success("Signed out.");
    setOpen(false);
    router.replace("/");
    router.refresh();
  }
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Brand />
        <nav
          className={`nav-links${open ? " nav-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href ||
                (link.href === "/services" && pathname.startsWith("/services"))
                  ? "active"
                  : ""
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {!isPending && <div className="mobile-auth">{user ? <><Link href={dashboardPath(user.role)} onClick={() => setOpen(false)}>Dashboard</Link><button type="button" onClick={signOut}>Sign out</button></> : <><Link href="/sign-in" onClick={() => setOpen(false)}>Sign in</Link><Link href="/sign-up" onClick={() => setOpen(false)}>Create account</Link></>}</div>}
        </nav>
        <div className="nav-actions">
          {!isPending && (user ? <details className="profile-menu"><summary aria-label="Open profile menu"><span className="profile-avatar">{user.image ? <Image src={user.image} alt="" width={39} height={39} unoptimized /> : user.name?.slice(0, 1).toUpperCase()}</span></summary><div className="profile-dropdown"><strong>{user.name}</strong><span className="profile-role">{user.role}</span><Link href={dashboardPath(user.role)}>Dashboard</Link><Link href="/dashboard/profile">Update profile</Link><button type="button" onClick={signOut}>Sign out</button></div></details> : <><Link className="sign-in-link" href="/sign-in">Sign in</Link><Link className="button button-primary nav-sign-up" href="/sign-up">Get started <Icon name="arrow" /></Link></>)}
        </div>
        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
