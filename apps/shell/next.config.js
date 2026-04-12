/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/marketing',
        destination: 'http://localhost:3000/marketing',
      },
      {
        source: '/marketing/:path*',
        destination: 'http://localhost:3000/marketing/:path*',
      },
      {
        source: '/dashboard',
        destination: 'http://localhost:3001/dashboard',
      },
      {
        source: '/dashboard/:path*',
        destination: 'http://localhost:3001/dashboard/:path*',
      },
    ]
  },
};

export default nextConfig;
