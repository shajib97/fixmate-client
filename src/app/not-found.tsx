import Link from "next/link";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <span className="not-found-art">
          <Icon name="tools" />
        </span>
        <span className="eyebrow">404 · PAGE NOT FOUND</span>
        <h1>Looks like this page needs a fix.</h1>
        <p>
          The page may have moved or the link may be broken. Let&apos;s get you
          back on track.
        </p>
        <Button asChild className="button button-primary"><Link href="/">Back to home <Icon name="arrow" /></Link></Button>
      </div>
    </section>
  );
}
