import type { NextConfig } from "next";

const config: NextConfig = {
  images: { unoptimized: true },
  // Playwright se koristi samo na serveru (PDF izvoz) i ne pakuje se u bundle.
  serverExternalPackages: ["playwright-core"],
};

export default config;
