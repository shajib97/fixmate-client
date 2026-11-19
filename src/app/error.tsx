"use client";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <section className="not-found">
      <div className="container">
        <span className="not-found-art">
          <Icon name="tools" />
        </span>
        <span className="eyebrow">SOMETHING WENT WRONG</span>
        <h1>We hit a little snag.</h1>
        <p>
          Please try again. If the problem continues, head back to the home
          page.
        </p>
        <div className="error-actions">
          <Button
            type="button"
            onClick={reset}
            className="button button-primary"
          >
            Try again
          </Button>
          <Button asChild variant="outline" className="button button-ghost"><Link href="/">Back to home <Icon name="arrow" /></Link></Button>
        </div>
      </div>
    </section>
  );
}
