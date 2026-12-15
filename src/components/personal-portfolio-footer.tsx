import { ArrowUpRight, House, Mail } from "lucide-react";
import Link from "next/link";
import { getPortfolioPath } from "@/config/personal-portfolio";
import styles from "@/app/work/personal-portfolio/demo/portfolio.module.css";

export function PortfolioContactInvitation() {
  return (
    <section className={styles.footerInvitation} aria-labelledby="connect-title">
      <div>
        <h2 id="connect-title">Let&apos;s connect.</h2>
        <p>Open to opportunities and collaborations.</p>
      </div>
      <Link href={getPortfolioPath("/contact")}>
        Get in touch <ArrowUpRight aria-hidden="true" size={15} />
      </Link>
    </section>
  );
}

export function PersonalPortfolioFooter() {
  return (
    <footer className={styles.portfolioFooter}>
      <div className={styles.shell}>
        <div className={styles.footerMain}>
          <div>
            <strong>Karim Haddad</strong>
            <a href="mailto:karim@example.com">karim@example.com</a>
          </div>
          <div className={styles.footerIcons} aria-label="Footer shortcuts">
            <a href="mailto:karim@example.com" aria-label="Email Karim Haddad">
              <Mail aria-hidden="true" size={16} />
            </a>
            <Link href={getPortfolioPath()} aria-label="Return to portfolio home">
              <House aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 · Fictional portfolio demo</span>
          <span>Designed by ILBATECH</span>
        </div>
      </div>
    </footer>
  );
}
