import type { Metadata } from "next";
import { OperationsShowcase } from "@/components/operations-showcase";

export const metadata: Metadata = {
  title: "Business Dashboard Demo",
  description:
    "Explore ILBATECH's fictional business dashboard with connected projects, tasks, analytics, automations, and deterministic insights.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Business Dashboard Demo | ILBATECH",
    description:
      "A responsive operations dashboard demonstration created as an ILBATECH concept project.",
    url: "/work/business-operations-dashboard/demo/",
  },
};

export default function OperationsDemoPage() {
  return <OperationsShowcase />;
}
