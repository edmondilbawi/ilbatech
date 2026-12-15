"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getSitePath } from "@/config/site";
import styles from "@/app/home.module.css";

const PROJECTS = [
  {
    name: "Personal Portfolio",
    detail: "Karim Haddad",
    route: "/work/personal-portfolio/demo",
    image: "/images/home/previews/personal-portfolio.webp",
    alt: "Karim Haddad personal portfolio homepage interface",
    address: "portfolio / karim-haddad",
  },
  {
    name: "Business Portfolio",
    detail: "Dar & Form",
    route: "/work/business-portfolio/demo",
    image: "/images/home/previews/business-portfolio.webp",
    alt: "Dar and Form business portfolio homepage interface",
    address: "portfolio / dar-and-form",
  },
  {
    name: "Business Dashboard",
    detail: "Operations workspace",
    route: "/work/business-operations-dashboard/demo",
    image: "/images/home/previews/business-dashboard.webp",
    alt: "Business operations dashboard overview interface",
    address: "systems / business-dashboard",
  },
  {
    name: "Restaurant Ordering System",
    detail: "THE TABLE",
    route: "/work/restaurant-ordering-system/demo",
    image: "/images/home/previews/restaurant-ordering-system.webp",
    alt: "THE TABLE restaurant ordering menu interface",
    address: "ordering / the-table",
  },
] as const;

export function HomepageWorkCarousel() {
  const [activeIndex, setActiveIndex] = useState(2);
  const activeProject = PROJECTS[activeIndex];
  const showPrevious = () => setActiveIndex((current) => (current - 1 + PROJECTS.length) % PROJECTS.length);
  const showNext = () => setActiveIndex((current) => (current + 1) % PROJECTS.length);

  return (
    <div className={styles.carousel} aria-roledescription="carousel" aria-label="Interactive project previews">
      <div className={styles.browserFrame}>
        <div className={styles.browserBar} aria-hidden="true">
          <span><i /><i /><i /></span>
          <small>{activeProject.address}</small>
        </div>
        <div className={styles.carouselViewport} aria-live="polite">
          <div className={styles.carouselTrack} style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {PROJECTS.map((project, index) => (
              <article className={styles.carouselSlide} aria-hidden={index !== activeIndex} key={project.name}>
                <Image src={project.image} alt={index === activeIndex ? project.alt : ""} fill unoptimized loading="eager" sizes="(max-width: 760px) 92vw, 48vw" />
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.carouselControls}>
        <div>
          <button type="button" onClick={showPrevious} aria-label="Previous project"><ArrowLeft aria-hidden="true" /></button>
          <button type="button" onClick={showNext} aria-label="Next project"><ArrowRight aria-hidden="true" /></button>
        </div>
        <div className={styles.carouselDots} aria-label="Choose project">
          {PROJECTS.map((project, index) => (
            <button
              type="button"
              key={project.name}
              className={index === activeIndex ? styles.activeDot : undefined}
              aria-label={`Show ${project.name}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
      </div>

      <div className={styles.carouselProject}>
        <span><strong>{activeProject.name}</strong><small>{activeProject.detail}</small></span>
        <a href={getSitePath(activeProject.route)}>Open this demo <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </div>
  );
}
