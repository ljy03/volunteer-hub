/** @type {import('next').NextConfig} */
const nextConfig = {
    serverExternalPackages: ['@prisma/client'],
    outputFileTracingRoot: __dirname,
}

module.exports = nextConfig
