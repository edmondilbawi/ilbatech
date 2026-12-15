import type { Metadata } from "next";
import { RestaurantOrderingShowcase } from "@/components/restaurant-ordering-showcase";

export const metadata: Metadata = {
  title: "THE TABLE Restaurant Ordering Demo",
  description: "Browse THE TABLE's illustrative menu, customize a bag and complete a fully simulated restaurant order.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
  openGraph: { title: "THE TABLE Restaurant Ordering Demo | ILBATECH", description: "A responsive fictional restaurant ordering experience with customization, simulated checkout and local order tracking.", url: "/work/restaurant-ordering-system/demo/" },
};

export default function RestaurantOrderingDemoPage() { return <RestaurantOrderingShowcase />; }
