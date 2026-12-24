import React, { useState } from 'react';
import { MotionConfig, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { AppMark, AppWordmark } from '../common/AppMark';
import { BrandMark } from '../common/BrandMark';
import { GreekKey } from '../common/Greek';
import { OfferBanner } from '../layout/OfferBanner';
import { ScrollProgress } from './motion';
import { EASE } from './tokens';
import { useTheme } from '../../hooks/useTheme';
import { APP_NAME } from '../../lib/brand';
import { visibleLicenses, isLicenseOpen } from '../../data/licenses';
import { usePublicFeatures } from './publicData';
import { cn } from '../../lib/utils';
import type { Offer } from '../../shared/billing';

export interface ShellNavItem {
  /** In-page anchor (#pricing) or a route (/cpa). */
  href: string;
  label: string;
}

/**
 * Header, footer and page chrome shared by every public landing page
 * (general /welcome and each license page). Pages pass their own in-page nav.
 */
export const LandingShell: React.FC<{ nav?: ShellNavItem[]; offer?: Offer | null; children: React.ReactNode }> = ({ nav = [], offer = null, children }) => {
  const { theme, toggleTheme } = useTheme();
  const features = usePublicFeatures();

  // Header slides away while scrolling down and returns on the way up.
  const { scrollY } = useScroll();
  const [hideHeader, setHideHeader] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHideHeader(y > 160 && y > prev);
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full overflow-x-clip bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans">
        <ScrollProgress />
        <OfferBanner offer={offer} />

        <motion.header
          animate={{ y: hideHeader ? '-100%' : '0%' }}
          transition={{ duration: 0.3, ease: EASE }}
          className="sticky top-0 z-40 pt-[env(safe-area-inset-top)] bg-slate-50/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800"
        >
          <div className="max-w-7xl mx-auto h-16 px-4 md:px-6 flex items-center justify-between gap-3">
            <Link to="/welcome" className="flex items-center gap-3 shrink-0">
              <AppMark size={32} />
              <span className="font-display font-bold text-slate-900 dark:text-slate-50 truncate"><AppWordmark /></span>
            </Link>
            <nav className="flex items-center gap-1 sm:gap-2">
              {/* License pages */}
              <div className="hidden lg:flex items-center gap-0.5 xl:gap-1 mr-1 xl:mr-2 pr-1 xl:pr-2 border-r border-slate-200 dark:border-slate-800">
                {visibleLicenses(features).map((l) => (
                  <NavLink
                    key={l.id}
                    to={l.path}
                    className={({ isActive }) =>
                      cn(
                        'inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 rounded-lg text-sm font-semibold transition-colors',
                        isActive
                          ? 'bg-slate-900 text-slate-50 dark:bg-slate-100 dark:text-slate-900'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800',
                      )
                    }
                  >
                    {l.brand}
                    {!isLicenseOpen(l, features) && (
                      <span className="text-[10px] uppercase tracking-wide font-bold text-blue-700 dark:text-blue-300">Soon</span>
                    )}
                  </NavLink>
                ))}
              </div>
              {/* In-page sections */}
              {nav.map(({ href, label }) => {
                const cls =
                  "relative hidden xl:inline whitespace-nowrap px-2 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 after:absolute after:left-2 after:right-2 after:bottom-1 after:h-0.5 after:bg-blue-500 after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200";
                return href.startsWith('#') ? (
                  <a key={href} href={href} className={cls}>{label}</a>
                ) : (
                  <Link key={href} to={href} className={cls}>{label}</Link>
                );
              })}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90 transition-transform"
                aria-label="Toggle theme mode"
              >
                <motion.span key={theme} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="block">
                  {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
                </motion.span>
              </button>
              <Link
                to="/login"
                className="inline-flex shrink-0 items-center whitespace-nowrap h-10 px-4 rounded-xl bg-slate-900 text-slate-50 dark:bg-blue-500 dark:text-slate-900 text-sm font-semibold hover:bg-slate-800 dark:hover:bg-blue-400 active:scale-[0.97] transition"
              >
                Log in
              </Link>
            </nav>
          </div>
        </motion.header>

        <main>{children}</main>

        <GreekKey height={18} className="text-blue-500" />
        <footer className="bg-navy text-slate-300 pb-[env(safe-area-inset-bottom)]">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 flex flex-col gap-6 text-xs text-slate-300">
            <div className="flex flex-wrap justify-center sm:justify-start gap-x-5 gap-y-2 text-sm">
              <Link to="/welcome" className="font-semibold text-white hover:underline">All licenses</Link>
              {visibleLicenses(features).map((l) => (
                <Link key={l.id} to={l.path} className="hover:text-white">
                  {l.brand} · {l.short}
                  {isLicenseOpen(l, features) ? '' : ' (soon)'}
                </Link>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p>&copy; {new Date().getFullYear()} {APP_NAME} by ODC. All rights reserved.</p>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
                <Link to="/sources" className="hover:text-white">Our sources</Link>
                <Link to="/terms" className="hover:text-white">Terms &amp; Conditions</Link>
                <Link to="/privacy" className="hover:text-white">Data Privacy Policy</Link>
              </div>
              <div className="flex items-center gap-2">
                <span>Built by</span>
                <BrandMark height={32} reverse />
              </div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
};
