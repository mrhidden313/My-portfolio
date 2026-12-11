import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Farman Khan | Full-Stack Developer" },
  alternates: { canonical: SITE_URL },
  robots: { index: false, follow: true },
};

export default function LegacyHomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

