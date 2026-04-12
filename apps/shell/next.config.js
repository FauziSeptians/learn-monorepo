/** @type {import('next').NextConfig} */

const MARKETING_ORIGIN = process.env.MARKETING_ORIGIN || 'http://localhost:3000';
const DASHBOARD_ORIGIN = process.env.DASHBOARD_ORIGIN || 'http://localhost:3001';

const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/marketing',
        destination: `${MARKETING_ORIGIN}/marketing`,
      },
      {
        source: '/marketing/:path*',
        destination: `${MARKETING_ORIGIN}/marketing/:path*`,
      },
      {
        source: '/dashboard',
        destination: `${DASHBOARD_ORIGIN}/dashboard`,
      },
      {
        source: '/dashboard/:path*',
        destination: `${DASHBOARD_ORIGIN}/dashboard/:path*`,
      },
    ]
  },
};

export default nextConfig;
