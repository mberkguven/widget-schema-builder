import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Schema Type Creator",
  description:
    "Generate widget schema.json and type.ts files from a three-column visual builder.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
