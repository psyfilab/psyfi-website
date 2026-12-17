"use client";

import { useCallback, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { normalizePath } from "@/lib/routes";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { CloseIcon } from "./Icons";
import { BlogIndex } from "./blog/BlogIndex";

/**
 * The blog index slides up over the page, exactly like the team sheet.
 * It is open when the address is /blog; Back / Esc / Close shut it again.
 */
export function BlogSheet() {
    const pathname = normalizePath(usePathname());
    const router = useRouter();
    const isOpen = pathname === "/blog";

    const lastPage = useRef("/");
    const prevPath = useRef<string | null>(null);
    const openedInApp = useRef(false);
    useEffect(() => {
        if (isOpen) {
            if (prevPath.current !== null && prevPath.current !== "/blog")
                openedInApp.current = true;
        } else {
            lastPage.current = pathname;
        }
        prevPath.current = pathname;
    }, [isOpen, pathname]);

    const close = useCallback(() => {
        if (openedInApp.current) {
            openedInApp.current = false;
            router.back();
        } else {
            router.push(lastPage.current, { scroll: false });
        }
    }, [router]);

    return (
        <AnimatePresence>{isOpen && <Sheet onClose={close} />}</AnimatePresence>
    );
}

function Sheet({ onClose }: { onClose: () => void }) {
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const previouslyFocused = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus({ preventScroll: true });

        const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKey);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKey);
            previouslyFocused?.focus?.({ preventScroll: true });
        };
    }, [onClose]);

    return (
        <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="PsyFi blog"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] overflow-y-auto overscroll-contain bg-warm text-ink"
        >
            <div className="sticky top-0 z-10 border-b border-line bg-page/90 backdrop-blur-md">
                <Container className="flex h-[72px] items-center justify-between">
                    <Logo className="h-7 w-auto" />
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <button
                            ref={closeRef}
                            type="button"
                            onClick={onClose}
                            className="group flex items-center gap-2 rounded-full border border-line py-2 pl-4 pr-3 text-[14px] font-medium text-nav transition hover:border-plum hover:text-plum active:scale-95"
                        >
                            Close
                            <CloseIcon className="size-4 transition-transform duration-300 group-hover:rotate-90" />
                        </button>
                    </div>
                </Container>
            </div>
            <BlogIndex />
        </motion.div>
    );
}