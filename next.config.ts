import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // A stray lockfile above this folder confuses root detection.
  turbopack: { root: import.meta.dirname },
}

export default nextConfig
