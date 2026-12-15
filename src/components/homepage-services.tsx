"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { getSitePath } from "@/config/site";
import styles from "@/app/home.module.css";

const SERVICES = [
  {
    id: "portfolio",
    number: "01",
    title: "Personal & Business Portfolios",
    description: "Present your identity, experience and work online.",
    className: styles.servicePortfolio,
  },
  {
    id: "websites",
    number: "02",
    title: "Websites",
    description: "Create an online presence that reflects your business.",
    className: styles.serviceWebsites,
  },
  {
    id: "systems",
    number: "03",
    title: "Custom Business Systems",
    description: "Simplify and organize your daily business operations.",
    className: styles.serviceSystems,
  },
  {
    id: "apps",
    number: "04",
    title: "Mobile Apps",
    description: "Make your services accessible wherever your customers are.",
    className: styles.serviceApps,
  },
  {
    id: "automation",
    number: "05",
    title: "AI & Automation",
    description: "Reduce repetitive tasks and make better use of your time.",
    className: styles.serviceAutomation,
  },
] as const;

export function HomepageServices() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const compositionRef = useRef<HTMLDivElement>(null);
  const selectedService = SERVICES.find((service) => service.id === selectedId);

  useEffect(() => {
    const composition = compositionRef.current;
    if (!composition || typeof IntersectionObserver === "undefined") return;

    composition.dataset.motion = "ready";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        composition.dataset.visible = "true";
        observer.disconnect();
      },
      { threshold: 0.18 },
    );

    observer.observe(composition);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.services} aria-labelledby="home-services-title">
      <div className={`container ${styles.sectionInner}`}>
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}><span aria-hidden="true" />Our Services</p>
          <h2 id="home-services-title">
            <span>Digital solutions tailored&nbsp;</span>
            <span>to your goals.</span>
          </h2>
        </div>

        <div className={styles.servicesComposition} ref={compositionRef}>
          <div className={styles.serviceFirstRow}>
            {SERVICES.slice(0, 2).map((service) => (
              <ServiceButton
                key={service.id}
                service={service}
                selected={selectedId === service.id}
                onSelect={() => setSelectedId((current) => current === service.id ? null : service.id)}
              />
            ))}
          </div>

          <div className={styles.serviceMiddleRow}>
            <span className={styles.serviceConnector} aria-hidden="true"><i /></span>
            <ServiceButton
              service={SERVICES[2]}
              selected={selectedId === SERVICES[2].id}
              onSelect={() => setSelectedId((current) => current === SERVICES[2].id ? null : SERVICES[2].id)}
            />
          </div>

          <div className={styles.serviceFinalRow}>
            {SERVICES.slice(3).map((service) => (
              <ServiceButton
                key={service.id}
                service={service}
                selected={selectedId === service.id}
                onSelect={() => setSelectedId((current) => current === service.id ? null : service.id)}
              />
            ))}
          </div>
        </div>

        <div className={styles.serviceResponse} aria-live="polite">
          {selectedService ? (
            <div key={selectedService.id}>
              <strong>{selectedService.title}</strong>
              <p>{selectedService.description}</p>
            </div>
          ) : <span>Select a service to learn more.</span>}
        </div>

        <div className={styles.serviceFooter}>
          <a className={styles.primaryButton} href={getSitePath("/services")}>
            Explore our services <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function ServiceButton({ service, selected, onSelect }: {
  service: (typeof SERVICES)[number];
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={`${styles.serviceItem} ${service.className} ${selected ? styles.serviceSelected : ""}`}
      aria-pressed={selected}
      aria-expanded={selected}
      onClick={onSelect}
    >
      <span className={styles.serviceMeta}><small>{service.number}</small><ArrowUpRight aria-hidden="true" /></span>
      <strong>{service.title}</strong>
      <i aria-hidden="true" />
    </button>
  );
}
