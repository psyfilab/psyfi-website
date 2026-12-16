import type { Metadata } from "next";

export const SITE_URL = "https://psyfilab.com";

/** Every public URL. `id` is the element on the page that the URL points to. */
export const ROUTES = {
    "/": {
        id: "top",
        title: "Behavioural intelligence layer",
        description:
            "PsyFi converts user behaviour into standardized decision signals so your fintech or healthtech can price risk, predict adherence, and improve acquisition quality with confidence.",
    },
    "/evidence": {
        id: "evidence",
        title: "Evidence",
        description: "The numbers behind PsyFi's behavioural intelligence work.",
    },
    "/method": {
        id: "method",
        title: "Method",
        description: "How PsyFi measures, models and moves human behaviour with precision.",
    },
    "/product": {
        id: "product",
        title: "Product",
        description:
            "The Behavioural Intelligence Dashboard: engagement scores, behavioural user profiles and adoption-likelihood heatmaps.",
    },
    "/markets": {
        id: "markets",
        title: "Markets",
        description: "Behavioural intelligence for fintech, BFSI and healthtech.",
    },
    "/process": {
        id: "process",
        title: "Process",
        description: "Connect your journey data. Measure where each group stalls. Test what moves them. Learn from every deployment.",
    },
    "/partners": {
        id: "partners",
        title: "Partners",
        description: "Companies around the world that trust PsyFi.",
    },
    "/team": {
        id: "team",
        title: "Team",
        description: "Meet the PsyFi advisors and the team behind the lab.",
    },
    "/blog": {
        id: "blog",
        title: "Blog",
        description:
            "Short deep dives into the psychology behind products people love. Swipe through, or read the full story.",
    },
    "/contact": {
        id: "contact",
        title: "Contact",
        description: "Talk to the PsyFi lab: hello@psyfilab.com",
    },
} as const;

export type RoutePath = keyof typeof ROUTES;

/** Sections that update the address bar while you scroll, in page order. */
export const SCROLL_SECTIONS: RoutePath[] = [
    "/",
    "/evidence",
    "/method",
    "/product",
    "/process",
    "/partners",
    "/contact",
];

/** "/team/" -> "/team", "" -> "/" */
export function normalizePath(path: string | null | undefined): string {
    if (!path) return "/";
    const clean = path.split(/[?#]/)[0].replace(/\/+$/, "");
    return clean === "" ? "/" : clean;
}

export function isRoute(path: string): path is RoutePath {
    return path in ROUTES;
}

/** Title / description / canonical for a route's page.tsx */
export function pageMetadata(path: RoutePath): Metadata {
    const { title, description } = ROUTES[path];
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: { title: `${title} | PsyFi`, description, url: path },
    };
}