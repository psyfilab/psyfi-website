import { Container } from "./Container";
import { Logo } from "./Logo";
import { SiteLink } from "./SiteLink";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "PsyFi OS", href: "/product" },
      { label: "Engagement Intelligence", href: "/product" },
      { label: "Pattern Library", href: "/product" },
      { label: "Data Graph", href: "/product" },
    ],
  },
  {
    title: "Markets",
    links: [
      { label: "Fintech & BFSI", href: "/markets" },
      { label: "Healthtech", href: "/markets" },
      { label: "India landscape", href: "/markets" },
    ],
  },
  {
    title: "Lab",
    links: [
      { label: "Method", href: "/method" },
      { label: "Process", href: "/process" },
      { label: "Evidence", href: "/evidence" },
      { label: "Partners", href: "/partners" },
      { label: "Team", href: "/team" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white pt-12 md:pt-16">
      <Container>
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div>
            <Logo className="h-[30px] w-auto" />
            <p className="mt-4 max-w-[260px] text-[16px] leading-6 text-muted">
              A behavioural intelligence lab. We measure, model, and move human behaviour with
              precision.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-16 gap-y-10">
            {COLUMNS.map(({ title, links }) => (
              <nav key={title} aria-label={title}>
                <p className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-faint">
                  {title}
                </p>
                <ul className="mt-[22px] flex flex-col gap-[7px]">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <SiteLink
                        href={href}
                        className="text-left text-[16px] leading-6 text-[#3a2a4d] transition-colors hover:text-coral-ink"
                      >
                        {label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 pb-10 text-[15px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 PsyFi Lab · psyfilab.com</p>
          <a href="mailto:shreya@psyfilab.com" className="font-mono text-faint hover:text-coral-ink">
            shreya@psyfilab.com
          </a>
        </div>
      </Container>
    </footer>
  );
}