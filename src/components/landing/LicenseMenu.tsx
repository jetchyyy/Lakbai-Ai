import React, { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Moon, Sun } from 'lucide-react';
import { LICENSE_GROUPS, isLicenseOpen, licensesByGroup, visibleLicenses, type License } from '../../data/licenses';
import type { Features } from '../../shared/sync-keys';
import { cn } from '../../lib/utils';
import { EASE } from './tokens';
import type { ShellNavItem } from './LandingShell';

interface Props {
  features: Features;
  /** In-page sections, listed in the panel where the header has no room for them. */
  nav: ShellNavItem[];
  theme: string;
  onToggleTheme: () => void;
  /** Lets the header stay in place while the menu is open. */
  onOpenChange: (open: boolean) => void;
}

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500';

/** Header menu with every license, grouped by field. New licenses only lengthen a column. */
export const LicenseMenu: React.FC<Props> = ({ features, nav, theme, onToggleTheme, onOpenChange }) => {
  const [open, setOpenState] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const { pathname } = useLocation();
  const current = visibleLicenses(features).find((l) => l.path === pathname);

  const setOpen = (next: boolean) => {
    setOpenState(next);
    onOpenChange(next);
  };

  useEffect(() => {
    if (!open) return;
    const close = () => {
      setOpenState(false);
      onOpenChange(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      close();
      button.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onOpenChange]);

  return (
    <div
      ref={root}
      onBlur={(e) => {
        // Tabbing past the last link closes the menu.
        if (open && e.relatedTarget && !root.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={cn(
          'inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-sm font-semibold transition-colors',
          open || current
            ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-50'
            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800',
          focus,
        )}
      >
        <span className={cn(current && 'sm:hidden')}>Licenses</span>
        {current && (
          <span className="hidden sm:inline">
            <span className="sr-only">Licenses, now on </span>
            {current.brand}
          </span>
        )}
        <ChevronDown aria-hidden className={cn('h-4 w-4 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-b border-slate-200 bg-slate-50 shadow-lg dark:border-slate-800 dark:bg-slate-950"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 md:px-6 md:py-7">
              <nav aria-label="Licenses" className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
                {LICENSE_GROUPS.map((group) => {
                  const licenses = licensesByGroup(group.id, features);
                  if (licenses.length === 0) return null;
                  return (
                    <div key={group.id} className="mb-5">
                      <p className="mb-1 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400">{group.label}</p>
                      <ul>
                        {licenses.map((l) => (
                          <li key={l.id}>
                            <LicenseLink license={l} open={isLicenseOpen(l, features)} onNavigate={() => setOpen(false)} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </nav>

              {nav.length > 0 && (
                <nav aria-label="On this page" className="border-t border-slate-200 pt-4 dark:border-slate-800 lg:hidden">
                  <p className="mb-1 px-3 text-xs font-semibold text-slate-500 dark:text-slate-400">On this page</p>
                  <div className="flex flex-wrap">
                    {nav.map(({ href, label }) => (
                      <a
                        key={href}
                        href={href}
                        onClick={() => setOpen(false)}
                        className={cn('inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800', focus)}
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </nav>
              )}

              <button
                type="button"
                onClick={onToggleTheme}
                className={cn('mt-2 inline-flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 sm:hidden', focus)}
              >
                {theme === 'dark' ? <Sun aria-hidden className="h-4 w-4" /> : <Moon aria-hidden className="h-4 w-4" />}
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LicenseLink: React.FC<{ license: License; open: boolean; onNavigate: () => void }> = ({ license, open, onNavigate }) => (
  <NavLink
    to={license.path}
    onClick={onNavigate}
    className={({ isActive }) =>
      cn(
        'flex min-h-11 items-center justify-between gap-3 rounded-xl px-3 py-2 transition-colors',
        isActive ? 'bg-slate-100 dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800/70',
        focus,
      )
    }
  >
    <span className="min-w-0">
      <span className="block text-sm font-semibold text-slate-900 dark:text-slate-50">{license.brand}</span>
      <span className="block text-xs leading-snug text-slate-600 dark:text-slate-400">{license.exam}</span>
    </span>
    {!open && (
      <span className="shrink-0 rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
        Soon
      </span>
    )}
  </NavLink>
);
