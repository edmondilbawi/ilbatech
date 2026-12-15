"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  getPortfolioPath,
  PORTFOLIO_BASE_PATH,
} from "@/config/personal-portfolio";
import styles from "@/app/work/personal-portfolio/demo/portfolio.module.css";

const navigation = [
  { label: "Home", href: getPortfolioPath(), segment: "" },
  { label: "About", href: getPortfolioPath("/about"), segment: "/about" },
  {
    label: "Projects",
    href: getPortfolioPath("/projects"),
    segment: "/projects",
  },
  {
    label: "Experience",
    href: getPortfolioPath("/experience"),
    segment: "/experience",
  },
  {
    label: "Contact",
    href: getPortfolioPath("/contact"),
    segment: "/contact",
  },
] as const;

function isActive(pathname: string, segment: string) {
  if (!segment) {
    return (
      pathname === PORTFOLIO_BASE_PATH ||
      pathname === `${PORTFOLIO_BASE_PATH}/`
    );
  }

  return pathname.startsWith(`${PORTFOLIO_BASE_PATH}${segment}`);
}

export function PersonalPortfolioNavigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const cvIsActive = pathname.startsWith(
    `${PORTFOLIO_BASE_PATH}/cv`,
  );

  return (
    <header className={styles.portfolioHeader}>
      <div className={styles.shell}>
        <nav className={styles.portfolioNav} aria-label="Karim Haddad portfolio">
          <Link className={styles.portfolioIdentity} href={getPortfolioPath()}>
            <span className={styles.monogram} aria-hidden="true">
              KH<span>.</span>
            </span>
            <span className={styles.identityDivider} aria-hidden="true" />
            <span>Karim Haddad</span>
          </Link>

          <div className={styles.desktopLinks}>
            {navigation.map((item) => (
              <Link
                className={
                  isActive(pathname, item.segment) ? styles.activeNavLink : undefined
                }
                href={item.href}
                key={item.label}
                onClick={() => setIsOpen(false)}
                aria-current={
                  isActive(pathname, item.segment) ? "page" : undefined
                }
              >
                {item.label}
              </Link>
            ))}
            <Link
              className={`${styles.cvNavButton} ${
                cvIsActive ? styles.cvNavButtonActive : ""
              }`}
              href={getPortfolioPath("/cv")}
              aria-current={cvIsActive ? "page" : undefined}
            >
              View CV <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            className={styles.mobileMenuButton}
            type="button"
            aria-label={isOpen ? "Close portfolio menu" : "Open portfolio menu"}
            aria-controls="portfolio-mobile-menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </nav>

        {isOpen ? (
          <nav
            id="portfolio-mobile-menu"
            className={styles.mobileMenu}
            aria-label="Mobile portfolio navigation"
          >
            {navigation.map((item) => (
              <Link
                className={
                  isActive(pathname, item.segment) ? styles.activeMobileLink : undefined
                }
                href={item.href}
                key={item.label}
                onClick={() => setIsOpen(false)}
                aria-current={
                  isActive(pathname, item.segment) ? "page" : undefined
                }
              >
                {item.label}
              </Link>
            ))}
            <Link
              className={styles.mobileCvLink}
              href={getPortfolioPath("/cv")}
              onClick={() => setIsOpen(false)}
            >
              View CV <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
