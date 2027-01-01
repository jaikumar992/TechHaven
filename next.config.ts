export default {
  devIndicators: false,
  experimental: { cpus: 2, agentUpgrade: false },
  agentRules: false,
  serverExternalPackages: ["@prisma/client", "@prisma/adapter-pg", "pg"],
  images: { formats: ["image/avif", "image/webp"] },
};
