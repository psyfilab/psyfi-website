"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ROUTES, SCROLL_SECTIONS, isRoute, normalizePath } from "@/lib/routes";
import { isScrollLocked, scrollToRoute } from "@/lib/scroll";

const SHEETS = ["/team", "/blog"];

/**
 * Keeps the address bar and the page in step:
 * - opening psyfilab.com/method (or clicking a link) scrolls to that section
 * - scrolling the page updates the address bar to the section in view
 * Renders nothing.
 */
export function RouteSync() {
    const pathname = normalizePath(usePathname());
    const pathRef = useRef(pathname);
    pathRef.current = pathname;

    const prevPath = useRef<string | null>(null);
    const spyPath = useRef<string | null>(null);
    const spyReadyAt = useRef(0);

    /* URL changed (first load, link click, back / forward) -> move the page */
    useEffect(() => {
        const prev = prevPath.current;
        prevPath.current = pathname;

        // The address bar was changed by the scroll spy itself: the page is already there.
        if (spyPath.current === pathname) {
            spyPath.current = null;
            return;
        }
        // The team and blog sheets sit on top of the page; opening or closing them never moves it.
        if (SHEETS.includes(pathname) || (prev !== null && SHEETS.includes(prev))) return;

        // First load straight onto a section URL
        if (prev === null) {
            if (pathname === "/") return;
            spyReadyAt.current = Date.now() + 900;
            let touched = false;
            const stop = () => (touched = true);
            window.addEventListener("wheel", stop, { passive: true });
            window.addEventListener("touchstart", stop, { passive: true });
            window.addEventListener("keydown", stop);
            const jump = () => scrollToRoute(pathname, "instant");
            const raf = requestAnimationFrame(jump);
            // once more after fonts and images have settled, unless the visitor already scrolled
            const later = setTimeout(() => !touched && jump(), 600);
            return () => {
                cancelAnimationFrame(raf);
                clearTimeout(later);
                window.removeEventListener("wheel", stop);
                window.removeEventListener("touchstart", stop);
                window.removeEventListener("keydown", stop);
            };
        }

        scrollToRoute(pathname, "smooth");
    }, [pathname]);

    /* Scrolling -> address bar shows the section at the top of the screen */
    useEffect(() => {
        const byId = new Map<string, string>();
        const els: Element[] = [];
        for (const path of SCROLL_SECTIONS) {
            const id = ROUTES[path].id;
            const el = document.getElementById(id);
            if (el) {
                byId.set(id, path);
                els.push(el);
            }
        }

        const onEnter = (entries: IntersectionObserverEntry[]) => {
            if (isScrollLocked() || Date.now() < spyReadyAt.current) return;
            // Never touch the URL while the sheet is open or while a navigation is under way
            if (normalizePath(window.location.pathname) !== pathRef.current) return;
            if (SHEETS.includes(pathRef.current)) return;
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const next = byId.get(entry.target.id);
                if (!next || next === pathRef.current) continue;
                spyPath.current = next;
                pathRef.current = next;
                window.history.replaceState(null, "", next);
                if (isRoute(next)) document.title = `${ROUTES[next].title} | PsyFi`;
            }
        };

        // A thin line just under the sticky header: the section touching it is "current".
        // (The same spot a link click scrolls its section to.)
        let io: IntersectionObserver;
        const watch = () => {
            io?.disconnect();
            const bottom = Math.max(0, window.innerHeight - 140);
            io = new IntersectionObserver(onEnter, { rootMargin: `-100px 0px -${bottom}px 0px` });
            els.forEach((el) => io.observe(el));
        };
        watch();
        window.addEventListener("resize", watch);
        return () => {
            io.disconnect();
            window.removeEventListener("resize", watch);
        };
    }, []);

    return null;
}