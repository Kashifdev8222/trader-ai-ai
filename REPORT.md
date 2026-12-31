# The AI Trader — Development Report

**Site:** https://theai-trader.com/  
**Repository:** https://github.com/Kashifdev8222/trader-ai-ai (branch: `main`)  
**Date:** 31 December 2026  
**Current build marker on the live site:** `b:v1.10` (tiny badge, bottom-left corner — used to confirm which build a device is running)

---

## 1. Framework migration: Vite SPA → Next.js 15

- Full migration to **Next.js 15 App Router** (React 19, Tailwind CSS 4) — all 20+ page URLs unchanged
- Pages are now server-rendered (SEO benefit): content appears in the HTML for search engines
- API functions converted to Route Handlers (`/api/finnhub`, `/api/news`, `/api/geo`, `/api/my-ip`)
- News pages render server-side with 5-minute caching — API keys no longer exposed to the browser
- Deployed on Vercel (auto-deploy from GitHub `main`)

## 2. Lead form — rebuilt to match the working reference implementation

- Switched from react-phone-input-2 (no validation) to **intl-tel-input + libphonenumber**: real international phone validation before any request is sent
- Phone country auto-detection via IP (ipwho.is), defaulting to Australia
- **Honeypot anti-bot field** — bot submissions are silently dropped
- Posts directly from the browser to the lead backend `meridianc-au.com/webactive-gb.php` (CORS verified), bypassing the old Vercel proxy
- Payload: `offerName: "Theai-Trader-Site"`, `offerWebsite: "theai-trader.com"` (domain only), page URL in `custom2`, plus `custom1`/`custom3` tracking tags
- Success → redirects to `/thank-you`; errors shown inline
- Dry-run tool available: `node scripts/dry-run-form.mjs`

## 3. Client request — vectorai360.com button

- Exactly **one** CTA retargeted: the most prominent mid-page button on the homepage ("Register Now" in the *Why Traders Choose Us* section)
- Opens `https://vectorai360.com/` in a new tab (`target="_blank" rel="noopener noreferrer"`)
- All other CTAs, navigation, footer and text links untouched

## 4. Mobile menu + responsiveness (to 320px)

- Built a working mobile menu (slide-down panel, backdrop close, collapsible News/Product groups, body scroll lock, auto-close on navigation) for both the home page and inner pages
- Full 320px responsiveness pass: single-column stat/ticker cards below 480px, wrapping trust bars, interval buttons, chart top bars, about-section stats, phone input spacing — no horizontal scroll on any page

## 5. TradingView charts — mobile + desktop fixed

- **Mobile:** widget renders internally at a fixed 480px (where TradingView's layout is always correct) and is scaled with CSS transform to exactly fill the card — no left-shifted or clipped charts on any phone
- **Desktop:** widget renders natively at the card's full width — crisp, unchanged from before
- Charts auto-adjust on rotation/resize; widget cleanup prevents stacked iframes
- Verified with headless-browser measurements at 320px and 1280px: charts fill their cards edge-to-edge on both

## 6. News section — working API + proper images

- Previous API key (FinancialModelingPrep) was restricted, so all three news pages were empty — switched to **Finnhub news** (crypto / stock / forex categories) using the existing working key
- All three pages (`/crypto-news`, `/stock-news`, `/forex-news`) render 12 real articles each, server-rendered with 5-minute caching
- Forex page tops up with general market news when the forex feed is thin
- Card images: genuine article photos are cover-cropped; publisher logos are shown contained and centered at a neat size; no stretched or placeholder images

## 7. Blog — new content

- 6 full educational articles written and published:
  1. What Is AI Trading and How Does It Work?
  2. How to Read a Candlestick Chart: A Beginner's Guide
  3. Risk Management 101: Protecting Your Trading Capital
  4. AI Chart Analysis vs Manual Analysis: What's the Difference?
  5. Crypto vs Forex vs Stocks: Which Market Should You Trade?
  6. 5 Common Trading Mistakes Beginners Make
- `/blog` listing page + individual article pages (`/blog/[slug]`) with SEO metadata, related articles and CTAs
- All blog URLs added to `sitemap.xml`

## 8. Other fixes

- Replain chat widget: white rectangle background stripped (persistent DOM watcher + CSS)
- Cached-page problem solved: HTML served with revalidation headers + visible build badge for support
- Google Fonts import order fixed (font now loads correctly)

---

## Verification

| Item | Result |
|---|---|
| Production build | ✅ clean (`next build`) |
| All routes | ✅ 200 (404 page for unknown URLs) |
| Lead form payload | ✅ verified by dry-run + CORS preflight |
| Charts at 320px / 1280px | ✅ measured edge-to-edge in real browser |
| News images | ✅ served from API on every card |
| Live build marker | `b:v1.10` |
