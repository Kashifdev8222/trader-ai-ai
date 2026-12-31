'use client'

import RegistrationForm from '../../../components/form/RegistrationForm';

export default function ContactPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-4">Contact Us</h1>
          <div className="flex items-center justify-center gap-1.5 mb-3">
            <div className="h-px w-6 rounded-full bg-gradient-to-r from-transparent to-[#10b981]/40" />
            <div className="h-1 w-1 rounded-full bg-[#10b981]" />
            <div className="h-px w-12 rounded-full bg-gradient-to-r from-[#10b981]/40 via-[#10b981] to-[#10b981]/40" />
            <div className="h-1 w-1 rounded-full bg-[#10b981]" />
            <div className="h-px w-6 rounded-full bg-gradient-to-l from-transparent to-[#10b981]/40" />
          </div>
          <p className="text-lg text-[var(--text-secondary)]">Explore Trading Opportunities — Get in touch with our team.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto">
          {/* Form */}
          <div className="relative rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-6 shadow-[var(--shadow-md)] overflow-hidden">
            <div className="absolute -top-10 right-10 w-40 h-40 bg-[#10b981]/[0.03] rounded-full blur-2xl pointer-events-none" />
            <h2 className="text-xl font-bold text-[var(--text)] mb-6 relative z-10">Send us a message</h2>
            <div className="relative z-10">
              <RegistrationForm idPrefix="contact" submitLabel="Send Message" />
            </div>
          </div>
          {/* Info */}
          <div className="space-y-6">
            <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border)] p-6 shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow">
              <h3 className="text-lg font-bold text-[var(--text)] mb-6">Contact Information</h3>
              <div className="space-y-5">
                {[{ l: 'AU Phone', v: '+61 284 889 800' }, { l: 'UK Phone', v: '+44 203 927 2999' }, { l: 'Email', v: 'info@traderai.ai' }].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10b981]/15 to-[#10b981]/5 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      {i < 2 ? (
                        <svg className="w-5 h-5 text-[#10b981]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                      ) : (
                        <svg className="w-5 h-5 text-[#10b981]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text)]">{item.l}</p>
                      <p className="text-sm text-[var(--text-secondary)]">{item.v}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-[#10b981]/5 to-[#10b981]/[0.02] border border-[#10b981]/10 p-7 sm:p-8 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#10b981]/[0.04] rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-lg font-bold text-[var(--text)] mb-2 relative z-10">We are here for you 24/7</h3>
              <p className="text-[var(--text-secondary)] text-sm mb-5 relative z-10">Our support team is available Monday to Friday, around the clock.</p>
              <div className="relative z-10 text-center">
                <p className="text-[var(--text-secondary)] text-sm mb-4">Need instant help? Our support team is ready to assist you.</p>
                <button type="button" onClick={() => {
                  const tryOpen = () => { if (typeof window.ReplainAPI === 'function') { window.ReplainAPI('open'); return true; } return false; };
                  if (tryOpen()) return;
                  let tries = 0;
                  const id = setInterval(() => { tries++; if (tryOpen() || tries > 30) clearInterval(id); }, 100);
                }} className="relative z-10 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-white font-semibold text-sm transition-all">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                  Launch Live Chat
                </button>
                <p className="text-[11px] text-[var(--text-muted)] mt-3">Available 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
