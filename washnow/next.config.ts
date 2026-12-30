import type { NextConfig } from "next";

// Static export: `npm run build` writes a plain website into /out that any host can serve.
const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default config;
