/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "standalone",
  env: {
    API_URL: process.env.API_URL || "http://localhost:5000",
    SIGNALR_URL: process.env.SIGNALR_URL || "http://localhost:5000/hubs/kanban",
  },
};

module.exports = nextConfig;
