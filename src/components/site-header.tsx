"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Icon } from "@/components/icons";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/auth-routes";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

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
        <nav className="nav-links" aria-label="Main navigation">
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
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          {!isPending && (user ? <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" size="icon-lg" aria-label="Open profile menu"><Avatar size="lg"><AvatarImage src={user.image || undefined} alt={user.name} /><AvatarFallback>{user.name?.slice(0, 1).toUpperCase()}</AvatarFallback></Avatar></Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-56"><div className="flex flex-col gap-1 px-2 py-2"><strong>{user.name}</strong><Badge variant="secondary" className="w-fit capitalize">{user.role}</Badge></div><DropdownMenuSeparator /><DropdownMenuItem asChild><Link href={dashboardPath(user.role)}>Dashboard</Link></DropdownMenuItem><DropdownMenuItem asChild><Link href="/dashboard/profile">Update profile</Link></DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem onSelect={signOut}>Sign out</DropdownMenuItem></DropdownMenuContent></DropdownMenu> : <><Button variant="ghost" asChild><Link href="/sign-in">Sign in</Link></Button><Button className="button button-primary nav-sign-up" asChild><Link href="/sign-up">Get started <Icon name="arrow" /></Link></Button></>)}
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild><Button variant="outline" size="icon" className="menu-button" aria-label="Open menu"><Icon name="menu" /></Button></SheetTrigger>
          <SheetContent><SheetHeader><SheetTitle>FixMate menu</SheetTitle><SheetDescription>Find repairs and manage your account.</SheetDescription></SheetHeader><nav className="flex flex-col gap-2 px-4" aria-label="Mobile navigation">{links.map((link) => <Button key={link.href} variant={pathname === link.href ? "secondary" : "ghost"} asChild className="justify-start"><Link href={link.href} onClick={() => setOpen(false)}>{link.label}</Link></Button>)}</nav><div className="mt-auto flex flex-col gap-2 p-4">{!isPending && (user ? <><Button asChild><Link href={dashboardPath(user.role)} onClick={() => setOpen(false)}>Dashboard</Link></Button><Button variant="outline" asChild><Link href="/dashboard/profile" onClick={() => setOpen(false)}>Update profile</Link></Button><Button variant="ghost" onClick={signOut}>Sign out</Button></> : <><Button variant="outline" asChild><Link href="/sign-in" onClick={() => setOpen(false)}>Sign in</Link></Button><Button asChild><Link href="/sign-up" onClick={() => setOpen(false)}>Create account</Link></Button></>)}</div></SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
