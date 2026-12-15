import { Inter } from "next/font/google";

const inter = Inter({
  variable: "--font-dashboard-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function BusinessDashboardDemoLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={inter.variable}>{children}</div>;
}
