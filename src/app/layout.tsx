import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Kola Rabbit Farm | Quality Rabbit Farming", template: "%s | Kola Rabbit Farm" },
  description: "Discover Kola Rabbit Farm, explore our rabbit farming offerings and connect with us for inquiries and farming opportunities.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", title: "Kola Rabbit Farm | Quality Rabbit Farming", description: "Explore rabbit farming offerings and make an inquiry with Kola Rabbit Farm.", siteName: "Kola Rabbit Farm" },
  twitter: { card: "summary_large_image", title: "Kola Rabbit Farm | Quality Rabbit Farming", description: "Explore rabbit farming offerings and make an inquiry with Kola Rabbit Farm." },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
