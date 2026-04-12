import type { Metadata } from "next";
import { Navbar } from "@repo/ui/navbar";
import "@repo/ui/globals.css";

export const metadata: Metadata = {
  title: "Marketing | Aura",
  description: "Immersive marketing experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body style={{ fontFamily: '"Outfit", sans-serif' }}>
        <Navbar />
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
          {children}
        </div>
      </body>
    </html>
  );
}
