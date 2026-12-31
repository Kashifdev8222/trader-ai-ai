import SiteHeader from '../../components/layout/SiteHeader';
import SiteFooter from '../../components/layout/SiteFooter';
import BackToTop from '../../components/layout/BackToTop';

export default function SiteLayout({ children }) {
  return (
    <div className="bg-[var(--bg)] min-h-screen text-[var(--text)]">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
