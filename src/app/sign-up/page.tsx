import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Create an account" };
export default function SignUpPage() { return <section className="account-pending"><div className="account-pending-card"><span className="step-icon"><Icon name="tools" /></span><span className="eyebrow">JOIN FIXMATE</span><h1>Accounts are being set up.</h1><p>Customer and technician registration will open once secure authentication and the service database are connected.</p><Link className="button button-primary" href="/services">Explore services <Icon name="arrow" /></Link></div></section>; }
