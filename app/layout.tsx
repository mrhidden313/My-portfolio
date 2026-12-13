import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { GlobalBackground } from "@/components/GlobalBackground";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";
import { CONTACT_EMAIL, PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PERSON_NAME} | Full-Stack Developer`,
    template: "%s | FKTECH",
  },
  description:
    `${PERSON_NAME} builds business websites, full-stack web applications, APIs, and workflow automation. Explore selected work and get in touch.`,
  applicationName: SITE_NAME,
  authors: [{ name: PERSON_NAME, url: `${SITE_URL}/about` }],
  creator: PERSON_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${PERSON_NAME} | Full-Stack Developer`,
    description:
      `Business websites, web applications, APIs, and workflow automation built by ${PERSON_NAME}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PERSON_NAME} | Full-Stack Developer`,
    description:
      `Business websites, web applications, APIs, and workflow automation built by ${PERSON_NAME}.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        `Portfolio of ${PERSON_NAME}, a full-stack developer building websites, web applications, APIs, and automation systems.`,
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PERSON_NAME,
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/farman.webp`,
      jobTitle: "Full-Stack Developer",
      email: CONTACT_EMAIL,
      sameAs: ["https://github.com/mrhidden313"],
      knowsAbout: [
        "Full-stack web development",
        "React and Next.js",
        "Node.js APIs",
        "Workflow automation",
        "Database design",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-background text-foreground transition-colors duration-500" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <GlobalBackground>
            <CustomCursor />
            <Navbar />
            {children}
            <HalftoneWordmarkFooter
              wordmark="FKTECH"
              label={`${PERSON_NAME} · FKTECH`}
              meta="Full-stack development · APIs · Automation"
              columns={[
                {
                  title: "Explore",
                  links: [
                    { label: "Home", href: "/" },
                    { label: "About", href: "/about" },
                    { label: "Selected work", href: "/projects" },
                  ],
                },
                {
                  title: "Connect",
                  links: [
                    { label: "Contact", href: "/contact" },
                    { label: `Email ${PERSON_NAME}`, href: `mailto:${CONTACT_EMAIL}` },
                    { label: "GitHub", href: "https://github.com/mrhidden313" },
                  ],
                },
                {
                  title: "Information",
                  links: [
                    { label: "Privacy policy", href: "/privacy-policy" },
                    { label: "Terms & conditions", href: "/terms-and-conditions" },
                  ],
                },
              ]}
            />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
          </GlobalBackground>
        </ThemeProvider>
      </body>
    </html>
  );
}

