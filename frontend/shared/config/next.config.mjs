import { API_URL } from "./api-url.mjs";

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
];

export const nextConfig = {
  output: "standalone",
  poweredByHeader: false,
  reactCompiler: true,
  images: { localPatterns: [{ pathname: "/api/media/**", search: "" }, { pathname: "/images/**", search: "" }] },
  headers: async () => [{ source: "/(.*)", headers: SECURITY_HEADERS }],
  rewrites: async () => [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }],
};
