import type { Metadata } from "next";
import {
  ArrowRight,
  FileText,
  Focus,
  GraduationCap,
  MapPin,
  Palette,
  PanelsTopLeft,
  Search,
  Table2,
  Target,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getPortfolioPath, PORTRAIT } from "@/config/personal-portfolio";
import styles from "../portfolio.module.css";

export const metadata: Metadata = {
  title: "About",
};

const values = [
  { label: "Curiosity", Icon: Search },
  { label: "Clarity", Icon: Focus },
  { label: "Purpose", Icon: Target },
];

const tools = [
  { label: "Figma", Icon: Palette },
  { label: "Excel", Icon: Table2 },
  { label: "Notion", Icon: FileText },
  { label: "Miro", Icon: PanelsTopLeft },
];

export default function AboutPortfolioPage() {
  return (
    <main id="portfolio-main">
      <section className={styles.pageIntroSection}>
        <div className={`${styles.shell} ${styles.biographyGrid}`}>
          <div>
            <p className={styles.eyebrow}>My background</p>
            <h1>The person behind the work.</h1>
            <span className={styles.sandLine} aria-hidden="true" />
            <div className={styles.biographyCopy}>
              <p>
                I&apos;m Karim, a business and digital strategy professional based in
                Lebanon. My interests revolve around understanding challenges,
                exploring opportunities and developing practical solutions.
              </p>
              <p>I value curiosity, collaboration and continuous learning.</p>
            </div>
            <p className={styles.locationLine}>
              <MapPin aria-hidden="true" size={14} /> Based in Lebanon
            </p>
          </div>
          <figure className={styles.portraitFigure}>
            <Image
              className={styles.portraitImage}
              src={PORTRAIT.src}
              alt={PORTRAIT.alt}
              width={660}
              height={880}
              unoptimized
              priority
              sizes="(max-width: 700px) 180px, 220px"
            />
            <figcaption>
              Fictional identity; portrait photograph is illustrative.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>My mindset</p>
          <div className={styles.mindsetGrid}>
            <h2>Understanding before solving.</h2>
            <p className={styles.leadText}>
              Before developing a solution, I take the time to understand the people,
              processes and challenges behind it. I combine analytical thinking with
              creative problem solving to develop practical ideas.
            </p>
          </div>
          <div className={styles.valueList}>
            {values.map(({ label, Icon }) => (
              <div key={label}>
                <Icon aria-hidden="true" size={18} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.contentSection} ${styles.beigeSection}`}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>Academic foundation</p>
          <h2>Education &amp; qualifications</h2>
          <div className={styles.educationList}>
            <article>
              <GraduationCap aria-hidden="true" size={19} />
              <div>
                <div>
                  <h3>Bachelor&apos;s in Business &amp; Technology</h3>
                  <span>2018 — 2022</span>
                </div>
                <p>
                  Business management, information systems and analytical problem
                  solving.
                </p>
              </div>
            </article>
            <article>
              <FileText aria-hidden="true" size={19} />
              <div>
                <div>
                  <h3>User Experience Design</h3>
                  <span>2023</span>
                </div>
                <p>
                  Professional development in digital experience planning and user
                  research.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.shell}>
          <p className={styles.eyebrow}>Capabilities</p>
          <h2>Professional toolkit</h2>
          <div className={styles.toolkitList}>
            <article>
              <h3>Business Analysis</h3>
              <p>Requirements analysis, process mapping and stakeholder communication.</p>
            </article>
            <article>
              <h3>Digital Strategy</h3>
              <p>User journeys, wireframing and information architecture.</p>
            </article>
            <article>
              <h3>Research</h3>
              <p>Customer interviews, data analysis and research synthesis.</p>
            </article>
          </div>

          <div className={styles.aboutLowerGrid}>
            <div>
              <p className={styles.eyebrow}>Tools</p>
              <div className={styles.toolsList}>
                {tools.map(({ label, Icon }) => (
                  <div key={label}>
                    <Icon aria-hidden="true" size={17} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2>Languages</h2>
              <div className={styles.languageList}>
                <p><span>Arabic</span><strong>Native</strong></p>
                <p><span>English</span><strong>Fluent</strong></p>
                <p><span>French</span><strong>Intermediate</strong></p>
              </div>
              <Link className={styles.inlineLink} href={getPortfolioPath("/experience")}>
                View professional experience <ArrowRight aria-hidden="true" size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
