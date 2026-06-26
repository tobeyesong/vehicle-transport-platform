import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atlas Auto Logistics",
  description:
    "Customer portal and backend scaffold for premium vehicle transportation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="h-full" lang="en">
      <body className="h-full font-sans antialiased">{children}</body>
    </html>
  );
}
