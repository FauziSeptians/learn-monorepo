import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";

export default function Page() {
  return (
    <main style={{ padding: '4rem 0' }}>
      <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ 
          fontSize: '4rem', 
          fontWeight: 800, 
          letterSpacing: '-0.04em', 
          marginBottom: '1.5rem',
          background: 'linear-gradient(to right, #fff, #94a3b8)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          One Platform.<br />Unlimited Possibilities.
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
          Experience the future of microfrontends with our high-performance, 
          distributed ecosystem built on Turborepo and Next.js.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Button appName="shell">Explore Ecosystem</Button>
          <button style={{ 
            background: 'transparent', 
            color: 'white', 
            border: '1px solid var(--glass-border)',
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            fontWeight: 600,
            cursor: 'pointer'
          }}>
            Read Docs
          </button>
        </div>
      </section>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem' 
      }}>
        <Card title="Marketing Zone" href="/marketing">
          Discover our client-facing services with lightning fast load times 
          and immersive branding experiences.
        </Card>
        <Card title="User Dashboard" href="/dashboard">
          Manage your account, track metrics, and control your workflow 
          in our high-security dashboard MFE.
        </Card>
        <Card title="System Health" href="#">
          Real-time monitoring of our distributed architecture and 
          microservice performance.
        </Card>
      </div>
    </main>
  );
}
