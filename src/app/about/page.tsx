import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BrandNameAnimation } from "@/components/brand-name-animation";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Edmond Ilbawi, founder of ILBATECH, and the thinking behind ILBATECH's approach to digital systems.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About ILBATECH",
    description:
      "Meet Edmond Ilbawi and learn how ILBATECH approaches meaningful digital progress.",
    url: "/about/",
  },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="about-edmond section">
          <div className="container">
            <h1>About Edmond</h1>
            <div className="about-edmond-grid">
              <div className="about-portrait">
                <Image
                  className="about-portrait-image"
                  src="/images/about/edmond-ilbawi.webp"
                  alt="Portrait of Edmond Ilbawi, founder of ILBATECH"
                  fill
                  priority
                  sizes="(min-width: 720px) 34vw, calc(100vw - 40px)"
                  unoptimized
                />
              </div>

              <div className="about-edmond-copy">
                <div className="about-edmond-identity">
                  <strong>Edmond Ilbawi</strong>
                  <span>Founder of ILBATECH</span>
                </div>
                <p>
                  My purpose is to leave a positive impact on the market I operate
                  in and make a meaningful difference in my field of expertise. My
                  goal was to build ILBATECH as a way to document my journey.
                  Through ILBATECH, I aim to connect with businesses looking to
                  solve their challenges through digital solutions. What makes
                  this journey meaningful to me is the opportunity to create
                  something that serves a purpose beyond my own.
                </p>
                <div className="founder-links">
                  <a
                    href="https://edmondilbawi.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Founder Portfolio (opens in a new tab)"
                  >
                    View Founder Portfolio
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.8} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/edmond-ilbawi-ba2788300"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn (opens in a new tab)"
                  >
                    LinkedIn
                    <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.8} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-company section">
          <div className="container about-company-grid">
            <h2>About ILBATECH</h2>
            <p>
              ILBATECH aims to play a meaningful role in helping businesses
              transition towards digital systems that align with their goals and
              allow them to operate competitively in an evolving market. An
              analytical approach to each business forms the foundation of our
              work, ensuring that every solution is developed with an
              understanding of its needs, operations and ambitions.
            </p>
          </div>
        </section>

        <section className="about-quotation">
          <div className="container">
            <blockquote>
              “Progress begins with understanding what needs to change.”
            </blockquote>
          </div>
        </section>

        <section className="about-origin section">
          <div className="container">
            <BrandNameAnimation />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
