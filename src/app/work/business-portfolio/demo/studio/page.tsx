import type { Metadata } from "next";
import { Ear, Focus, MapPin } from "lucide-react";
import Image from "next/image";
import { STUDIO_TEAM } from "@/config/business-portfolio";
import styles from "../business-portfolio.module.css";

export const metadata: Metadata = { title: "The Studio" };

const values = [
  { label: "Listening", Icon: Ear },
  { label: "Context", Icon: MapPin },
  { label: "Attention to detail", Icon: Focus },
] as const;

export default function StudioPage() {
  return (
    <main id="business-main">
      <section className={styles.pageIntro}>
        <div className={styles.narrowShell}>
          <p className={styles.eyebrow}>The Studio</p>
          <h1>Design with a clear purpose.</h1>
          <p className={styles.leadText}>
            Dar &amp; Form is an independent design studio established in Beirut in
            2018. Our work spans residential architecture, commercial spaces and
            hospitality interiors.
          </p>
        </div>
      </section>

      <section className={styles.compactSection}>
        <div className={`${styles.narrowShell} ${styles.storyGrid}`}>
          <div>
            <h2>Our story</h2>
            <p>
              The studio began with an interest in how thoughtful design can improve
              everyday life. Our approach is grounded in understanding people and
              respecting the character of each place.
            </p>
          </div>
          <Image
            src="/images/dar-form/studio-story-door.jpg"
            alt="Arched wooden doorway set into a natural stone wall"
            width={900}
            height={1350}
            sizes="150px"
            unoptimized
          />
        </div>
      </section>

      <section className={styles.compactSection}>
        <div className={styles.narrowShell}>
          <h2>Meet our founder</h2>
          <div className={styles.founderGrid}>
            <Image
              src="/images/dar-form/founder-jad-mansour.jpg"
              alt="Illustrative portrait of a Middle Eastern professional in a dark shirt"
              width={800}
              height={1202}
              sizes="170px"
              unoptimized
            />
            <div>
              <h3>Jad Mansour</h3>
              <p className={styles.roleLabel}>Founder &amp; Creative Director</p>
              <p>
                A Lebanese design professional interested in contemporary
                architecture, local materials and the relationship between people and
                their surroundings.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.beigeSection}`}>
        <div className={styles.shell}>
          <div className={styles.teamHeading}>
            <h2>Our team</h2>
            <p>
              A collaborative practice bringing together design, technical expertise
              and client coordination.
            </p>
          </div>
          <div className={styles.teamGrid}>
            {STUDIO_TEAM.map((member) => (
              <article key={member.name}>
                <Image
                  src={member.image}
                  alt={member.alt}
                  width={member.width}
                  height={member.height}
                  sizes="(max-width: 700px) 44vw, 170px"
                  unoptimized
                />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
          <p className={styles.photoDisclosure}>
            Fictional studio team. Photographs are illustrative.
          </p>
          <div className={styles.studioValues}>
            {values.map(({ label, Icon }) => (
              <div key={label}>
                <Icon aria-hidden="true" size={20} strokeWidth={1.45} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
