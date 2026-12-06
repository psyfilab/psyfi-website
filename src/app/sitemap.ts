import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/routes";
import { POSTS } from "@/lib/posts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = Object.keys(ROUTES).map((path) => ({
        url: `${SITE_URL}${path === "/" ? "" : path}`,
        changeFrequency: "monthly" as const,
        priority: path === "/" ? 1 : 0.7,
    }));
    const blog = [
        ...POSTS.map((p) => ({
            url: `${SITE_URL}/blog/${p.slug}`,
            changeFrequency: "yearly" as const,
            priority: 0.6,
        })),
    ];
    return [...pages, ...blog];
}