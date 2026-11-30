import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Poller — Eco-Friendly Energy Solutions",
  description: "Eco-Friendly Energy Solutions For A Sustainable Future",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.png",
  },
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
