import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HiArrowRight, HiArrowLeft, HiClock } from 'react-icons/hi';
import { BLOG_POSTS, getBlogPost } from '../../../../data/blog';

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | The AI Trader Blog`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text)] mb-6 transition-colors"
          >
            <HiArrowLeft className="w-4 h-4" /> All articles
          </Link>

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-[11px] font-semibold text-[#10b981] uppercase bg-[#10b981]/10 px-2.5 py-1 rounded-lg">
                {post.category}
              </span>
              <span className="text-[11px] text-[var(--text-muted)] flex items-center gap-1">
                <HiClock className="w-3 h-3" />
                {post.readTime}
              </span>
              <span className="text-[11px] text-[var(--text-muted)]">{post.date}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[var(--text)] tracking-tight leading-tight mb-4">
              {post.title}
            </h1>
            <p className="text-[15px] text-[var(--text-secondary)] leading-relaxed">{post.excerpt}</p>
          </div>

          {/* Body */}
          <article className="space-y-8">
            {post.sections.map((section, i) => (
              <section key={i}>
                <h2 className="text-xl font-semibold text-[var(--text)] mb-3">{section.heading}</h2>
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="text-[15px] text-[var(--text-secondary)] leading-[1.8] mb-4">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </article>

          {/* CTA */}
          <div className="mt-12 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-8 text-center">
            <h2 className="text-xl font-semibold text-[var(--text)] mb-2">See the markets for yourself</h2>
            <p className="text-[13px] text-[var(--text-secondary)] mb-6">
              Live charts, AI-powered analysis and a free account to get started.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="/#reg-form"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-white font-semibold text-sm transition-all shadow-md shadow-[var(--accent)]/25"
              >
                Create Free Account <HiArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/product/live-chart"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[var(--text)] font-semibold text-sm border border-[var(--border)] hover:bg-[var(--bg-overlay)] transition-all"
              >
                Open Live Chart
              </Link>
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-lg font-semibold text-[var(--text)] mb-4">Keep reading</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {related.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group rounded-xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#10b981]/20 hover:shadow-md transition-all p-5"
                  >
                    <span className="text-[11px] font-semibold text-[#10b981] uppercase">{p.category}</span>
                    <h3 className="text-[15px] font-bold text-[var(--text)] mt-1.5 mb-1 group-hover:text-[#10b981] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-[12px] text-[var(--text-muted)]">{p.readTime}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
