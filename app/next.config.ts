import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    async rewrites() {
        return [
            {
                source: "/api/todos/:path*",
                destination: "http://127.0.0.1:8000/api/todos/:path*",
            },
        ];
    },
};

export default nextConfig;
