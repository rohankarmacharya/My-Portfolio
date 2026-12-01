import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,

  async redirects() {
    return [
      // The résumé used to be served from /CV(2).pdf. Parentheses are regex syntax in
      // `source`, so they are escaped to match the literal path. The second rule covers
      // links where the parentheses arrive percent-encoded (some email clients and link
      // sharers encode them), which Next matches against the raw path.
      {
        source: "/CV\\(2\\).pdf",
        destination: "/resume/Rohan_Karmacharya_Resume.pdf",
        permanent: true,
      },
      {
        source: "/CV%282%29.pdf",
        destination: "/resume/Rohan_Karmacharya_Resume.pdf",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
