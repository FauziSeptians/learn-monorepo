"use client";

import React from "react";

export const Navbar = () => {
  return (
    <header className="nav-glass">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '8px' }}></div>
        <a href="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
          AURA
        </a>
      </div>
      <nav style={{ display: 'flex', gap: '2rem' }}>
        <a href="/" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 600 }}>Home</a>
        <a href="/marketing" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Marketing</a>
        <a href="/dashboard" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Dashboard</a>
      </nav>
      <div>
        <button className="btn-premium" style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}>Get Started</button>
      </div>
    </header>
  );
};
