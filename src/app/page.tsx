import Link from "next/link";
import { categories } from "@/lib/catalog";
import { getFeaturedServices } from "@/lib/service-api";
import { ServiceCard } from "@/components/service-card";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    icon: "search",
    title: "Find your fix",
    text: "Explore trusted repair services for the devices and appliances you rely on.",
  },
  {
    number: "02",
    icon: "calendar",
    title: "Tell us what happened",
    text: "Share the problem and choose a day that works for you.",
  },
  {
    number: "03",
    icon: "tools",
    title: "Follow the progress",
    text: "Your technician updates the job from request to completion.",
  },
  {
    number: "04",
    icon: "shield",
    title: "Pay after the repair",
    text: "Review the completed work, then pay securely online.",
  },
] as const;

export default async function Home() {
  const featured = await getFeaturedServices();
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" /> REPAIRS MADE SIMPLE
            </span>
            <h1>
              When things break, <em>we make it right.</em>
            </h1>
            <p>
              From cracked screens to quiet refrigerators, find a skilled local
              technician and stay in the loop until the job is done.
            </p>
            <div className="hero-actions">
              <Button asChild className="button button-primary"><Link href="/services">Explore services <Icon name="arrow" /></Link></Button>
              <Button asChild variant="outline" className="button button-ghost"><Link href="/about">See how it works <Icon name="arrow" /></Link></Button>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack">
                <span>AR</span>
                <span>SM</span>
                <span>TK</span>
              </div>
              <div>
                <strong>One less thing to worry about</strong>
                <small>Clear steps. Local expertise. Pay after service.</small>
              </div>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Illustration of a technician repairing household devices"
            role="img"
          >
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-device">
              <div className="device-top">
                <span />
                <span />
                <span />
              </div>
              <div className="device-screen">
                <div className="screen-sun" />
                <div className="screen-mountain" />
                <div className="screen-check">
                  <Icon name="check" />
                </div>
              </div>
            </div>
            <Card className="floating-card floating-card-top">
              <span className="floating-icon">
                <Icon name="shield" />
              </span>
              <div>
                <strong>Trusted local help</strong>
                <small>Repair with confidence</small>
              </div>
            </Card>
            <Card className="floating-card floating-card-bottom">
              <span className="floating-icon orange">
                <Icon name="tools" />
              </span>
              <div>
                <strong>Job completed</strong>
                <small>Ready when you are</small>
              </div>
              <span className="success-tick">
                <Icon name="check" />
              </span>
            </Card>
            <div className="spark spark-a">✦</div>
            <div className="spark spark-b">✳</div>
            <div className="spark spark-c">✦</div>
          </div>
        </div>
      </section>

      <section className="category-strip" aria-label="Repair categories">
        <div className="container category-strip-inner">
          <span>WHAT NEEDS FIXING?</span>
          <div className="category-strip-links">
            {categories.slice(0, 6).map((category) => (
              <Link
                key={category.name}
                href={`/services?category=${encodeURIComponent(category.name)}`}
              >
                <Icon name={category.icon} /> {category.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                {featured.preview ? "SAMPLE SERVICES" : "LATEST SERVICES"}
              </span>
              <h2>Good hands for every kind of fix.</h2>
              <p>
                {featured.preview
                  ? "Preview the service experience with example listings. Live, approved services will appear here once the database is connected."
                  : "Explore recently approved services from local technicians, with clear starting prices and a simple path to getting things working again."}
              </p>
            </div>
            <Link className="text-link" href="/services">
              Browse all services <Icon name="arrow" />
            </Link>
          </div>
          {featured.items.length ? (
            <div className="service-grid">
              {featured.items.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          ) : (
            <Card className="empty-state">
              <h3>No services available yet</h3>
              <p>Approved technician services will appear here soon.</p>
            </Card>
          )}
        </div>
      </section>

      <section className="section how-section">
        <div className="container">
          <div className="center-heading">
            <span className="eyebrow">HOW FIXMATE WORKS</span>
            <h2>A better way to get it fixed.</h2>
            <p>Four simple steps from “it&apos;s broken” to “all sorted.”</p>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <Card className="step-card" key={step.number}>
                <div className="step-icon">
                  <Icon name={step.icon} />
                </div>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section categories-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND YOUR CATEGORY</span>
              <h2>
                Whatever stopped working,
                <br />
                start here.
              </h2>
            </div>
            <p className="section-side-note">
              The right repair starts with the right specialist. Pick a category
              and see what is available.
            </p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Card className="category-shell" key={category.name}>
              <Link
                className="category-card"
                href={`/services?category=${encodeURIComponent(category.name)}`}
              >
                <span className={`category-icon category-${category.tone}`}>
                  <Icon name={category.icon} />
                </span>
                <strong>{category.name}</strong>
                <Icon name="arrow" />
              </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">READY WHEN YOU ARE</span>
            <h2>Get your day back on track.</h2>
            <p>
              Find a repair service nearby and take the first step toward a
              working device.
            </p>
          </div>
          <Button asChild className="button button-light"><Link href="/services">Find a repair service <Icon name="arrow" /></Link></Button>
        </div>
      </section>
    </>
  );
}
