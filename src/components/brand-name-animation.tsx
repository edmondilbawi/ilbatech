"use client";

import { useEffect, useRef, useState } from "react";

type MotionState = "paused" | "running" | "static";

export function BrandNameAnimation() {
  const rootRef = useRef<HTMLDivElement>(null);
  const wiRef = useRef<HTMLSpanElement>(null);
  const wiContentRef = useRef<HTMLSpanElement>(null);
  const gapRef = useRef<HTMLSpanElement>(null);
  const gapContentRef = useRef<HTMLSpanElement>(null);
  const tailRef = useRef<HTMLSpanElement>(null);
  const tailContentRef = useRef<HTMLSpanElement>(null);
  const [motionState, setMotionState] = useState<MotionState>("paused");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rootElement = root;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let observer: IntersectionObserver | null = null;
    let disposed = false;

    function measureGroups() {
      const groups = [
        [wiRef.current, wiContentRef.current],
        [gapRef.current, gapContentRef.current],
        [tailRef.current, tailContentRef.current],
      ] as const;

      groups.forEach(([group, content]) => {
        if (!group || !content) return;
        group.style.setProperty(
          "--brand-origin-width",
          `${content.getBoundingClientRect().width}px`,
        );
      });
    }

    function configureMotion() {
      observer?.disconnect();
      observer = null;

      if (
        motionPreference.matches ||
        !("IntersectionObserver" in window)
      ) {
        setMotionState("static");
        return;
      }

      setMotionState("paused");
      observer = new IntersectionObserver(
        ([entry]) => {
          setMotionState(entry?.isIntersecting ? "running" : "paused");
        },
        { threshold: 0.35 },
      );

      observer.observe(rootElement);
    }

    measureGroups();
    document.fonts.ready.then(() => {
      if (!disposed) measureGroups();
    });
    configureMotion();

    window.addEventListener("resize", measureGroups);
    motionPreference.addEventListener("change", configureMotion);

    return () => {
      disposed = true;
      observer?.disconnect();
      window.removeEventListener("resize", measureGroups);
      motionPreference.removeEventListener("change", configureMotion);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="brand-origin"
      data-motion={motionState}
      role="img"
      aria-label="ILBATECH"
    >
      <span className="brand-origin-word" aria-hidden="true">
        <span>ILBA</span>
        <span ref={wiRef} className="brand-origin-removal">
          <span ref={wiContentRef}>WI</span>
        </span>
        <span ref={gapRef} className="brand-origin-gap">
          <span ref={gapContentRef}>{"\u00a0"}</span>
        </span>
        <span className="brand-origin-tech">TECH</span>
        <span ref={tailRef} className="brand-origin-removal">
          <span ref={tailContentRef}>NOLOGIES</span>
        </span>
      </span>
    </div>
  );
}
