"use client";

import { ArrowUpRight, Building2, ChevronDown, UserRound } from "lucide-react";
import Link from "next/link";
import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { getSitePath } from "@/config/site";
import styles from "@/app/work/work.module.css";

const portfolioRoutes = [
  {
    label: "Personal Portfolio",
    href: "/work/personal-portfolio/demo",
    icon: UserRound,
  },
  {
    label: "Business Portfolio",
    href: "/work/business-portfolio/demo",
    icon: Building2,
  },
] as const;

export function PortfolioDemoMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  function closeMenu({ restoreFocus = false } = {}) {
    setIsOpen(false);
    if (restoreFocus) buttonRef.current?.focus();
  }

  function openMenu(focusIndex?: number) {
    setIsOpen(true);
    if (focusIndex !== undefined) {
      window.requestAnimationFrame(() => itemRefs.current[focusIndex]?.focus());
    }
  }

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        isOpen &&
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    }

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (isOpen && event.key === "Escape") {
        event.preventDefault();
        closeMenu({ restoreFocus: true });
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function handleButtonKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu(0);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu(portfolioRoutes.length - 1);
    }
  }

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const currentIndex = itemRefs.current.findIndex(
      (item) => item === document.activeElement,
    );

    if (event.key === "ArrowDown") {
      event.preventDefault();
      itemRefs.current[(currentIndex + 1) % portfolioRoutes.length]?.focus();
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      itemRefs.current[
        (currentIndex - 1 + portfolioRoutes.length) % portfolioRoutes.length
      ]?.focus();
    }

    if (event.key === "Home") {
      event.preventDefault();
      itemRefs.current[0]?.focus();
    }

    if (event.key === "End") {
      event.preventDefault();
      itemRefs.current[portfolioRoutes.length - 1]?.focus();
    }
  }

  return (
    <div className={styles.portfolioMenu} ref={containerRef}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.exploreButton}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls="portfolio-demo-options"
        onClick={() => setIsOpen((current) => !current)}
        onKeyDown={handleButtonKeyDown}
      >
        Explore demo
        <ChevronDown aria-hidden="true" size={15} strokeWidth={1.8} />
      </button>

      {isOpen && (
        <div
          id="portfolio-demo-options"
          className={styles.portfolioOptions}
          role="menu"
          aria-label="Portfolio demo options"
          onKeyDown={handleMenuKeyDown}
        >
          {portfolioRoutes.map((route, index) => {
            const Icon = route.icon;

            return (
              <Link
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                role="menuitem"
                href={getSitePath(route.href)}
                onClick={() => closeMenu()}
                key={route.label}
              >
                <Icon aria-hidden="true" size={17} strokeWidth={1.6} />
                <span>{route.label}</span>
                <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.7} />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
