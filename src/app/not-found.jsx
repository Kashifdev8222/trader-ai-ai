import SiteHeader from '../components/layout/SiteHeader';
import SiteFooter from '../components/layout/SiteFooter';
import GenericPage from '../components/GenericPage';

export default function NotFound() {
  return (
    <div className="bg-[var(--bg)] min-h-screen text-[var(--text)]">
      <SiteHeader />
      <main>
        <GenericPage title="Page Not Found" subtitle="The page you're looking for doesn't exist." />
      </main>
      <SiteFooter />
    </div>
  );
}
