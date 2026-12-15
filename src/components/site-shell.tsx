import { ArrowRight, ChevronRight, Mail, MessageCircleMore } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { MobileNavigation } from "@/components/mobile-navigation";
import { BUSINESS_SERVICES } from "@/config/v4-content";
import { getContactPath, getSitePath, SITE } from "@/config/site";

export function Wordmark() {
  return (
    <a
      href={getSitePath("/")}
      className="wordmark"
      aria-label={`${SITE.name} home`}
    >
      <Image
        className="brand-mark"
        src="/brand-mark.webp"
        alt=""
        width={36}
        height={36}
        unoptimized
        aria-hidden="true"
      />
      <span className="brand-word">
        <span className="brand-lead">{SITE.wordmark.lead}</span>
        <span className="brand-accent">{SITE.wordmark.accent}</span>
      </span>
    </a>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <a href={getSitePath(href)} className={`button button--${variant}`}>
      {children}
      {variant === "primary" && (
        <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
      )}
    </a>
  );
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span />{children}</p>;
}

export function SiteHeader({
  activePage,
}: {
  activePage?: "home" | "services" | "work" | "about" | "contact";
} = {}) {
  const themedPage = activePage === "services" || activePage === "work";

  return (
    <header className={themedPage ? `site-header site-header--${activePage}` : "site-header"}>
      <a href="#top" className="skip-link">
        Skip to main content
      </a>
      <div className="container nav">
        <Wordmark />
        <nav aria-label="Main navigation" className="desktop-nav">
          <a href={getSitePath("/")} aria-current={activePage === "home" ? "page" : undefined}>Home</a>
          <a href={getSitePath("/services")} aria-current={activePage === "services" ? "page" : undefined}>Services</a>
          <a href={getSitePath("/work")} aria-current={activePage === "work" ? "page" : undefined}>Work</a>
          <a href={getSitePath("/about")} aria-current={activePage === "about" ? "page" : undefined}>About Us</a>
          <a href={getSitePath("/contact")} aria-current={activePage === "contact" ? "page" : undefined}>Contact</a>
        </nav>
        <a className="nav-cta" href={getContactPath()}>
          Let&apos;s Talk
          <ChevronRight aria-hidden="true" size={16} />
        </a>
        <MobileNavigation activePage={activePage} />
      </div>
    </header>
  );
}

export function SiteFooter({ page }: { page?: "services" | "work" } = {}) {
  const themedPage = page === "services" || page === "work";

  return (
    <footer className={themedPage ? `site-footer site-footer--${page}` : "site-footer"}>
      <div className="container footer-grid">
        <div className="footer-brand">
          <Wordmark />
          <strong>Technology built around your business.</strong>
        </div>
        <nav aria-label="Company">
          <h2>Company</h2>
          <a href={getSitePath("/about")}>About Us</a>
          <a href={getSitePath("/contact")}>Contact</a>
        </nav>
        <nav aria-label="Services">
          <h2>Services</h2>
          {BUSINESS_SERVICES.map((service) => (
            <a key={service.title} href={getSitePath(service.href)}>
              {service.title}
            </a>
          ))}
        </nav>
        <nav aria-label="Work">
          <h2>Work</h2>
          <a href={getSitePath("/work")}>Explore Our Work</a>
        </nav>
        <nav aria-label="Contact">
          <h2>Contact</h2>
          <a className="footer-email" href={`mailto:${SITE.email}`}>
            <Mail aria-hidden="true" size={15} />
            {SITE.email}
          </a>
          <a
            className="footer-whatsapp"
            href={SITE.whatsappUrl}
            aria-label={`Contact ${SITE.shortName} on WhatsApp at ${SITE.phoneDisplay}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircleMore aria-hidden="true" size={15} />
            WhatsApp
          </a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {SITE.shortName}. All rights reserved.</span>
        <a href="#top">
          Back to top <ArrowRight aria-hidden="true" size={15} />
        </a>
      </div>
    </footer>
  );
}
