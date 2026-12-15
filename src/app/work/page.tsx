import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Bell,
  Menu,
  ShoppingBag,
  UserRound,
} from "lucide-react";
import { PortfolioDemoMenu } from "@/components/portfolio-demo-menu";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { getSitePath } from "@/config/site";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore examples of portfolios, business dashboards and restaurant ordering systems built by ILBATECH.",
  alternates: { canonical: "/work/" },
  openGraph: {
    title: "Work | ILBATECH",
    description: "Explore examples of the practical digital experiences ILBATECH builds.",
    url: "/work/",
  },
};

function PortfolioCover() {
  return (
    <div
      className={`${styles.projectCover} ${styles.portfolioCover}`}
      role="img"
      aria-label="Generic STUDIO portfolio website with a minimal introduction and a photograph of a sculptural stairwell"
    >
      <div className={styles.portfolioFrame} aria-hidden="true">
        <div className={styles.portfolioNav}>
          <strong>STUDIO</strong>
          <span>Home</span>
          <span>About</span>
          <span>Work</span>
          <span>Contact</span>
        </div>
        <div className={styles.portfolioBody}>
          <div className={styles.portfolioCopy}>
            <span>Independent Studio</span>
            <strong>Ideas into impact.</strong>
            <p>Thoughtful work shaped with purpose, clarity and a distinct point of view.</p>
            <i>View work</i>
          </div>
          <div className={styles.portfolioPhoto}>
            <Image
              src="/images/work/portfolio-stairwell.jpg"
              alt=""
              fill
              unoptimized
              sizes="(min-width: 800px) 31vw, 48vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const dashboardStats = [
  ["Revenue", "$24,850"],
  ["Orders", "184"],
  ["Clients", "126"],
  ["Tasks", "32"],
] as const;

function DashboardCover() {
  return (
    <div
      className={`${styles.projectCover} ${styles.dashboardCover}`}
      role="img"
      aria-label="Green and gold Business Operations dashboard showing revenue, orders, clients, tasks and a revenue bar chart"
    >
      <div className={styles.dashboardFrame} aria-hidden="true">
        <div className={styles.dashboardTopbar}>
          <strong>Business Operations</strong>
          <span><Bell size={13} /><UserRound size={13} /></span>
        </div>
        <div className={styles.dashboardBody}>
          <aside>
            <strong>BO</strong>
            {['Overview', 'Sales', 'Clients', 'Tasks', 'Reports'].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </aside>
          <div className={styles.dashboardMain}>
            <h3>Overview</h3>
            <div className={styles.dashboardStats}>
              {dashboardStats.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
            <div className={styles.dashboardChart}>
              <div><strong>Revenue overview</strong><span>Last 7 months</span></div>
              <div className={styles.chartBars}>
                {[42, 68, 51, 79, 61, 88, 73].map((height, index) => (
                  <i
                    className={index % 2 === 1 ? styles.chartBarGold : undefined}
                    key={height + index}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RestaurantCover() {
  return (
    <div
      className={`${styles.projectCover} ${styles.restaurantCover}`}
      role="img"
      aria-label="THE TABLE restaurant ordering interface with category filters, a grilled burger and Margherita pizza"
    >
      <div className={styles.restaurantFrame} aria-hidden="true">
        <div className={styles.restaurantTopbar}>
          <strong>THE TABLE</strong>
          <span><Menu size={13} /> Menu <ShoppingBag size={13} /></span>
        </div>
        <div className={styles.restaurantMain}>
          <h3>Discover our menu.</h3>
          <div className={styles.restaurantCategories}>
            <span>All</span><span>Mains</span><span>Sides</span><span>Drinks</span>
          </div>
          <div className={styles.foodGrid}>
            <div>
              <span className={styles.foodImage}>
                <Image
                  src="/images/ordering/double-burger.webp"
                  alt=""
                  fill
                  unoptimized
                  sizes="(min-width: 800px) 15vw, 42vw"
                />
              </span>
              <strong>Grilled Burger</strong>
              <small>$12.00</small>
            </div>
            <div>
              <span className={styles.foodImage}>
                <Image
                  src="/images/work/margherita-pizza.jpg"
                  alt=""
                  fill
                  unoptimized
                  sizes="(min-width: 800px) 15vw, 42vw"
                />
              </span>
              <strong>Margherita</strong>
              <small>$10.00</small>
            </div>
          </div>
          <span className={styles.viewOrder}>View order <ArrowUpRight size={11} /></span>
        </div>
      </div>
    </div>
  );
}

export default function WorkPage() {
  return (
    <>
      <SiteHeader activePage="work" />
      <main id="top" className={styles.page}>
        <section className={styles.hero} aria-labelledby="work-title">
          <div className={`container ${styles.heroInner}`}>
            <p className={styles.heroLabel}>
              <span aria-hidden="true" />
              Our Work
              <span aria-hidden="true" />
            </p>
            <h1 id="work-title" className={styles.heroTitle}>
              <span>Explore examples of</span>
              <span>what we build.</span>
            </h1>
            <p className={styles.heroCopy}>Let these examples inspire your own ideas.</p>
            <a className={styles.scrollLink} href="#projects" aria-label="View project examples">
              <ArrowDown aria-hidden="true" size={18} strokeWidth={1.7} />
            </a>
          </div>
        </section>

        <section id="projects" className={styles.projects} aria-label="Project examples">
          <div className={`container ${styles.projectList}`}>
            <article className={styles.projectRow}>
              <PortfolioCover />
              <div className={styles.projectCopy}>
                <h2>Personal / Business Portfolio</h2>
                <p>Present your identity, experience and work online.</p>
                <PortfolioDemoMenu />
              </div>
            </article>

            <article className={`${styles.projectRow} ${styles.projectRowReverse}`}>
              <DashboardCover />
              <div className={styles.projectCopy}>
                <h2>Business Dashboard</h2>
                <p>Manage your business data and operations in one place.</p>
                <Link
                  className={styles.exploreButton}
                  href={getSitePath("/work/business-operations-dashboard/demo")}
                >
                  Explore demo
                  <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
                </Link>
              </div>
            </article>

            <article className={styles.projectRow}>
              <RestaurantCover />
              <div className={styles.projectCopy}>
                <h2>Restaurant Ordering System</h2>
                <p>Make browsing menus and placing orders easier.</p>
                <Link
                  className={styles.exploreButton}
                  href={getSitePath("/work/restaurant-ordering-system/demo")}
                >
                  Explore demo
                  <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.8} />
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>
      <SiteFooter page="work" />
    </>
  );
}
