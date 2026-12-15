import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import {
  BusinessEnquiryForm,
  CopyBusinessEmailButton,
} from "@/components/business-portfolio-interactions";
import { getBusinessPortfolioPath } from "@/config/business-portfolio";
import styles from "../business-portfolio.module.css";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main id="business-main">
      <section className={styles.pageIntro}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>Get in touch</p>
          <h1>Tell us about your project.</h1>
          <p className={styles.leadText}>
            Share your ideas and requirements with us. We would love to learn more
            about your project.
          </p>
        </div>
      </section>
      <section className={styles.contactSection}>
        <div className={`${styles.shell} ${styles.contactGrid}`}>
          <aside className={styles.contactInformation}>
            <div>
              <MapPin aria-hidden="true" size={19} strokeWidth={1.5} />
              <span>
                <small>Location</small>
                <strong>Beirut, Lebanon</strong>
              </span>
            </div>
            <div>
              <Mail aria-hidden="true" size={19} strokeWidth={1.5} />
              <span>
                <small>Email</small>
                <strong>studio@example.com</strong>
              </span>
              <CopyBusinessEmailButton label />
            </div>
            <Link href={getBusinessPortfolioPath("/privacy")}>
              Privacy information
            </Link>
          </aside>
          <BusinessEnquiryForm />
        </div>
      </section>
    </main>
  );
}
