"use client";

import { ArrowUpRight, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BusinessPortfolioMark } from "@/components/business-portfolio-mark";
import { CopyBusinessEmailButton } from "@/components/business-portfolio-interactions";
import {
  BUSINESS_PORTFOLIO_BASE_PATH,
  getBusinessPortfolioPath,
} from "@/config/business-portfolio";
import styles from "@/app/work/business-portfolio/demo/business-portfolio.module.css";

const exploreLinks = [
  ["The Studio", "/studio"],
  ["Projects", "/projects"],
  ["Services", "/services"],
  ["FAQs", "/faqs"],
  ["Contact", "/contact"],
] as const;

export function BusinessPortfolioFooter() {
  const pathname = usePathname();
  const isHome =
    pathname === BUSINESS_PORTFOLIO_BASE_PATH ||
    pathname === `${BUSINESS_PORTFOLIO_BASE_PATH}/`;

  return (
    <footer className={styles.businessFooter}>
      {isHome ? (
        <section className={styles.footerInvitation}>
          <div>
            <h2>Have a project in mind?</h2>
            <p>We would love to hear your ideas.</p>
          </div>
          <Link
            className={styles.footerInvitationButton}
            href={getBusinessPortfolioPath("/contact")}
          >
            Start a conversation <ArrowUpRight aria-hidden="true" size={15} />
          </Link>
        </section>
      ) : null}

      <div className={`${styles.shell} ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Link href={getBusinessPortfolioPath()} aria-label="Dar & Form home">
            <BusinessPortfolioMark size={27} />
            <span>
              <strong>DAR &amp; FORM</strong>
              <small>Architecture &amp; Interiors</small>
            </span>
          </Link>
          <Link className={styles.returnHome} href={getBusinessPortfolioPath()}>
            <Home aria-hidden="true" size={15} /> Return home
          </Link>
        </div>

        <div className={styles.footerLinks}>
          <h3>Explore</h3>
          {exploreLinks.map(([label, path]) => (
            <Link href={getBusinessPortfolioPath(path)} key={label}>
              {label}
            </Link>
          ))}
        </div>

        <div className={styles.footerContact}>
          <h3>Contact</h3>
          <p>Beirut, Lebanon</p>
          <div className={styles.footerEmailLine}>
            <span>studio@example.com</span>
            <CopyBusinessEmailButton />
          </div>
          <p>Mon–Fri · 9 AM–6 PM</p>
          <Link href={getBusinessPortfolioPath("/privacy")}>Privacy</Link>
        </div>
      </div>

      <div className={`${styles.shell} ${styles.footerLower}`}>
        <span>© 2026 · Fictional business demo</span>
        <span>Designed by ILBATECH</span>
      </div>
    </footer>
  );
}
