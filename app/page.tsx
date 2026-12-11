import type { Metadata } from "next";
import HomeExperience from "@/app/final/page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Farman Khan | Full-Stack Developer & Web App Engineer",
  "Farman Khan builds business websites, full-stack web applications, APIs, and workflow automation. Explore selected work and get in touch.",
  "/",
);

export default function HomePage() {
  return <HomeExperience />;
}
