import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RAKSHAK AI — Digital Public Safety Intelligence Platform",
  description:
    "AI-powered platform for cyber fraud detection, counterfeit currency analysis, voice intelligence, and organized crime prevention. Built for Indian law enforcement and citizens.",
  keywords: [
    "cyber fraud detection", "digital arrest scam", "counterfeit currency",
    "AI safety", "India cybercrime", "SIH", "smart india hackathon",
    "RAKSHAK AI", "phishing detection", "fraud intelligence"
  ],
  authors: [{ name: "RAKSHAK AI Team" }],
  openGraph: {
    title: "RAKSHAK AI",
    description: "AI-Powered Digital Public Safety Intelligence Platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
