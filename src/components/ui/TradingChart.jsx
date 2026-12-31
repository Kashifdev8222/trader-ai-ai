'use client'

import { useState, useEffect } from 'react';
import { mountTV } from './tvWidget';

const SYMBOLS = [
  {s:'NASDAQ:AAPL',n:'Apple'},{s:'NASDAQ:MSFT',n:'Microsoft'},{s:'NASDAQ:GOOGL',n:'Alphabet'},
  {s:'NASDAQ:TSLA',n:'Tesla'},{s:'NASDAQ:NVDA',n:'NVIDIA'},{s:'NASDAQ:AMZN',n:'Amazon'},
];

export default function TradingChart() {
  const [symbol, setSymbol] = useState('NASDAQ:AAPL');
  const id = `tv-chart-${symbol.replace(':','-').replace(/[^a-zA-Z0-9]/g,'')}`;

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    return mountTV(el, {
      symbol, interval: '60', theme: 'dark',
      style: '1', locale: 'en', toolbar_bg: '#131620',
      enable_publishing: false, hide_side_toolbar: true,
      // The widget's top toolbar is ~400px wide internally and pushes
      // the chart canvas off to the left on phones — hide it there.
      hide_top_toolbar: window.innerWidth < 768,
      allow_symbol_change: false, studies: ['MASimple@tv-basicstudies'],
    }, 450);
  }, [id, symbol]);

  return (
    <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)]">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border)] overflow-x-auto">
        {SYMBOLS.map(s=>(
          <button key={s.s} onClick={()=>setSymbol(s.s)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-200 ${
            symbol===s.s?'bg-[var(--accent-btn)] text-white shadow-sm':'text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--bg)] border border-[var(--border)]'}`}>{s.n}</button>
        ))}
      </div>
      <div id={id} className="w-full" style={{height:450}} />
    </div>
  );
}
