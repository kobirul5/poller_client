import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marwa — Eco-Friendly Energy Solutions",
  description: "Eco-Friendly Energy Solutions For A Sustainable Future",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white text-neutral-900 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
