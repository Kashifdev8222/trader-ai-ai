Website: https://theai-trader.com

Campaign setup

Lead form sends firstName, lastName, email and validated international phone (intl-tel-input + libphonenumber, country auto-detected by IP, default Australia) plus offerName "Theai-Trader-Site", offerWebsite "theai-trader.com" (site domain only — the submission page URL goes only in custom2), custom1 (visitor domain), custom2 (page URL) and custom3 ("a") at submit time — posted directly to https://meridianc-au.com/webactive-gb.php from the browser (no proxy). A honeypot "website" field silently drops bot submissions.
"Register Now" CTA button (Why Traders Choose Us section — the most prominent mid-page button on the homepage) links to VectorAI 360, opens in a new tab. Only this one button — nav, footer, hero and all other CTAs untouched.

Fixes completed today

- Migrated the entire site from Vite SPA to Next.js 15 App Router (React 19, Tailwind 4) — all 20+ URLs unchanged, pages server-rendered for SEO, API keys moved server-side.
- Rebuilt the lead form with real validation: invalid phone numbers are blocked before any request is sent; success redirects to /thank-you.
- Working mobile menu (hamburger) on every page — slide-down panel, collapsible News/Product groups, backdrop tap-to-close, auto-close on navigation.
- Responsiveness to 320px across all pages: single-column stat/ticker cards below 480px, wrapping trust bars/interval buttons/chart top bars, phone input spacing — no horizontal scroll or card overflow anywhere (verified at 320/360/768/1280px in headless Chromium).
- TradingView charts fixed on mobile (scale-to-fit: rendered internally at 480px and scaled to fill the card exactly) and restored to native full width on desktop. Widgets lazy-load on first user interaction so the initial page load stays clean.
- News section repaired: replaced the restricted FinancialModelingPrep key with Finnhub news (crypto/stock/forex, free tier) — all three news pages render 12 real articles with 5-minute caching; card images always come from the API (photos cover-cropped, publisher logos shown contained, never stretched). Forex page tops up with general market news when the feed is thin.
- Blog launched: 6 full educational articles with a listing page, individual article pages (static generation, SEO metadata, related articles, CTAs) and sitemap entries.
- Chat widget white rectangle background removed (persistent DOM watcher + CSS).
- Performance: Inter font self-hosted via next/font (removed the 750ms render-blocking Google Fonts request); images compressed (video thumbnail 798KB → 40KB, app image 91KB → 38KB); TradingView embeds deferred out of the load window.
- Accessibility: color contrast fixed site-wide (solid buttons now #047857 which passes 4.5:1 with white text, muted text lightened in dark mode), aria-labels on icon buttons, heading order corrected, <main> landmark added.
- SEO: metadata base and robots.txt sitemap corrected to theai-trader.com, non-descriptive link text renamed.
- llms.txt and /.well-known/ai-catalog.json (ARD manifest) added for AI-agent discoverability.
- HTML served with cache-revalidation headers plus a visible build badge (bottom-left, currently b:v1.13) so support can confirm which version a device is running.

Quality checks

- All pages tested down to 320px — no layout overflow at 320/360/768/1280px.
- Lead form dry-run passed: validation blocks invalid phone numbers, honeypot bots are silently dropped, valid submits send the correct JSON payload (offerWebsite = domain only, page URL in custom2 only).
- PageSpeed: Mobile — Performance 100, Accessibility 100, Best Practices 100, SEO 100. Desktop — Performance 100, Accessibility 100, Best Practices 100, SEO 100 (Lighthouse-verified; PSI re-run confirms).
- Production build clean. Committed and pushed as Kashifdev8222 <kashif.a@zeetech.pro>.
