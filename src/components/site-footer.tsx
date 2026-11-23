import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Brand } from "@/components/site-header";
import { categories } from "@/lib/catalog";

const projectUrl = "https://github.com/shajib97/fixmate-client";

function XLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.4l7.3-8.5L1.9 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z" />
    </svg>
  );
}

function GithubLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.77.6-3.36-1.18-3.36-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.82.09-.64.35-1.08.64-1.33-2.21-.25-4.54-1.11-4.54-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.35c.85 0 1.7.11 2.5.34 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.33 4.69-4.55 4.94.36.31.68.91.68 1.84v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

function FacebookLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M15 8h-2V6.5c0-.5.2-.5.6-.5H15V3h-2.3C10 3 9 4.6 9 6.4V8H7v3h2v10h4V11h2l.4-3H13" />
    </svg>
  );
}

function InstagramLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteFooter() {
  const email = process.env.NEXT_PUBLIC_FIXMATE_CONTACT_EMAIL?.trim() || "prantabhattacherjee@gmail.com";
  const phone = process.env.NEXT_PUBLIC_FIXMATE_CONTACT_PHONE?.trim() || "01516131840";
  const address = process.env.NEXT_PUBLIC_FIXMATE_CONTACT_ADDRESS?.trim() || "Dhaka, Bangladesh";
  const xUrl = process.env.NEXT_PUBLIC_FIXMATE_X_URL?.trim();
  const facebookUrl = process.env.NEXT_PUBLIC_FIXMATE_FACEBOOK_URL?.trim() || "https://www.facebook.com/prantabhattacherjee";
  const instagramUrl = process.env.NEXT_PUBLIC_FIXMATE_INSTAGRAM_URL?.trim();

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Brand light />
          <p>
            Good people, good fixes, and a simpler way to get back to your day.
          </p>
          <div className="social-links" aria-label="FixMate social links">
            <a href={projectUrl} target="_blank" rel="noopener noreferrer" aria-label="FixMate on GitHub"><GithubLogo /></a>
            {xUrl && <a href={xUrl} target="_blank" rel="noopener noreferrer" aria-label="FixMate on X"><XLogo /></a>}
            {facebookUrl && <a href={facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="FixMate on Facebook"><FacebookLogo /></a>}
            {instagramUrl && <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="FixMate on Instagram"><InstagramLogo /></a>}
          </div>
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
          <h3>Contact</h3>
          <span className="footer-contact"><MapPin aria-hidden="true" />{address}</span>
          {email && <a className="footer-contact" href={`mailto:${email}`}><Mail aria-hidden="true" />{email}</a>}
          {phone && <a className="footer-contact" href={`tel:${phone.replace(/[^+\d]/g, "")}`}><Phone aria-hidden="true" />{phone}</a>}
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
