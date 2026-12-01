"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";
import { normalizePath } from "@/lib/routes";
import { scrollToRoute } from "@/lib/scroll";

type SiteLinkProps = {
    /** An internal route such as "/method" */
    href: string;
    className?: string;
    children: ReactNode;
    onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
    "aria-label"?: string;
    "aria-current"?: "page" | undefined;
};

/**
 * Link to a page on this site. Changes the address bar to a clean URL
 * (psyfilab.com/method) and glides to that section without reloading.
 */
export function SiteLink({ href, onClick, children, ...rest }: SiteLinkProps) {
    const pathname = normalizePath(usePathname());

    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        // Already on this URL (e.g. scrolled a little away): just glide back to it.
        if (pathname === normalizePath(href) && href !== "/team") {
            e.preventDefault();
            scrollToRoute(href);
        }
    };

    return (
        <Link href={href} scroll={false} onClick={handleClick} {...rest}>
            {children}
        </Link>
    );
}