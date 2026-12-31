// ============================================================
// EXACT CONTENT FROM https://traderai.ai/
// ============================================================

export const SITE_NAME = 'The AI Trader';
export const SITE_TITLE = 'The AI Trader ™ | Official & Updated Website【2026】';
export const SITE_DESCRIPTION =
  'Trader AI makes ai trading easier and smarter. Analyze markets in real-time, automate strategies safely, stay fully in control. Explore with FREE registration!';

// Lead form backend — POSTed directly from the browser (same PHP backend
// the starlightbitvox-au.com forms use). The endpoint allows our origin
// via CORS, so no Vercel proxy is needed.
export const FORM_ENDPOINT = 'https://meridianc-au.com/webactive-gb.php';
export const OFFER_NAME = 'Theai-Trader-Site';
// Bare domain (no protocol) sent as offerWebsite on every lead; the full
// submission-page URL goes only in custom2.
export const OFFER_WEBSITE = 'theaitrader.ai';

// NAVIGATION - EXACT from traderai.ai header
export const NAV_LINKS = [
  {
    label: 'Invest',
    href: '/invest',
    children: [
      { label: 'What is Metatrader 5?', href: '/invest/what-is-metatrader-5' },
      { label: 'Flexible Deposit Options in AI Trading', href: '/invest/flexible-deposit-options' },
      { label: 'Why Choose Forex Trading in AI Trading?', href: '/invest/why-choose-forex-trading' },
      { label: 'Why Choose to Share Trading in AI Trading?', href: '/invest/why-choose-to-share-trading' },
      { label: 'Why Choose to CFDs share Trading in AI Trading?', href: '/invest/why-choose-to-cfds-share-trading' },
      { label: 'Why choose Indices CFDs Trading in AI Trading?', href: '/invest/why-choose-indices-cfds-trading' },
      { label: 'Why Choose to Trade and Commodities CFDs in AI Trading?', href: '/invest/why-choose-to-trade-commodities-cfds' },
      { label: 'Why Choose to Trade Crypto CFDs in AI Trading?', href: '/invest/why-choose-to-trade-crypto-cfds' },
      { label: 'Why Choose to Trade ETFs Funds CFDs in AI Trading?', href: '/invest/why-choose-to-trade-etfs-funds-cfds' },
      { label: 'Why Choose to Trade With Instruments Specification in AI Trading?', href: '/invest/why-choose-trade-with-instruments-specification' },
      { label: 'Download the Trader AI App Today', href: '/invest/download-traderai-app' },
    ],
  },
  { label: 'Market', href: '/market' },
  {
    label: 'How it Works',
    href: '/how-it-works',
    children: [{ label: 'Open Account', href: '/open-account' }],
  },
  { label: 'Automated Trading', href: '/automated-trading' },
  {
    label: 'News',
    href: '#',
    children: [
      { label: 'Crypto News Traderai', href: '/crypto-news' },
      { label: 'Forex News Traderai', href: '/forex-news' },
      { label: 'Stock News Traderai', href: '/stock-news' },
    ],
  },
  { label: 'Blog', href: '/blog' },
  {
    label: 'Product',
    href: '#',
    children: [
      { label: 'Live Chart', href: '/product/live-chart' },
      { label: 'AI Chart Analyser', href: '/product/ai-chart-analyser' },
    ],
  },
  { label: 'Contact Us', href: '/contact-us' },
];

export const LANGUAGES = [
  { code: 'en', label: 'EN' },
  { code: 'pt', label: 'PT' },
  { code: 'de', label: 'DE' },
  { code: 'es', label: 'ES' },
  { code: 'tr', label: 'TR' },
  { code: 'ja', label: 'JA' },
  { code: 'fr', label: 'FR' },
  { code: 'pl', label: 'PL' },
  { code: 'it', label: 'IT' },
];

// HERO - EXACT text
export const HERO_CONTENT = {
  headline: 'Trader AI - Where Smart Traders Turn Market Moves Into Real Returns',
  description:
    'Every second, the market creates opportunities. Most traders miss them-too slow, too tired, too late. Trader AI never misses. It watches every price shift, every news break, and every signal-and acts at the exact right moment. Stocks, crypto, forex, commodities. One platform. Built to help your money work harder than you do.',
  trustBar: 'Trusted by 100000+ traders across 50+ countries · Available on iOS, Android & Web · Start Trading in Seconds',
};

// ABOUT - EXACT text
export const ABOUT_CONTENT = {
  headline: 'What Is Trader AI?',
  description:
    'Trader AI is an AI trading platform that helps you buy and sell stocks, forex, crypto, and commodities. It employs sophisticated computer models to analyze the market in real time, find good trade ideas, and even place trades for you if you want to. Trader AI arms you with the tools to make better choices, faster. Whether you trade once a week or every hour.',
  inflation_headline: 'Do you know how much your money is really worth today compared to ten years ago?',
  inflation_text:
    'If you had £100,000 sitting in the bank back then, it would only buy about £80,000 worth of goods today - that\'s a 20% loss in real value due to inflation. Now, while bank savings accounts paid less than 1% interest per year, inflation averaged around 2.5-3%, meaning your money was silently losing value year after year. But here\'s the real kicker - during that same decade, the Nasdaq 100 index grew by almost 400%. In other words, money invested in the market didn\'t just hold its value - it multiplied nearly five times. And while most people trusted their banks to \'keep their money safe\', the banks and professional traders were using that very same money to make those returns for themselves. So while your money sleeps, someone else is making it work - for them. It\'s time to take control and make your money work for you instead.',
};

// FEATURES - EXACT text
export const FEATURES = [
  {
    icon: 'ChartBar',
    title: 'Real-Time Data',
    description:
      'The AI sniffs out the market 24/7 and pings you the second it sees a good trade. Every signal includes a clear rationale-so you always know the \'why\' behind your trades, not just the \'what.\'',
  },
  {
    icon: 'Chip',
    title: 'Set It and Forget It',
    description:
      'Start the AI trading bot and let it do the heavy lifting. It follows your rules, takes the trades, and stops when things get risky. Perfect for busy lives.',
  },
  {
    icon: 'ViewGrid',
    title: 'See the Whole Market in One Place',
    description:
      'Stocks. Crypto. Forex. Commodities. All on one screen. No switching tabs. No missing a move.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Built-In Safety',
    description:
      'AI places a stop loss for you. It controls the amount you risk on each trade. It never bets the whole farm. Smart rules protect your money every single time.',
  },
  {
    icon: 'Beaker',
    title: 'Test Before You Trade',
    description:
      'Test any strategy over years of historical market data first. You\'ll see how it would have done before risking a single dollar.',
  },
  {
    icon: 'DeviceMobile',
    title: 'Trade From Your Pocket',
    description:
      'The Trader AI app puts it all on your phone. Android or iOS, same rate. Same strength.',
  },
  {
    icon: 'LockClosed',
    title: 'User Data Security',
    description:
      'The most important factor a user looks for in a trading app is the security of data and funds. The AI trader app provides security for its users\' data and funds.',
  },
  {
    icon: 'Support',
    title: 'Customer Support',
    description:
      'Our customer service team is devoted to assisting traders with their concerns. They are there 24/7 and will entertain your query in no time!',
  },
  {
    icon: 'UserGroup',
    title: 'All levels of traders',
    description:
      'This AI trading software can be used by traders of all levels to improve their trading with feature personalization.',
  },
  {
    icon: 'DesktopComputer',
    title: 'User-friendly Interface',
    description:
      'This application has a simple interface for all traders to use. Trader AI\'s intuitive design makes it easy for users to understand their trading performance; no need for extensive financial knowledge.',
  },
];

// HOW IT WORKS - EXACT text
export const HOW_IT_WORKS = {
  headline: 'How Trader AI Works in 4 Simple Steps',
  subheadline: 'Getting started is easy. You don\'t need to be a market expert.',
  steps: [
    {
      step: '1',
      title: 'Sign Up',
      description: 'Create your free account in under two minutes. No long forms.',
    },
    {
      step: '2',
      title: 'Low Starting Capital',
      description:
        'After installing the application and registering, you need to deposit your capital and start trading. A minimum starting capital of 250 is required.',
    },
    {
      step: '3',
      title: 'Connect Your Broker',
      description:
        'Connect your stockbroker or crypto exchange securely. Your money is always in your own account; we never hold it.',
    },
    {
      step: '4',
      title: 'Trade Smarter',
      description:
        'Get AI trading signals on your phone. Tap to trade, or let the bot do it for you while you sleep.',
    },
  ],
};

// WHY AI - EXACT text
export const WHY_AI = {
  headline: 'Why Does AI Beat Manual Trading?',
  description:
    'Let\'s be real. Humans get fatigued. People panic. People chase losses. Humans miss the brewing coffee move.',
  description2:
    'A good AI trader does none of these things. It scans the market every second. It\'s always "by the book." It doesn\'t get frightened. It never becomes greedy. It just acts exactly like the data says it should.',
  description3:
    'This isn\'t about taking over you. It\'s about giving you superpowers. You determine the strategy and objectives. AI gives you speed, focus, and discipline.',
};

// MARKETS - EXACT text
export const MARKETS = {
  headline: 'Markets You Can Trade',
  subheadline: 'Trader AI works across the markets that matter most.',
  items: [
    {
      name: 'Stocks',
      description:
        'Trade US, European, and Asian stocks. The AI identifies breakouts, earnings plays, and trend changes in thousands of companies.',
    },
    {
      name: 'Indices & ETFs',
      description:
        'Trade the S&P 500, Nasdaq, FTSE, and more with smart trend-spotting built in.',
    },
    {
      name: 'Crypto',
      description:
        'Bitcoin, Ethereum & hundreds more. Crypto never sleeps … and neither does our AI. AI crypto trading is one of the most popular ways people use us.',
    },
    {
      name: 'Forex',
      description:
        'Trade minor and major currency pairs. The bot reacts quickly to central bank news, economic reports, and big market moves.',
    },
    {
      name: 'Commodities',
      description:
        'Gold, oil, gas, and farm commodities. The AI is watching the world events that move these markets, so you don\'t have to.',
    },
  ],
};

// WHO IS IT FOR - EXACT text
export const WHO_IS_IT_FOR = {
  headline: 'Who Is Trader AI For?',
  subheadline: 'Different traders. Same powerful tool.',
  personas: [
    {
      title: 'New to Trading?',
      description:
        'No problem. The app explains everything in simple English. AI guides you. Your risk is covered for you. You learn as you go along.',
    },
    {
      title: 'Already Trading?',
      description:
        'Signals quicker. Get more setups. Cut out the emotional errors that kill profits. Trade more markets without burning out.',
    },
    {
      title: 'Coder or Quant?',
      description:
        'Connect to our API. Create your own algorithmic trading strategies. Backtest thoroughly. Deploy your models on our execution layer.',
    },
    {
      title: 'Long-Term Investor?',
      description:
        'Use AI to rebalance your portfolio, find smarter entries, and protect what you built.',
    },
  ],
};

// APP SECTION - EXACT text
export const APP_SECTION = {
  headline: 'The Trader AI App - Your Market in Your Pocket',
  subheadline: 'The world is moving. Why be stuck to a screen? The AI trader app puts everything the desktop has on your phone.',
  features: [
    'Get push alerts the second the AI spots a trade',
    'Tap once to take the trade-or let the bot do it',
    'Check your portfolio anytime, anywhere',
    'Log in safely with Face ID or fingerprint',
    'Stay synced with the web version, always',
  ],
  stats: [
    { value: '100K+', label: 'Traders' },
    { value: '87K+', label: 'Active Clients' },
    { value: '800M+', label: 'Invest' },
    { value: '$200M+', label: 'Profit' },
  ],
};

// WHY CHOOSE US - EXACT text
export const WHY_CHOOSE_US = {
  headline: 'Why Traders Choose Us Over Other Tools',
  subheadline:
    'Most trading apps just give you charts and leave the rest to you. Other \'AI\' tools are basically just dumb bots with fancy names. Here\'s what makes us different:',
  items: [
    {
      title: 'Real AI, not just rules',
      description: 'Our models learn and adapt to market changes',
    },
    {
      title: 'Built for real people',
      description: 'No PhD needed. Anyone can use it',
    },
    {
      title: 'All assets in one place',
      description: 'No need for five different apps',
    },
    {
      title: 'You stay in control',
      description: 'Auto-trade or manual. Your choice',
    },
    {
      title: 'Honest about risk',
      description: 'We tell you the truth: trading is risky, and AI helps but doesn\'t promise profits',
    },
    {
      title: 'Fair pricing',
      description: 'Free to start. Pay only when you grow.',
    },
  ],
};

// THINGS TO KEEP IN MIND - EXACT text
export const THINGS_TO_KEEP_IN_MIND = {
  headline: 'Things to Keep in Mind',
  items: [
    { title: 'Markets Are Unpredictable', desc: 'No tool - human or AI - can predict the market with certainty. Conditions can change without warning.' },
    { title: 'Past Performance Isn\'t a Guarantee', desc: 'How a strategy performed before doesn\'t promise the same results going forward. Every trade has its own risk.' },
    { title: 'You\'re always in control', desc: 'Trader AI provides signals and tools - not financial advice. Final decisions are always yours to make.' },
  ],
};

// FAQ - EXACT from schema
export const FAQ_ITEMS = [
  {
    question: 'How do I start AI trading?',
    answer:
      'Getting started with Trader AI is simple. First, learn the basics of how automated trading works. Next, choose a reliable platform you trust, set clear goals, and test your strategies with a demo before going live. Most importantly, manage your risk by starting small. Trader AI helps you trade smarter from day one.',
  },
  {
    question: 'Which AI tool is best for trading?',
    answer:
      'The best tool depends on your goals, experience level, and the features you value most like automation, analytics, and built-in risk controls. Beginners often want simplicity, while advanced traders need deeper customization. Trader AI offers smart automation, clear insights, and flexible risk settings, making it a strong choice for traders at any stage.',
  },
  {
    question: 'On How Many Devices Can I Use the Trader AI App?',
    answer:
      'You have the freedom to use the Trader AI app on as many devices as you wish. Our development team has worked hard to ensure that the app is compatible with a wide range of operating systems, including Windows, iOS, Android, Linux, and Mac. This means you can seamlessly access TraderAI on various gadgets, such as mobile phones, tablets, and computers. Our primary objective was to make cryptocurrency trading accessible to everyone, which is why we designed the TraderAI app to be flexible and convenient. This way, you can trade from any part of the world and at any time of the day.',
  },
  {
    question: 'Is The Trader AI App Only Useful to Expert Traders?',
    answer:
      'No, it is not. The Trader AI app serves as an exceptional trading tool for cryptocurrency traders of all skill levels. Its user-friendly interface ensures that both experts and beginners can leverage its features to trade cryptocurrencies with ease and confidence. The app\'s autonomy and assistance options provide a customizable experience, aligning with your specific trading level and expertise. For newcomers, we highly recommend utilizing the app\'s market research and analysis capabilities to make informed decisions.',
  },
  {
    question: 'What Are the Charges for Using the Trader AI App?',
    answer:
      'Using the Trader AI app comes with absolutely no charges. All members of our trading community can freely access and utilize the Trader AI software for cryptocurrency trading without incurring any fees. There are no trading fees, withdrawal or deposit fees, or trading spreads that would diminish your profits. All the profits you earn through trading are entirely yours to keep. Upon completing a successful registration process, you will only need to deposit a minimum of 250 as your initial capital.',
  },
  {
    question: 'Can I Become Wealthy Trading Cryptos with the Trader AI App?',
    answer:
      'By utilizing the Trader AI app to trade cryptocurrencies, you can undoubtedly improve as a trader. Nevertheless, it\'s essential to grasp a few key aspects about cryptocurrencies and the nature of trading. Cryptos are known for their high volatility, causing prices to fluctuate rapidly, leading to both profits and losses in a short period. As a trader, it\'s vital to be prepared for occasional losses. However, the Trader AI app is designed to help mitigate some of the risks associated with cryptocurrency trading and assist you in becoming a more informed and knowledgeable trader.',
  },
];

// REGISTRATION FORM
export const FORM_CONTENT = {
  headline: 'Explore Trading Opportunities',
  subheadline: 'Create your free account and start trading smarter today',
  fields: [
    { id: 'firstName', name: 'firstName', type: 'text', label: 'First Name', required: true },
    { id: 'lastName', name: 'lastName', type: 'text', label: 'Last Name', required: true },
    { id: 'email', name: 'email', type: 'email', label: 'Email', required: true },
    { id: 'phone', name: 'phone', type: 'tel', label: 'Phone Number', required: true },
  ],
  submitText: 'Create Account For Free',
  footnote: 'I have read and agree to the Privacy Policy and Terms & Conditions.',
  footnote2: 'No credit card required. $250 minimum deposit to start trading.',
};

// FOOTER
export const FOOTER_CONTENT = {
  tagline: 'Trader AI makes ai trading easier and smarter. Analyze markets in real-time, automate strategies safely, stay fully in control.',
  social: [
    { label: 'Telegram', href: 'https://t.me/JohnHoang03' },
    { label: 'YouTube', href: '#' },
    { label: 'Twitter', href: '#' },
  ],
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'How it Works', href: '/how-it-works' },
        { label: 'Market', href: '/market' },
        { label: 'Automated Trading', href: '/automated-trading' },
        { label: 'Invest', href: '/invest' },
        { label: 'Open Account', href: '/open-account' },
        { label: 'Download App', href: '/invest/download-traderai-app' },
      ],
    },
    {
      title: 'News',
      links: [
        { label: 'Crypto News', href: '/crypto-news' },
        { label: 'Forex News', href: '/forex-news' },
        { label: 'Stock News', href: '/stock-news' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy-policy' },
        { label: 'Terms & Conditions', href: '/terms-conditions' },
        { label: 'Disclaimer', href: '/disclaimer' },
        { label: 'Contact Us', href: '/contact-us' },
      ],
    },
  ],
  disclaimer: 'For informational purposes only. Not financial advice. Trading involves risk of loss.',
  copyright: '© 2026 Trader AI. All rights reserved.',
};
