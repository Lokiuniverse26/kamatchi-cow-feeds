import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kamatchi Cow Feeds",
  description: "Kamatchi Cow Feeds - Quality Cattle Feed Store in Dharmapuri",
  keywords: [
    "Cow Feed",
    "Cattle Feed",
    "Kamatchi Cow Feeds",
    "Dharmapuri",
    "Tamil Nadu",
  ],
  authors: [{ name: "Kamatchi Cow Feeds" }],
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ta">
      <body>{children}</body>
    </html>
  );
}