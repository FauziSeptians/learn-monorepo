import { ReactNode } from "react";

interface CardProps {
  title: string;
  children: ReactNode;
  href: string;
}

export const Card = ({ title, children, href }: CardProps) => {
  return (
    <a href={href} className="glass-card" style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {title} <span style={{ transition: 'transform 0.2s' }}>→</span>
      </h2>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {children}
      </p>
    </a>
  );
};
