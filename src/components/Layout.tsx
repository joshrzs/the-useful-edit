import { ReactNode, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SearchModal } from './SearchModal';

interface LayoutProps {
  children: ReactNode;
}

const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Fashion', to: '/fashion' },
  { label: 'Beauty', to: '/beauty' },
  { label: 'Tech & Workspace', to: '/tech-workspace' },
  { label: 'Everyday Living', to: '/everyday-living' },
  { label: 'Blog', to: '/blog' },
];

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F4EF] text-[#1B2440]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#1B2440] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#FFFDF8]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[#D1D0CA] bg-[#FFFDF8]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D1D0CA] text-[#1B2440] transition-colors hover:border-[#1B2440] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            <Link
              to="/"
              className="group flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]"
            >
              <span className="font-editorial text-2xl font-medium tracking-[-0.02em] text-[#1B2440] sm:text-[26px]">
                The Useful Edit
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[#52596E] sm:block">
                Good finds for her everyday life
              </span>
            </Link>
          </div>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] font-medium tracking-[0.02em] transition-colors ${
                    isActive
                      ? 'text-[#1B2440] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2px] after:bg-[#F97316]'
                      : 'text-[#52596E] hover:text-[#1B2440]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/guides"
              className="hidden rounded-sm border border-[#D1D0CA] px-3 py-1.5 text-xs font-medium text-[#1B2440] transition-colors hover:border-[#1B2440] xl:inline-flex"
            >
              Buying Guides
            </Link>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#D1D0CA] text-[#1B2440] transition-colors hover:border-[#F97316] hover:text-[#F97316]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#D1D0CA] bg-[#FFFDF8] lg:hidden">
            <nav aria-label="Mobile navigation" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
              <div className="space-y-1">
                {PRIMARY_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center justify-between rounded-sm px-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#F5F4EF] text-[#F97316]'
                          : 'text-[#1B2440] hover:bg-[#F5F4EF]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                ))}
              </div>

              <div className="mt-4 border-t border-[#D1D0CA] pt-4">
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52596E]">
                  Explore More
                </p>
                <div className="grid grid-cols-2 gap-2 px-1">
                  <Link
                    to="/products"
                    className="flex min-h-[44px] items-center rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3 text-sm font-medium text-[#1B2440]"
                  >
                    All Products
                  </Link>
                  <Link
                    to="/guides"
                    className="flex min-h-[44px] items-center rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3 text-sm font-medium text-[#1B2440]"
                  >
                    Buying Guides
                  </Link>
                  <Link
                    to="/about"
                    className="flex min-h-[44px] items-center rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3 text-sm font-medium text-[#1B2440]"
                  >
                    About
                  </Link>
                  <Link
                    to="/contact"
                    className="flex min-h-[44px] items-center rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-3 text-sm font-medium text-[#1B2440]"
                  >
                    Contact
                  </Link>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[#D1D0CA] bg-[#FFFDF8]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Link to="/" className="font-editorial text-2xl font-medium text-[#1B2440]">
                The Useful Edit
              </Link>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                Good finds for her everyday life.
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#52596E]">
                A thoughtfully curated lifestyle and product discovery publication for modern
                working women—bringing together practical, well-proportioned essentials across
                fashion, beauty, workspace tech, and everyday living.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#1B2440]">
                  Categories
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#52596E]">
                  {CATEGORIES.map((category) => (
                    <li key={category.id}>
                      <Link
                        to={`/${category.slug}`}
                        className="transition-colors hover:text-[#F97316]"
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#1B2440]">
                  Explore
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#52596E]">
                  <li>
                    <Link to="/" className="transition-colors hover:text-[#F97316]">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link to="/products" className="transition-colors hover:text-[#F97316]">
                      Product Discoveries
                    </Link>
                  </li>
                  <li>
                    <Link to="/guides" className="transition-colors hover:text-[#F97316]">
                      Buying Guides
                    </Link>
                  </li>
                  <li>
                    <Link to="/blog" className="transition-colors hover:text-[#F97316]">
                      Journal &amp; Blog
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#1B2440]">
                  Publication
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#52596E]">
                  <li>
                    <Link to="/about" className="transition-colors hover:text-[#F97316]">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="transition-colors hover:text-[#F97316]">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/affiliate-disclosure"
                      className="transition-colors hover:text-[#F97316]"
                    >
                      Affiliate Disclosure
                    </Link>
                  </li>
                </ul>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1B2440]">
                    Social Placeholders
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {['Instagram', 'Pinterest', 'Substack'].map((platform) => (
                      <button
                        key={platform}
                        type="button"
                        onClick={() =>
                          setSocialNotice(
                            `${platform} profile link is a placeholder and will be connected prior to launch.`
                          )
                        }
                        className="rounded-sm border border-[#D1D0CA] bg-[#F5F4EF] px-2.5 py-1 text-xs font-medium text-[#52596E] transition-colors hover:border-[#1B2440] hover:text-[#1B2440]"
                      >
                        {platform}
                      </button>
                    ))}
                  </div>
                  {socialNotice && (
                    <p role="status" className="mt-2 text-[11px] leading-snug text-[#52596E]">
                      {socialNotice}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-[#D1D0CA] pt-6 text-xs leading-relaxed text-[#52596E] sm:flex sm:items-center sm:justify-between sm:gap-6">
            <p>
              As an Amazon Associate I earn from qualifying purchases.{' '}
              <Link
                to="/affiliate-disclosure"
                className="font-medium text-[#1B2440] underline underline-offset-4 hover:text-[#F97316]"
              >
                Read full disclosure
              </Link>
              .
            </p>
            <p className="mt-2 shrink-0 sm:mt-0">
              &copy; {new Date().getFullYear()} The Useful Edit. Sample Editorial Edition.
            </p>
          </div>
        </div>
      </footer>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
