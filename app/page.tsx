import type { Metadata } from "next";
import HomeExperience from "@/app/final/page";
import { pageMetadata } from "@/lib/seo";
import { PERSON_NAME } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  `${PERSON_NAME} | Full-Stack Developer & Web App Engineer`,
  `${PERSON_NAME} builds business websites, full-stack web applications, APIs, and workflow automation. Explore selected work and get in touch.`,
  "/",
);

export default function HomePage() {
  return <HomeExperience />;
}
