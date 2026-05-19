import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Royal Gold Wedding Invitation",
  description: "Royal black and gold wedding invitation hero.",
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
