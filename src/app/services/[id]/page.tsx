import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService } from "@/lib/service-api";
import { ServiceArt } from "@/components/service-card";
import { Icon } from "@/components/icons";

type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const service = await getService(id);
  return { title: service?.title || "Service not found" };
}
export default async function ServiceDetailsPage({ params }: Props) {
  const { id } = await params;
  const service = await getService(id);
  if (!service) notFound();
  return (
    <>
      <section className="detail-breadcrumb">
        <div className="container">
          <Link href="/services">Services</Link>
          <span>/</span>
          <span>{service.category}</span>
          <span>/</span>
          <strong>{service.title}</strong>
        </div>
      </section>
      <section className="section detail-section">
        <div className="container detail-grid">
          <div>
            <ServiceArt service={service} large />
            <div className="detail-copy">
              <span className="eyebrow">ABOUT THIS SERVICE</span>
              <h2>What this repair includes</h2>
              <p>{service.description}</p>
              <p>
                Tell the technician what is happening with your device or
                appliance when you request a repair. They can review the details
                and confirm the next step.
              </p>
            </div>
          </div>
          <aside className="detail-side">
            <span className="detail-category">{service.category}</span>
            <h1>{service.title}</h1>
            <div className="detail-facts">
              <div>
                <Icon name="pin" />
                <span>
                  <small>Service area</small>
                  {service.serviceArea}
                </span>
              </div>
              <div>
                <Icon name="clock" />
                <span>
                  <small>Estimated time</small>
                  {service.estimatedDuration}
                </span>
              </div>
              <div>
                <Icon name="tools" />
                <span>
                  <small>Service type</small>
                  {service.serviceMode}
                </span>
              </div>
            </div>
            <div className="detail-price">
              <span>Starting at</span>
              <strong>${service.basePrice}</strong>
              <small>
                Final amount is confirmed after the work is complete.
              </small>
            </div>
            <div className="detail-request">
              <p>
                Repair requests will open when customer accounts and bookings
                are connected.
              </p>
              <Link className="button button-primary" href="/services">
                Explore more services <Icon name="arrow" />
              </Link>
            </div>
            <div className="technician-card">
              <span className="technician-avatar">
                {service.technicianName
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <div>
                <small>YOUR TECHNICIAN</small>
                <strong>{service.technicianName}</strong>
                <p>{service.technicianBio}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
