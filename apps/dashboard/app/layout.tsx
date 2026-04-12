import type { Metadata } from "next";
import { Navbar } from "@repo/ui/navbar";
import "@repo/ui/globals.css";

export const metadata: Metadata = {
  title: "Dashboard | Aura",
  description: "User control center",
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
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          {/* Sidebar */}
          <aside style={{ 
            width: '240px', 
            background: 'rgba(15, 23, 42, 0.4)', 
            borderRight: '1px solid var(--glass-border)',
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem'
          }}>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ color: 'var(--primary)', fontWeight: 600 }}>Overview</div>
              <div style={{ color: 'var(--text-secondary)' }}>Analytics</div>
              <div style={{ color: 'var(--text-secondary)' }}>Settings</div>
            </nav>
          </aside>
          
          {/* Main Content */}
          <main style={{ flex: 1, padding: '3rem' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
