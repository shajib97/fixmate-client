import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Service } from "@/lib/catalog";

export function ServiceArt({
  service,
  large = false,
}: {
  service: Service;
  large?: boolean;
}) {
  if (service.image) {
    return (
      <div className={`service-art${large ? " service-art-large" : ""}`}>
        <Image src={service.image} alt={`${service.title} service`} fill sizes={large ? "(max-width: 760px) 100vw, 60vw" : "(max-width: 760px) 100vw, 33vw"} className="service-photo" />
      </div>
    );
  }
  return (
    <div
      className={`service-art art-${service.tone}${large ? " service-art-large" : ""}`}
      role="img"
      aria-label={`${service.category} repair illustration`}
    >
      <div className="art-ring art-ring-one" />
      <div className="art-ring art-ring-two" />
      <div className="art-symbol">
        <Icon name={service.icon} />
      </div>
      <span className="art-spark art-spark-one">✦</span>
      <span className="art-spark art-spark-two">✳</span>
    </div>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="service-card">
      <Link
        href={`/services/${service.id}`}
        className="service-card-art-link"
        aria-label={`View ${service.title}`}
      >
        <ServiceArt service={service} />
      </Link>
      <CardContent className="service-card-body">
        <div className="service-meta">
          <Badge variant="secondary">{service.category}</Badge>
          <Badge variant="outline">{service.serviceMode}</Badge>
        </div>
        <h3>
          <Link href={`/services/${service.id}`}>{service.title}</Link>
        </h3>
        <p className="service-location">
          <Icon name="pin" /> {service.serviceArea}
        </p>
        <p className="service-technician">By {service.technicianName}</p>
        <div className="service-card-bottom">
          <div>
            <small>Starts at</small>
            <strong>${service.basePrice}</strong>
          </div>
          <Button asChild variant="outline" size="icon" className="round-arrow">
            <Link href={`/services/${service.id}`} aria-label={`View details for ${service.title}`}>
              <Icon name="arrow" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
