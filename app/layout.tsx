import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Subhash - Software Engineer Portfolio",
  description: "The portfolio of Subhash, a passionate software engineer with 1.8 years of experience in building robust web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
