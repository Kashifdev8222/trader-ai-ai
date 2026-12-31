import Script from 'next/script'
import { Inter } from 'next/font/google'
import './globals.css'

// Self-hosted via next/font: the font CSS is inlined at build time and
// the woff2 is served from our own domain — removes the ~750ms
// render-blocking request to fonts.googleapis.com.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata = {
  metadataBase: new URL('https://theai-trader.com/'),
  title: 'The AI Trader ™ | Official & Updated Website【2026】',
  description:
    'The AI Trader — AI-powered trading platform. Real-time market analysis, automated strategies, risk management. Trade stocks, crypto, forex, and commodities smarter.',
  keywords:
    'AI trading, chart analysis, crypto trading, forex trading, stock analysis, AI trade assistant, automated trading, technical analysis, market signals',
  authors: [{ name: 'The AI Trader' }],
  robots: { index: true, follow: true, 'max-image-preview': 'large' },
  alternates: { canonical: '/' },
  openGraph: {
    locale: 'en_GB',
    type: 'website',
    title: 'The AI Trader — AI-Powered Trading Platform | Official Website 2026',
    description:
      'The AI that reads your charts — not just draws them. Analyze markets in real-time, automate strategies safely, stay fully in control.',
    url: 'https://theaitrader.ai/',
    siteName: 'The AI Trader',
    images: [{ url: '/Theaitrader-logo.webp', width: 512, height: 512 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The AI Trader — AI-Powered Trading Platform',
    description:
      'The AI that reads your charts — not just draws them. Trade smarter with AI-powered analysis.',
    images: ['/Theaitrader-logo.webp'],
  },
  icons: { icon: '/favicon.svg' },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0B0F',
}

// Never let browsers/ISPs serve a stale HTML document — chart/widget
// fixes were being masked by cached copies of the page.
export const headers = () => ({ 'Cache-Control': 'no-store' })

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.variable} data-build="v1.13-input-defer">
        {/* Default to dark theme before hydration (matches the site's dark-first design) */}
        <Script id="dark-init" strategy="beforeInteractive">
          {`document.documentElement.classList.add('dark');`}
        </Script>

        {/* Tiny build badge — lets support confirm exactly which build a
            visitor's device is actually running. Bottom-left, unobtrusive. */}
        <div className="fixed bottom-1 left-1 z-[60] text-[9px] leading-none text-[var(--text-muted)] pointer-events-none select-none">
          b:v1.13
        </div>

        {children}

        {/* Replain Live Chat */}
        <Script id="replain" strategy="afterInteractive">
          {`
            window.replainSettings = { id: 'c6366b02-2531-4ee7-b3e1-7cc6f93d7e57' };
            (function(u){var s=document.createElement('script');s.async=true;s.src=u;
            var x=document.getElementsByTagName('script')[0];x.parentNode.insertBefore(s,x);
            })('https://widget.replain.cc/dist/client.js');
          `}
        </Script>

        {/* Strip white background from Replain container.
            The widget loads async and often renders after page load, so a
            timed interval alone misses it. Sweep on a short timer while it
            initializes AND watch the DOM permanently for late inserts. */}
        <Script id="replain-bg-fix" strategy="afterInteractive">
          {`
            (function(){
              var strip = function(el){
                if (!el || el.nodeType !== 1) return;
                el.style.setProperty('background','transparent','important');
                el.style.setProperty('background-color','transparent','important');
                if (el.shadowRoot) {
                  el.shadowRoot.querySelectorAll('*').forEach(strip);
                }
              };
              var sweep = function(){
                document.querySelectorAll('[class*="replain"], [id*="replain"], iframe[src*="replain"]').forEach(strip);
                document.querySelectorAll('body > div[style*="position"]').forEach(function(d){
                  if (d.querySelector && (d.querySelector('iframe[src*="replain"]') || d.querySelector('[class*="replain"], [id*="replain"]'))) {
                    strip(d);
                    d.querySelectorAll('*').forEach(strip);
                  }
                });
              };
              var n = 0;
              var iv = setInterval(function(){ sweep(); if (++n > 75) clearInterval(iv); }, 200);
              try {
                new MutationObserver(sweep).observe(document.documentElement, { childList: true, subtree: true });
              } catch (e) {}
            })();
          `}
        </Script>
      </body>
    </html>
  )
}
