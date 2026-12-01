import { ROUTES, isRoute, normalizePath } from "./routes";

let locked = false;
let idleTimer: ReturnType<typeof setTimeout> | undefined;
let cleanup: (() => void) | undefined;

/** True while the page is scrolling because of a link click (not the visitor). */
export function isScrollLocked() {
    return locked;
}

/** Hold the "scroll spy" until the page has stopped moving. */
function lockUntilSettled() {
    cleanup?.();
    locked = true;
    const done = () => {
        locked = false;
        cleanup?.();
    };
    const onScroll = () => {
        clearTimeout(idleTimer);
        idleTimer = setTimeout(done, 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanup = () => {
        clearTimeout(idleTimer);
        window.removeEventListener("scroll", onScroll);
        cleanup = undefined;
    };
    idleTimer = setTimeout(done, 450);
}

export function scrollToRoute(path: string, behavior: "smooth" | "instant" = "smooth") {
    const p = normalizePath(path);
    if (!isRoute(p) || p === "/team") return;
    lockUntilSettled();
    const id = ROUTES[p].id;
    if (id === "top") {
        window.scrollTo({ top: 0, behavior });
        return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
}