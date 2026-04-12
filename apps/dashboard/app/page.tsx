import { Button } from "@repo/ui/button";
import { Card } from "@repo/ui/card";

export default function Page() {
  return (
    <div>
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>Welcome back, Fauzi</h1>
          <p style={{ color: 'var(--text-secondary)' }}>DASHBOARD ZONE PORT 3001 • Here is what's happening today.</p>
        </div>
        <Button appName="dashboard">Create New Report</Button>
      </header>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '2rem',
        marginBottom: '3rem'
      }}>
        <div className="glass-card">
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total Revenue</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>$128,430</div>
          <div style={{ color: '#10b981', fontSize: '0.875rem', marginTop: '0.5rem' }}>+12.5% vs last month</div>
        </div>
        <div className="glass-card">
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Active Users</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>24,892</div>
          <div style={{ color: '#10b981', fontSize: '0.875rem', marginTop: '0.5rem' }}>+5.2% vs last month</div>
        </div>
        <div className="glass-card">
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Conversion Rate</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>3.24%</div>
          <div style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '0.5rem' }}>-0.4% vs last month</div>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Management Tools</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        <Card title="Database Explorer" href="#">
          Browse and manage your raw data across all connected nodes 
          in real-time.
        </Card>
        <Card title="User Permissions" href="#">
          Control granular access levels for your team members and 
          external collaborators.
        </Card>
      </div>
    </div>
  );
}
