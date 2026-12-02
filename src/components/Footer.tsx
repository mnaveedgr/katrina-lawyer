import { Mail, MapPin, Phone } from 'lucide-react';
import { DISCLAIMER_TEXT, FIRM_CONTACT, PageId } from '../data/firmData';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#0D131D] text-white/85 border-t border-white/10">
      {/* Urgent 24/7 Consultation Strip */}
      <div className="border-b border-white/10 bg-[#161F2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-widest uppercase text-[#D4AF63] mb-1">
              Available 24 Hours / 7 Days
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Call Now for a Free Consultation
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={FIRM_CONTACT.phoneHref}
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#D4AF63] hover:bg-[#B88E44] text-[#0D131D] hover:text-white font-semibold text-sm rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{FIRM_CONTACT.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center px-5 py-3 border border-white/25 hover:border-[#D4AF63] text-white text-sm font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Send Online Enquiry
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <ResilientImage
                src={FIRM_CONTACT.logoMark}
                alt="KF Lawyers Australia"
                className="w-10 h-10 rounded-sm object-cover border border-white/15"
                fallbackTitle="KF"
              />
              <div>
                <span className="font-display text-xl font-semibold text-white block">
                  {FIRM_CONTACT.name}
                </span>
                <span className="text-xs text-white/60">
                  Criminal Defence &amp; Family Law Specialists
                </span>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-md">
              Admitted in the Supreme Court of NSW and the High Court of Australia. Serving clients
              across Sydney, Parramatta, Wollongong, Penrith, Newcastle, and Australia-wide.
            </p>
            <div className="flex items-center gap-5 pt-1 text-sm">
              <a
                href={FIRM_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-[#D4AF63] transition-colors underline underline-offset-4"
              >
                Facebook
              </a>
              <a
                href={FIRM_CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-[#D4AF63] transition-colors underline underline-offset-4"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-lg font-semibold text-white">Practice &amp; Firm</h3>
            <ul className="space-y-2 text-sm text-white/70">
              {(['home', 'about', 'services', 'blog', 'contact'] as PageId[]).map((page) => (
                <li key={page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(page)}
                    className="hover:text-[#D4AF63] transition-colors capitalize cursor-pointer"
                  >
                    {page === 'about'
                      ? 'About Us'
                      : page === 'contact'
                        ? 'Contact Us'
                        : page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-lg font-semibold text-white">Head Office &amp; Direct</h3>
            <div className="space-y-2.5 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF63] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{FIRM_CONTACT.headOffice} (Opposite Downing Centre Court)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF63] shrink-0" aria-hidden="true" />
                <a
                  href={FIRM_CONTACT.phoneHref}
                  className="hover:text-[#D4AF63] transition-colors tabular-nums"
                >
                  {FIRM_CONTACT.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF63] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${FIRM_CONTACT.email}`}
                  className="hover:text-[#D4AF63] transition-colors"
                >
                  {FIRM_CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 space-y-4">
          <p className="text-xs text-white/50 leading-relaxed">{DISCLAIMER_TEXT}</p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/60 pt-2">
            <p>©2026 by KF LAWYERS AUSTRALIA. All rights reserved.</p>
            <p>Sydney · Parramatta · Wollongong · Penrith · Newcastle</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
