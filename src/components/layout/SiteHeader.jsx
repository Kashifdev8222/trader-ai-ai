'use client'

import { useEffect, useState } from 'react';
import { HiSun, HiMoon, HiChevronDown, HiMenu, HiX } from 'react-icons/hi';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import MobileMenu from './MobileMenu';

const NAV = [
  { label: 'Home', href: '/' },{ label: 'About Us', href: '/about-us' },
  { label: 'Blog', href: '/blog' },
  { label: 'News', href: '#', children: [{ label: 'Crypto News', href: '/crypto-news' },{ label: 'Stock News', href: '/stock-news' },{ label: 'Forex News', href: '/forex-news' }] },
  { label: 'Product', href: '#', children: [{ label: 'Live Chart', href: '/product/live-chart' },{ label: 'AI Chart Analyser', href: '/product/ai-chart-analyser' }] },
  { label: 'Contact Us', href: '/contact-us' },
];

function NavDropdown({ label, items, pathname }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onMouseEnter={()=>setOpen(true)} onMouseLeave={()=>setOpen(false)}>
      <button className={`flex items-center gap-1 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors ${items.some(i=>pathname===i.href)?'text-[#10b981] bg-[#10b981]/[0.08]':'text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-white/[0.03]'}`}>
        {label}<HiChevronDown className="w-3 h-3" />
      </button>
      {open && (
        <div className="absolute top-full left-0 pt-2 z-50" onMouseEnter={()=>setOpen(true)}>
        <div className="w-48 bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-xl shadow-2xl py-2">
          {items.map(i=>(
            <Link key={i.href} href={i.href} className="block px-4 py-2.5 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-white/[0.03] transition-colors">{i.label}</Link>
          ))}
        </div></div>
      )}
    </div>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = () => {
    setDark(!dark);
    document.documentElement.classList.toggle('dark', !dark);
  };

  // Close the mobile menu on navigation
  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <>
    <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} nav={NAV} />
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg)]/85 backdrop-blur-xl border-b border-[var(--border)]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-6 lg:px-8 flex items-center justify-between h-[64px]">
        <Logo />
        <nav className="hidden lg:flex items-center gap-0.5">
          {NAV.map(link => link.children ? (
            <NavDropdown key={link.label} label={link.label} items={link.children} pathname={pathname} />
          ) : (
            <Link key={link.href} href={link.href} className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${pathname===link.href?'text-[var(--accent)] bg-[var(--accent-light)]':'text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--bg-overlay)]'}`}>{link.label}</Link>
          ))}
          <button onClick={toggle} className="ml-2 w-8 h-8 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-colors">{dark?<HiSun className="w-4 h-4"/>:<HiMoon className="w-4 h-4"/>}</button>
        </nav>
        <a href="/#reg-form" className="hidden lg:inline-flex items-center px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-white transition-all">Start Trading</a>
        <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text)]" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
        </button>
      </div>
    </header>
    </>
  );
}
