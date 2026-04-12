import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";

export default function Page() {
  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Hero Section */}
      <section style={{ 
        padding: '8rem 2rem', 
        textAlign: 'center',
        background: 'radial-gradient(circle at top, rgba(99, 102, 241, 0.15) 0%, transparent 70%)'
      }}>
        <div style={{ 
          display: 'inline-block', 
          padding: '0.5rem 1rem', 
          background: 'rgba(99, 102, 241, 0.1)', 
          borderRadius: '100px',
          color: 'var(--primary)',
          fontWeight: 600,
          fontSize: '0.875rem',
          marginBottom: '2rem',
          border: '1px solid rgba(99, 102, 241, 0.2)'
        }}>
          MARKETING ZONE PORT 3000
        </div>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>
          Grow your business with Aura.
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
          We provide the tools, the insights, and the platform to scale your 
          brand to millions of users worldwide.
        </p>
        <Button appName="marketing">Get Started for Free</Button>
      </section>

      {/* Features */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 2rem', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <Card title="Brand Identity" href="#">
            Craft a unique brand voice and visual identity that resonates 
            with your target audience.
          </Card>
          <Card title="Traffic Scaling" href="#">
            Leverage our advanced SEO and social algorithms to drive 
            exponential growth to your products.
          </Card>
        </div>
      </section>

      <footer style={{ marginTop: 'auto', padding: '4rem 2rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center', color: 'var(--text-secondary)' }}>
        © 2026 Aura Marketing. All rights reserved.
      </footer>
    </main>
  );
}
