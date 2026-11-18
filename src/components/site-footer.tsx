import Link from "next/link";
import { Brand } from "@/components/site-header";
import { categories } from "@/lib/catalog";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Brand light />
          <p>
            Good people, good fixes, and a simpler way to get back to your day.
          </p>
          <span className="footer-preview">
            Project preview · Contact and social channels will be added at
            launch.
          </span>
        </div>
        <div>
          <h3>Explore</h3>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">How it works</Link>
        </div>
        <div>
          <h3>Popular repairs</h3>
          {categories.slice(0, 4).map((category) => (
            <Link
              href={`/services?category=${encodeURIComponent(category.name)}`}
              key={category.name}
            >
              {category.name}
            </Link>
          ))}
        </div>
        <div>
          <h3>Location</h3>
          <span>Dhaka, Bangladesh</span>
          <span>Customer support is being set up.</span>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} FixMate. Made for better repairs.
        </span>
        <span>Local expertise, less guesswork.</span>
      </div>
    </footer>
  );
}
