import type { NextConfig } from "next";

// Leave empty when the site is served from the domain root (for example
// khanarifak07.github.io). For a project page, build with BASE_PATH=/repo-name.
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  output: "export", // writes a fully static site to ./out
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default config;
