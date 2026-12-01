import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    return Object.keys(ROUTES).map((path) => ({
        url: `${SITE_URL}${path === "/" ? "" : path}`,
        changeFrequency: "monthly",
        priority: path === "/" ? 1 : 0.7,
    }));
}