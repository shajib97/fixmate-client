import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "How it works" };
const steps = [
  { n: "01", title: "Find a service", text: "Browse by category and choose a service that fits your device, location and schedule.", icon: "search" },
  { n: "02", title: "Send the details", text: "Describe the problem and choose your preferred date. Your request goes straight to the technician.", icon: "calendar" },
  { n: "03", title: "Track the repair", text: "Follow the job as it moves from requested to accepted, in progress and completed.", icon: "tools" },
  { n: "04", title: "Pay once it is done", text: "When the repair is complete, review the final amount and pay securely online.", icon: "shield" },
] as const;
export default function AboutPage() {
  return <><section className="page-banner about-banner"><div className="container"><span className="eyebrow">HOW FIXMATE WORKS</span><h1>A clear path from broken to better.</h1><p>Repair should feel straightforward. FixMate brings the service, the updates and the payment into one place.</p></div></section><section className="section"><div className="container about-steps">{steps.map((step) => <div className="about-step" key={step.n}><span className="about-number">{step.n}</span><span className="step-icon"><Icon name={step.icon} /></span><div><h2>{step.title}</h2><p>{step.text}</p></div></div>)}</div></section><section className="section about-promise"><div className="container promise-grid"><div><span className="eyebrow">THE FIXMATE WAY</span><h2>More clarity at every step.</h2><p>Know who is handling your repair, what stage the job is at, and when payment is due.</p><Link href="/services" className="button button-primary">Browse services <Icon name="arrow" /></Link></div><div className="promise-cards"><div><Icon name="shield" /><strong>Skilled local technicians</strong><p>Find a specialist for the repair you actually need.</p></div><div><Icon name="calendar" /><strong>Progress you can follow</strong><p>Stay informed as your job moves through each stage.</p></div><div><Icon name="check" /><strong>Pay after completion</strong><p>Payment comes after the technician finishes the work.</p></div></div></div></section></>;
}
