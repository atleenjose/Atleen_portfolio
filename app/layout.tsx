import type { Metadata } from "next";
import "./globals.css";
import "./portfolio.css";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "Atleen Jose | Data, AI & Software Engineering",
  description:
    "Portfolio of Atleen Jose, software engineer and MS Business Analytics student at Temple University. Conversational AI, LLM applications, data pipelines and business analytics.",
  keywords: [
    "Business Intelligence",
    "Data Analytics",
    "Tableau",
    "SQL",
    "Python",
    "Machine Learning",
    "NLP",
    "BigQuery",
    "Temple University",
  ],
  authors: [{ name: "Atleen Jose" }],
  openGraph: {
    title: "Atleen Jose | Data, AI & Software Engineering",
    description:
      "Data pipelines, analytics dashboards, AI/NLP systems, and business intelligence. Graduate student at Temple University Fox School of Business.",
    url: "https://atleenportfolio1.vercel.app",
    siteName: "Atleen Jose Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Atleen Jose | Data, AI & Software Engineering",
    description:
      "Data pipelines, analytics dashboards, AI/NLP systems, and business intelligence.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="bg-black text-gray-200 antialiased"
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
