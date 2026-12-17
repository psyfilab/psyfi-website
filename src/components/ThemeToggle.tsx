"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

/** localStorage key that remembers the visitor's choice */
export const THEME_KEY = "psyfi-theme";

function SunIcon({ className = "" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            className={className}
            aria-hidden
        >
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
        </svg>
    );
}

function MoonIcon({ className = "" }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden
        >
            <path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z" />
        </svg>
    );
}

/** Small round button in the header: switches between light and dark. */
export function ThemeToggle() {
    // null until we know (the page is server-rendered, the theme is read on the client)
    const [dark, setDark] = useState<boolean | null>(null);

    useEffect(() => {
        setDark(document.documentElement.classList.contains("dark"));
    }, []);

    const toggle = () => {
        const root = document.documentElement;
        const next = !root.classList.contains("dark");
        // let colours glide for a moment instead of snapping
        root.classList.add("theme-fade");
        root.classList.toggle("dark", next);
        window.setTimeout(() => root.classList.remove("theme-fade"), 450);
        try {
            localStorage.setItem(THEME_KEY, next ? "dark" : "light");
        } catch { }
        setDark(next);
    };

    const label = dark ? "Switch to light mode" : "Switch to dark mode";

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={label}
            title={label}
            className="relative flex size-[37px] items-center justify-center overflow-hidden rounded-lg border border-line text-nav transition hover:border-coral hover:text-coral-ink active:scale-95"
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={dark ? "moon" : "sun"}
                    initial={{ opacity: 0, rotate: -70, scale: 0.6 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 70, scale: 0.6 }}
                    transition={{ duration: 0.22 }}
                    className="flex"
                >
                    {dark ? (
                        <SunIcon className="size-5" />
                    ) : (
                        <MoonIcon className="size-5" />
                    )}
                </motion.span>
            </AnimatePresence>
        </button>
    );
}