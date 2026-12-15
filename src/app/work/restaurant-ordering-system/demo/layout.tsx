import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
  variable: "--font-the-table",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RestaurantOrderingDemoLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className={dmSans.variable}>{children}</div>;
}
