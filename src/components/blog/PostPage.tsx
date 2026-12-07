import Link from "next/link";
import { Container } from "../Container";
import { Eyebrow } from "../Eyebrow";
import { Button } from "../Button";
import { Story } from "./Story";
import type { Post } from "@/lib/posts";

/** One blog post: title, the swipeable story, and the full text next to / below it. */
export function PostPage({ post }: { post: Post }) {
  const [lead, ...rest] = post.article;
  const quoteIndex = rest.map((p) => p.length < 40).lastIndexOf(true); // the last short line is the pull-quote

  return (
    <article>
      <section className="bg-white pb-10 pt-10 md:pb-14 md:pt-14">
        <Container>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 rounded-full border border-line bg-white py-2 pl-3 pr-4 text-[14px] font-medium text-nav transition hover:border-plum hover:text-plum active:scale-95"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
              >
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              All stories
            </Link>
            <nav aria-label="Breadcrumb" className="font-mono text-[12px] uppercase tracking-[0.1em] text-faint">
              <Link href="/blog" className="transition-colors hover:text-coral-ink">
                Blog
              </Link>
              <span className="mx-2">/</span>
              <span>
                {post.kind} No. {post.number}
              </span>
            </nav>
          </div>
          <h1 className="mt-5 max-w-[860px] text-[clamp(2.1rem,5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-ink [font-family:var(--font-heading)]">
            {post.seoTitle}
          </h1>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
            {post.tags.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line bg-white px-3 py-1 font-mono text-[12px] text-muted"
              >
                #{t}
              </li>
            ))}
            <li className="px-1 py-1 font-mono text-[12px] text-faint">{post.readMinutes} min read</li>
          </ul>
        </Container>
      </section>

      <section className="bg-warm pb-20 pt-8 md:pb-28 md:pt-12">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,500px)_1fr] lg:gap-20">
            {/* the story: stays in view while the text scrolls on large screens */}
            <div className="mx-auto w-full max-w-[500px] lg:sticky lg:top-[96px]">
              <Story post={post} />
            </div>

            {/* the same post as plain text: easy to read, and what search engines read */}
            <div>
              <Eyebrow>Read the full post</Eyebrow>
              <p className="mt-5 text-[clamp(1.4rem,2.4vw,1.85rem)] font-semibold leading-[1.3] tracking-[-0.015em] text-ink [font-family:var(--font-heading)]">
                {lead}
              </p>
              <div className="mt-7 space-y-5">
                {rest.map((p, i) =>
                  i === quoteIndex ? (
                    <p
                      key={i}
                      className="border-l-[3px] border-coral py-1 pl-5 text-[22px] font-semibold text-plum [font-family:var(--font-heading)]"
                    >
                      {p}
                    </p>
                  ) : (
                    <p key={i} className="text-[17px] leading-8 text-muted">
                      {p}
                    </p>
                  ),
                )}
              </div>



              <a
                href={post.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-plum underline-offset-4 hover:underline"
              >
                Follow PSYFI LAB on LinkedIn →
              </a>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 md:py-24">
        <Container>
          <div className="rounded-[28px] bg-plum px-7 py-12 text-center md:px-16 md:py-16">
            <h2 className="mx-auto max-w-[640px] text-[clamp(1.8rem,3.6vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white [font-family:var(--font-heading)]">
              Is your product giving users help, or homework?
            </h2>
            <p className="mx-auto mt-4 max-w-[520px] text-[17px] leading-7 text-[#d9cbe8]">
              We run a short diagnostic to find where behaviour holds your users back.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button opensDiagnostic variant="primary" arrow>
                Book a diagnostic
              </Button>
              <Button href="/blog" variant="white">
                More from the blog
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}
