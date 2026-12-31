'use client'

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HiChevronDown } from 'react-icons/hi';

/**
 * Slide-down mobile menu for the fixed site headers.
 * - backdrop closes on tap
 * - collapsible groups (News, Product)
 * - body scroll locks while open
 * - closes itself when the route changes
 */
export default function MobileMenu({ open, onClose, nav, ctaLabel = 'Start Trading', ctaHref = '/#reg-form' }) {
  const [openGroup, setOpenGroup] = useState(null);

  // Lock body scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  // Collapse groups whenever the menu closes
  useEffect(() => {
    if (!open) setOpenGroup(null);
  }, [open]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 top-16 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      />
      {/* Panel */}
      <div
        className={`fixed top-16 left-0 right-0 z-40 bg-[var(--bg-elevated)] border-b border-[var(--border-strong)] shadow-2xl transition-transform duration-300 ease-out lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto ${open ? 'translate-y-0' : '-translate-y-[110%] pointer-events-none'}`}
        role="dialog"
        aria-label="Mobile menu"
      >
        <nav className="px-5 py-4 space-y-0.5">
          {nav.map((link) =>
            link.children ? (
              <div key={link.label} className="border-b border-[var(--border)] last:border-b-0">
                <button
                  onClick={() => setOpenGroup(openGroup === link.label ? null : link.label)}
                  className="w-full flex items-center justify-between py-3.5 text-sm font-semibold text-[var(--text)]"
                  aria-expanded={openGroup === link.label}
                >
                  {link.label}
                  <HiChevronDown className={`w-4 h-4 text-[var(--text-muted)] transition-transform duration-200 ${openGroup === link.label ? 'rotate-180' : ''}`} />
                </button>
                {openGroup === link.label && (
                  <div className="pl-4 pb-3 space-y-0.5">
                    {link.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={onClose}
                        className="block py-2.5 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="block py-3.5 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text)] border-b border-[var(--border)] transition-colors"
              >
                {link.label}
              </Link>
            )
          )}
          <div className="pt-5 pb-2">
            <a
              href={ctaHref}
              onClick={onClose}
              className="block w-full text-center py-3.5 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-white font-semibold text-sm transition-all"
            >
              {ctaLabel}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
