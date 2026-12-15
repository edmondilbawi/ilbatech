import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { getSitePath } from "@/config/site";
import styles from "@/app/work/work.module.css";

export function PortfolioDemoPlaceholder({
  name,
  type,
}: {
  name: string;
  type: "Personal Portfolio" | "Business Portfolio";
}) {
  return (
    <>
      <SiteHeader activePage="work" />
      <main id="top" className={styles.placeholderPage}>
        <section className={`container ${styles.placeholderPanel}`}>
          <p>Stage 1 placeholder</p>
          <h1>{name}</h1>
          <h2>{type}</h2>
          <p>
            This approved portfolio demo route is prepared for its complete implementation
            in a subsequent stage.
          </p>
          <Link href={getSitePath("/work")}>
            <ArrowLeft aria-hidden="true" size={16} />
            Back to Work
          </Link>
        </section>
      </main>
      <SiteFooter page="work" />
    </>
  );
}
