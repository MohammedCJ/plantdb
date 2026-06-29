/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export — deploy the /out folder anywhere (Vercel, Cloudflare, Netlify).
  // Every page pre-rendered at build = fast, cheap, perfectly indexable.
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
