import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { GlobalBackground } from "@/components/GlobalBackground";

export const metadata: Metadata = {
  title: "Farman Khan | Full-Stack Developer",
  description: "Portfolio of Farman Khan, a full-stack developer building websites and web applications for businesses.",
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
          </GlobalBackground>
        </ThemeProvider>
      </body>
    </html>
  );
}

