/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    // Screenshots are re-captured often; don't serve a cached older copy for hours.
    minimumCacheTTL: 60,
  },
};

export default nextConfig;
