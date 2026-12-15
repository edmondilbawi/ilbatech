"use client";

import {
  ChevronDown,
  Compass,
  ContactRound,
  Globe2,
  LayoutDashboard,
  Smartphone,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { getContactPath, getSitePath } from "@/config/site";
import styles from "@/app/services/services.module.css";

export type ServiceIconName =
  | "portfolio"
  | "website"
  | "systems"
  | "mobile"
  | "automation"
  | "general";

export type ServiceRecommendation = {
  id: string;
  option: string;
  title: string;
  description: string;
  examples: string[];
  icon: ServiceIconName;
  contactService:
    | "Website Development"
    | "Mobile Application"
    | "AI & Task Automation"
    | "Not sure, I need advice";
};

const recommendationIcons = {
  portfolio: ContactRound,
  website: Globe2,
  systems: LayoutDashboard,
  mobile: Smartphone,
  automation: Workflow,
  general: Compass,
} satisfies Record<ServiceIconName, typeof ContactRound>;

export function ServiceRecommender({
  services,
}: {
  services: ServiceRecommendation[];
}) {
  const [selectedId, setSelectedId] = useState("");
  const selectedService = services.find((service) => service.id === selectedId);
  const RecommendationIcon = selectedService
    ? recommendationIcons[selectedService.icon]
    : null;

  return (
    <div className={styles.recommender}>
      <div className={styles.recommenderIntro}>
        <span className={styles.compassIcon}>
          <Compass aria-hidden="true" size={20} strokeWidth={1.6} />
        </span>
        <div>
          <h2>Not sure which service you need?</h2>
          <p>Start with what you want to achieve.</p>
        </div>
      </div>

      <label className={styles.visuallyHidden} htmlFor="service-goal">
        Select what you want to achieve
      </label>
      <div className={styles.selectWrap}>
        <select
          id="service-goal"
          value={selectedId}
          onChange={(event) => setSelectedId(event.currentTarget.value)}
        >
          <option value="">Select...</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.option}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" size={18} strokeWidth={1.7} />
      </div>

      <div className={styles.recommendationLive} aria-live="polite">
        {selectedService && RecommendationIcon && (
          <div
            className={styles.recommendation}
            role="region"
            aria-label="Service recommendation"
          >
            <p className={styles.recommendationLabel}>A service to consider</p>
            <div className={styles.recommendationHeading}>
              <span>
                <RecommendationIcon aria-hidden="true" size={19} strokeWidth={1.6} />
              </span>
              <div>
                <h3>{selectedService.title}</h3>
                <p>{selectedService.description}</p>
              </div>
            </div>
            {selectedService.examples.length > 0 && (
              <div className={styles.recommendationTags} aria-label="Examples">
                {selectedService.examples.map((example) => (
                  <span key={example}>{example}</span>
                ))}
              </div>
            )}
            <div className={styles.recommendationActions}>
              <Link
                className={styles.discussButton}
                href={getContactPath(selectedService.contactService)}
              >
                Discuss your idea
              </Link>
              <Link className={styles.examplesLink} href={getSitePath("/work")}>
                Explore examples
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
