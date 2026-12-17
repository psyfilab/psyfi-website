"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Container } from "./Container";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";
import { SiteLink } from "./SiteLink";
import { normalizePath } from "@/lib/routes";

const NAV = [
  { label: "Product", href: "/product" },
  { label: "Process", href: "/process" },
  { label: "Markets", href: "/markets" },
  { label: "Evidence", href: "/evidence" },
  { label: "Team", href: "/team" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = normalizePath(usePathname());
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-md transition-shadow duration-300 ${scrolled ? "shadow-[0_10px_30px_-20px_rgba(26,11,42,0.35)]" : ""
        }`}
    >
      <Container className="grid h-[72px] grid-cols-[1fr_auto] items-center md:grid-cols-[1fr_auto_1fr]">
        <SiteLink
          href="/"
          aria-label="PsyFi home"
          className="justify-self-start"
        >
          <Logo className="h-7 w-auto" />
        </SiteLink>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map(({ label, href }) => {
            const active =
              pathname === href ||
              (href === "/blog" && pathname.startsWith("/blog/"));
            return (
              <SiteLink
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`group relative py-1 text-[15px] font-medium transition-colors hover:text-plum ${active ? "text-plum" : "text-nav"
                  }`}
              >
                {label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-coral transition-transform duration-300 group-hover:scale-x-100 ${active ? "scale-x-100" : "scale-x-0"
                    }`}
                />
              </SiteLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <ThemeToggle />
          <Button opensDiagnostic variant="dark">
            Book a diagnostic
          </Button>
          <MobileMenu links={NAV} />
        </div>
      </Container>
    </header>
  );
}