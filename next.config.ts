import type { NextConfig } from "next";

import { DISCORD_URL } from "./src/lib/site";

const nextConfig: NextConfig = {
    reactCompiler: true,
    reactStrictMode: true,
    // Shown in the footer (src/lib/build-info.ts). VERCEL_GIT_COMMIT_SHA is
    // set on Vercel builds only.
    env: {
        NEXT_PUBLIC_COMMIT_SHA: process.env.VERCEL_GIT_COMMIT_SHA ?? ""
    },
    // techletariats.com used to forward straight to the Discord invite, so
    // keep an easy address for it.
    async redirects() {
        return [
            { source: "/discord", destination: DISCORD_URL, permanent: false }
        ];
    }
};

export default nextConfig;
