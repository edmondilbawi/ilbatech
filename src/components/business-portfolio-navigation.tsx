"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BusinessPortfolioMark } from "@/components/business-portfolio-mark";
import {
  BUSINESS_PORTFOLIO_BASE_PATH,
  getBusinessPortfolioPath,
} from "@/config/business-portfolio";
import styles from "@/app/work/business-portfolio/demo/business-portfolio.module.css";

const navigation = [
  { label: "Home", segment: "", href: getBusinessPortfolioPath() },
  {
    label: "The Studio",
    segment: "/studio",
    href: getBusinessPortfolioPath("/studio"),
  },
  {
    label: "Projects",
    segment: "/projects",
    href: getBusinessPortfolioPath("/projects"),
  },
  {
    label: "Services",
    segment: "/services",
    href: getBusinessPortfolioPath("/services"),
  },
  {
    label: "FAQs",
    segment: "/faqs",
    href: getBusinessPortfolioPath("/faqs"),
  },
] as const;

function isActive(pathname: string, segment: string) {
  if (!segment) {
    return (
      pathname === BUSINESS_PORTFOLIO_BASE_PATH ||
      pathname === `${BUSINESS_PORTFOLIO_BASE_PATH}/`
    );
  }

  return pathname.startsWith(`${BUSINESS_PORTFOLIO_BASE_PATH}${segment}`);
}

export function BusinessPortfolioNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const contactIsActive = pathname.startsWith(
    `${BUSINESS_PORTFOLIO_BASE_PATH}/contact`,
  );

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className={styles.businessHeader}>
      <div className={styles.shell}>
        <nav className={styles.businessNav} aria-label="Dar & Form">
          <Link className={styles.businessIdentity} href={getBusinessPortfolioPath()}>
            <BusinessPortfolioMark />
            <span>
              <strong>DAR &amp; FORM</strong>
              <small>Architecture &amp; Interiors</small>
            </span>
          </Link>

          <div className={styles.desktopLinks}>
            {navigation.map((item) => {
              const active = isActive(pathname, item.segment);
              return (
                <Link
                  className={active ? styles.activeNavLink : undefined}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  key={item.label}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              className={`${styles.contactNavButton} ${
                contactIsActive ? styles.contactNavButtonActive : ""
              }`}
              href={getBusinessPortfolioPath("/contact")}
              aria-current={contactIsActive ? "page" : undefined}
            >
              Contact <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </div>

          <button
            ref={buttonRef}
            className={styles.mobileMenuButton}
            type="button"
            aria-label={isOpen ? "Close Dar & Form menu" : "Open Dar & Form menu"}
            aria-controls="dar-form-mobile-menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>

        {isOpen ? (
          <nav
            id="dar-form-mobile-menu"
            className={styles.mobileMenu}
            aria-label="Mobile Dar & Form navigation"
          >
            {navigation.map((item) => {
              const active = isActive(pathname, item.segment);
              return (
                <Link
                  className={active ? styles.activeMobileLink : undefined}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setIsOpen(false)}
                  key={item.label}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              className={styles.mobileContactLink}
              href={getBusinessPortfolioPath("/contact")}
              onClick={() => setIsOpen(false)}
            >
              Contact <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
