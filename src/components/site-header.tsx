"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icons";

const links = [{ href: "/", label: "Home" }, { href: "/services", label: "Services" }, { href: "/about", label: "How it works" }];

export function Brand({ light = false }: { light?: boolean }) {
  return <Link href="/" className={`brand${light ? " brand-light" : ""}`} aria-label="FixMate home"><span className="brand-mark"><Icon name="tools" /></span><span>fix<span className="brand-accent">mate</span><span className="brand-period">.</span></span></Link>;
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container nav-inner"><Brand /><nav className={`nav-links${open ? " nav-open" : ""}`} aria-label="Main navigation">{links.map((link) => <Link key={link.href} href={link.href} className={pathname === link.href || (link.href === "/services" && pathname.startsWith("/services")) ? "active" : ""} onClick={() => setOpen(false)}>{link.label}</Link>)}<div className="mobile-auth"><Link href="/sign-in" onClick={() => setOpen(false)}>Sign in</Link><Link href="/sign-up" onClick={() => setOpen(false)}>Create account</Link></div></nav><div className="nav-actions"><Link className="sign-in-link" href="/sign-in">Sign in</Link><Link className="button button-primary nav-sign-up" href="/sign-up">Get started <Icon name="arrow" /></Link></div><button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button></div></header>;
}
