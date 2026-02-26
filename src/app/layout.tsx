import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aayush Gandhi | MS CS · Frontend & Full-Stack Engineer",
  description:
    "MS in Computer Science at Stevens. Built full-stack HRMS from wireframes, co-founded QuadraBytes. React, TypeScript, Node. Seeking SDE roles nationwide.",
  keywords: [
    "Aayush Gandhi",
    "software engineer",
    "frontend",
    "React",
    "TypeScript",
    "full-stack",
    "Stevens",
  ],
  openGraph: {
    title: "Aayush Gandhi | Software Engineer",
    description:
      "MS CS @ Stevens. Full-stack & frontend. Built HRMS, co-founded QuadraBytes. Open to roles nationwide.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`min-h-screen antialiased bg-background text-foreground ${inter.className}`}>
        <a
          href="#hero"
          className="absolute -left-[9999px] z-[100] rounded bg-accent px-4 py-2 text-background outline-none focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
