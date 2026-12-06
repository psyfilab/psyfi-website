import Link from "next/link";
import { Container } from "../Container";
import { Eyebrow } from "../Eyebrow";
import { POSTS, type Post } from "@/lib/posts";

function Cover({ post }: { post: Post }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={post.cover}
      alt={`${post.title}: cover slide`}
      className="aspect-[4/5] w-full rounded-2xl border border-line object-cover shadow-[0_24px_50px_-30px_rgba(26,11,42,0.55)] transition-transform duration-500 group-hover:-translate-y-1"
    />
  );
}

function Meta({ post }: { post: Post }) {
  return (
    <p className="font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-coral-ink">
      {post.kind} · No. {post.number} · {post.readMinutes} min
    </p>
  );
}

/** One post: cover on the left, text on the right. Every post uses this same card. */
function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid items-center gap-8 rounded-[28px] border border-line bg-white p-5 transition-shadow hover:shadow-[0_30px_60px_-36px_rgba(26,11,42,0.45)] md:grid-cols-[minmax(0,380px)_1fr] md:gap-14 md:p-8"
    >
      <Cover post={post} />
      <div>
        <Meta post={post} />
        <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.08] tracking-[-0.03em] text-ink [font-family:var(--font-heading)]">
          {post.title}
        </h2>
        <p className="mt-4 line-clamp-3 max-w-[520px] text-[18px] leading-8 text-muted">
          {post.headline}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[12px] text-muted">
              #{t}
            </li>
          ))}
        </ul>
        <span className="mt-7 inline-flex h-[49px] items-center gap-2.5 rounded-[10px] bg-plum px-6 font-semibold text-white transition group-hover:bg-[#451a63]">
          Swipe through the story
          <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}

export function BlogIndex() {
  return (
    <>
      <section className="bg-white pb-12 pt-14 md:pb-16 md:pt-20">
        <Container>
          <Eyebrow>The PsyFi blog</Eyebrow>
          <h1 className="mt-5 max-w-[820px] text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-ink [font-family:var(--font-heading)]">
            Behaviour, <span className="text-coral">decoded.</span>
          </h1>
          <p className="mt-5 max-w-[560px] text-[18px] leading-8 text-muted">
            Short deep dives into the psychology behind products people love. Swipe through the
            story, or read it in full.
          </p>
        </Container>
      </section>

      <section className="bg-warm pb-20 pt-10 md:pb-28 md:pt-14">
        <Container>
          <div className="flex flex-col gap-8">
            {POSTS.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}