import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "About Farman Khan | Full-Stack Developer",
  "Learn about Farman Khan, a full-stack developer building business websites, web applications, APIs, and workflow automation.",
  "/about",
);

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}

