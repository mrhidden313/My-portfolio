import { ImageResponse } from "next/og";
import { SiteSocialImage } from "@/components/ui/SiteSocialImage";
import { PERSON_NAME } from "@/lib/site";

export const alt = `${PERSON_NAME} — Full-Stack Developer at FKTECH`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(<SiteSocialImage />, size);
}

