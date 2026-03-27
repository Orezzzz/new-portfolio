/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ensures `next build` produces an exportable app for a fully static portfolio.
  output: "export",
  // Avoids mismatches when serving from static hosts.
  trailingSlash: true,
};

export default nextConfig;
