import "./globals.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Portfolio Generator",
  description: "Genereer automatisch portfolio cases en projectteksten met AI",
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
