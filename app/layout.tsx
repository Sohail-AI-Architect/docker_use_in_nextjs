import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Next.js on Docker",
  description: "A standalone Next.js container example",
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
