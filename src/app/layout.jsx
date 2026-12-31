import Script from 'next/script'
import './globals.css'

export const metadata = {
  metadataBase: new URL('https://theaitrader.ai/'),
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

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Default to dark theme before hydration (matches the site's dark-first design) */}
        <Script id="dark-init" strategy="beforeInteractive">
          {`document.documentElement.classList.add('dark');`}
        </Script>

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

        {/* Strip white background from Replain container */}
        <Script id="replain-bg-fix" strategy="afterInteractive">
          {`
            var fixBg = setInterval(function(){
              var divs = document.querySelectorAll('body > div[style*="position"]');
              for (var i = 0; i<divs.length; i++) {
                var d = divs[i];
                var hasReplain = d.innerHTML.indexOf('replain') > -1 || (d.querySelector && d.querySelector('iframe[src*="replain"]'));
                if (hasReplain) {
                  d.style.setProperty('background','transparent','important');
                  d.style.setProperty('background-color','transparent','important');
                  if (d.shadowRoot) d.shadowRoot.querySelectorAll('*').forEach(function(el){ el.style.setProperty('background','transparent','important'); });
                }
              }
            }, 200);
            setTimeout(function(){ clearInterval(fixBg); }, 8000);
          `}
        </Script>
      </body>
    </html>
  )
}
