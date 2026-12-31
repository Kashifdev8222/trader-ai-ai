import Link from 'next/link';
import { HiArrowRight, HiClock } from 'react-icons/hi';
import { BLOG_POSTS } from '../../../data/blog';

export const metadata = {
  title: 'Blog — Trading Guides, Market Analysis & AI Insights | The AI Trader',
  description:
    'Trading guides, market analysis and AI trading insights. Learn how AI trading works, how to read charts, risk management and more.',
  alternates: { canonical: '/blog' },
};

export default function BlogPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-2xl lg:text-3xl font-semibold text-[var(--text)] tracking-tight mb-3">Blog</h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Trading guides, market analysis, and AI insights — written to be understood, not to impress.
          </p>
        </div>

        {/* Posts grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#10b981]/20 hover:shadow-xl hover:shadow-black/[0.05] dark:hover:shadow-black/20 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
            >
              <div className="p-6 flex-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-[11px] font-semibold text-[#10b981] uppercase bg-[#10b981]/10 px-2.5 py-1 rounded-lg">
                    {post.category}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)] flex items-center gap-1">
                    <HiClock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-[17px] font-bold text-[var(--text)] mb-2 leading-snug group-hover:text-[#10b981] transition-colors">
                  {post.title}
                </h2>
                <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between px-6 py-4 border-t border-[var(--border)]">
                <span className="text-[11px] text-[var(--text-muted)]">{post.date}</span>
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--accent)] group-hover:gap-2 transition-all">
                  Read article <HiArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-8 lg:p-10 max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold text-[var(--text)] mb-2">Ready to put the theory into practice?</h2>
            <p className="text-[13px] text-[var(--text-secondary)] mb-6">
              Create a free account and explore the live markets with AI-assisted analysis.
            </p>
            <a
              href="/#reg-form"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-white font-semibold text-sm transition-all shadow-md shadow-[var(--accent)]/25"
            >
              Create Free Account <HiArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
