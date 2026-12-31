'use client'

import { useEffect } from 'react';
import { mountTV } from './tvWidget';

export default function TVMiniChart({ symbol = 'SPY', title = '' }) {
  const id = `tv-mini-${symbol.replace(':','-').replace(/[^a-zA-Z0-9]/g,'')}`;

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    return mountTV(el, {
      symbol, interval: 'D', theme: 'dark',
      style: '1', locale: 'en', toolbar_bg: '#131620',
      enable_publishing: false,
      hide_top_toolbar: true, hide_side_toolbar: true,
      allow_symbol_change: false,
    }, 250);
  }, [id, symbol]);

  return (
    <div className="rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--bg-card)]">
      {title && <div className="px-4 py-2 border-b border-[var(--border)] text-xs font-semibold text-[var(--text)]">{title}</div>}
      <div id={id} className="w-full" style={{height:250}} />
    </div>
  );
}
