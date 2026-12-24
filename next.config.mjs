/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  reactStrictMode: true,
  images: {
    remotePatterns: ['res.cloudinary.com', 'portfoliodata.djdiptayan.in', 'hacktime.githubsrmist.in', 'upload.wikimedia.org', 'kalvium.com']
      .map((hostname) => ({ protocol: "https", hostname }))
  },
  async redirects() {
    return [
      // Certifications page is hidden for now; delete this entry to bring it back.
      { source: '/certifications', destination: '/', permanent: false },
      {
        source: '/getrecap',
        destination: "https://apps.apple.com/in/app/recap-every-memory-matters/id6743312643",
        permanent: true,
      }
    ];
  }
};

export default nextConfig;
