import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // تثبيت جذر المشروع لتفادي التباس Next بوجود lockfile في مجلد أعلى
  turbopack: {
    root: __dirname,
  },
  images: {
    // السماح بالصور من أي نطاق https (يشمل Unsplash و imgix وغيرها)
    // لتقييدها لاحقاً، استبدل ** باسم النطاق المطلوب مثل "images.unsplash.com"
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
};

export default nextConfig;
