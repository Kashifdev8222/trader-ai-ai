const KEY = process.env.FINNHUB_KEY || 'd8shhd1r01qq7apvngggd8shhd1r01qq7apvngh0';
const BASE = 'https://finnhub.io/api/v1/news';
const CATEGORIES = { crypto: 'crypto', stock: 'stock', forex: 'forex' };

// Always use the API's own image. Finnhub-hosted images (static2.finnhub.io)
// are publisher logos — show them contained at a neat size. Genuine article
// photos from real news hosts are cover-cropped like a normal news card.
function isRealArticleImage(url) {
  return !!url && !url.includes('static2.finnhub.io');
}

async function fetchNews(category) {
  const res = await fetch(`${BASE}?category=${category}&token=${KEY}`, {
    next: { revalidate: 300 }, // 5-minute ISR
  });
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

/**
 * Server-rendered news page — fetches Finnhub market news (crypto /
 * stock / forex categories, all on the free tier) at request time, so
 * the API key never reaches the browser.
 */
export default async function NewsPage({ type = 'crypto' }) {
  const title = type === 'crypto' ? 'Crypto News' : type === 'stock' ? 'Stock News' : 'Forex News';

  let news = [];
  try {
    let items = await fetchNews(CATEGORIES[type] || CATEGORIES.crypto);
    // The forex category usually returns very few articles — fill the
    // page with general market news after the forex-specific items.
    if (type === 'forex' && items.length < 8) {
      const extra = await fetchNews('general');
      const seen = new Set(items.map((a) => a.id));
      items = items.concat(extra.filter((a) => !seen.has(a.id)));
    }
    news = items.slice(0, 12).map((a) => ({
      title: a.headline || '',
      image: a.image || '',
      isRealImage: isRealArticleImage(a.image),
      site: a.source || '',
      publisher: a.source || '',
      url: a.url || '#',
      text: a.summary || '',
      symbol: a.related || type.toUpperCase(),
      publishedDate: a.datetime ? new Date(a.datetime * 1000).toISOString().slice(0, 10) : '',
    }));
  } catch (e) {
    news = [];
  }

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-2xl lg:text-3xl font-semibold text-[var(--text)] tracking-tight mb-3">{title}</h1>
          <p className="text-lg text-[var(--text-secondary)]">Latest {type} market news and updates.</p>
        </div>

        {news.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {news.map((item, i) => (
              <a key={i} href={item.url} target="_blank" rel="noopener noreferrer" className="group block rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] hover:border-[#10b981]/20 hover:shadow-xl hover:shadow-black/[0.05] dark:hover:shadow-black/20 hover:-translate-y-1.5 transition-all duration-500 overflow-hidden">
                {item.image ? (
                  item.isRealImage ? (
                    /* Genuine article photo — cover-crop like a normal news card */
                    <div className="aspect-[16/9] overflow-hidden bg-[var(--bg)]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    /* API image is a publisher logo — show it contained,
                       centered, at a neat size (never stretched) */
                    <div className="aspect-[16/9] overflow-hidden bg-[var(--bg)] flex items-center justify-center p-8">
                      <img
                        src={item.image}
                        alt={item.site}
                        className="max-w-[70%] max-h-[70%] object-contain"
                        loading="lazy"
                      />
                    </div>
                  )
                ) : (
                  /* API returned no image at all — plain text banner */
                  <div className="aspect-[16/9] overflow-hidden bg-[var(--bg)] flex items-center justify-center">
                    <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">{item.site}</span>
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[11px] font-semibold text-[#10b981] uppercase bg-[#10b981]/10 px-2.5 py-1 rounded-lg">{item.symbol}</span>
                    <span className="text-[11px] text-[var(--text-muted)]">{item.site}</span>
                  </div>
                  <h3 className="text-[15px] font-bold text-[var(--text)] mb-2 line-clamp-2 group-hover:text-[#10b981] transition-colors">{item.title}</h3>
                  <p className="text-[var(--text-secondary)] text-[13px] leading-relaxed line-clamp-3 mb-4">{item.text}</p>
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)] border-t border-[var(--border)] pt-3">
                    <span className="font-medium">{item.publisher}</span>
                    <span>{item.publishedDate}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-3xl bg-[var(--bg-card)] border border-[var(--border)]">
            <p className="text-[var(--text-secondary)] text-lg">No news articles found. Check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
}
