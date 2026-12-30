/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/blog/building-my-first-website-cafe-amora",
        destination: "/blog/cafe-amora-project-reflection",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
