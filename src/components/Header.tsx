import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { FIRM_CONTACT, PageId } from '../data/firmData';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'services', label: 'Services' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact Us' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0D131D]/95 backdrop-blur-md border-b border-white/10 text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#B88E44] focus:text-white focus:rounded-md focus:text-sm"
      >
        Skip to Main Content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF63] rounded-sm cursor-pointer"
        >
          <ResilientImage
            src={FIRM_CONTACT.logoMark}
            alt="KF Lawyers Australia Emblem"
            className="w-8 h-8 md:w-9 md:h-9 rounded-sm object-cover border border-white/15 shrink-0"
            fallbackTitle="KF"
          />
          <span className="font-display text-lg md:text-xl font-semibold tracking-wide text-white whitespace-nowrap shrink-0">
            KF Lawyers Australia
          </span>
        </button>

        {/* Zone 2: 5 Single-Line Text Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF63] ${
                  isActive
                    ? 'text-[#D4AF63]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#D4AF63] transition-transform duration-150 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={FIRM_CONTACT.phoneHref}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-semibold tracking-wide text-[#0D131D] bg-[#D4AF63] hover:bg-[#B88E44] hover:text-white rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63]"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{FIRM_CONTACT.phoneDisplay}</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-white/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D131D] px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-3 text-sm font-medium rounded-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white/10 text-[#D4AF63]'
                    : 'text-white/85 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 border-t border-white/10">
            <a
              href={FIRM_CONTACT.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#0D131D] bg-[#D4AF63] rounded-sm tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call 24/7 — {FIRM_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
