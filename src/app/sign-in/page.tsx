import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Sign in" };
export default function SignInPage() { return <section className="account-pending"><div className="account-pending-card"><span className="step-icon"><Icon name="shield" /></span><span className="eyebrow">ACCOUNT ACCESS</span><h1>Sign in is being connected.</h1><p>The public service catalog is ready to explore. Secure customer and technician accounts are the next part of the build.</p><Link className="button button-primary" href="/services">Explore services <Icon name="arrow" /></Link></div></section>; }
