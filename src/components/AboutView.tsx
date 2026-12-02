import { ArrowRight, Award, Check, Scale } from 'lucide-react';
import {
  AWARD_BADGES,
  FIRM_CONTACT,
  JUSTFUND_COPY,
  KATRINA_BIO_PARAGRAPHS,
  PageId,
  RECOGNITION_HIGHLIGHTS,
} from '../data/firmData';
import { ResilientImage } from './ResilientImage';

interface AboutViewProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
  onOpenFinancing: () => void;
}

export function AboutView({ onNavigate, onOpenFinancing }: AboutViewProps) {
  return (
    <div className="bg-[#F8F7F4]">
      {/* Page Hero */}
      <section className="bg-[#0D131D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
              About Us
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-balance">
              Individualised Justice &amp; Elite Advocacy
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              At KF Lawyers Australia, there is a commitment and dedication to achieving
              individualised justice and the best possible outcomes for clients. Founded by
              experienced legal advocate and Principal Lawyer Katrina Favre, the firm is primarily
              based in Sydney NSW while appearing for clients throughout Australia and overseas.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#D4AF63] hover:bg-[#B88E44] text-[#0D131D] hover:text-white text-sm font-semibold rounded-sm transition-colors cursor-pointer"
              >
                <span>Arrange a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-sm overflow-hidden border border-white/15 aspect-[4/3]">
              <ResilientImage
                src={FIRM_CONTACT.courthousePortrait}
                alt="Katrina Favre outside the Garfield Barwick Commonwealth Law Courts Building"
                className="w-full h-full object-cover"
                fallbackTitle="Garfield Barwick Commonwealth Law Courts"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Team — Principal Lawyer Profile */}
      <section className="py-16 lg:py-20 bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 pb-10 border-b border-black/10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
              Our Team
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D]">
              Principal Leadership
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-5">
              <div className="aspect-[3/4] rounded-sm overflow-hidden border border-black/10 bg-[#ECEAE4]">
                <ResilientImage
                  src={FIRM_CONTACT.womenInLawPortrait}
                  alt="Katrina Favre — Lawyers Weekly Women in Law Awards 2026 Finalist"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Katrina Favre"
                />
              </div>
              <div className="flex items-center justify-between border-t border-black/10 pt-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#0D131D]">
                    {FIRM_CONTACT.principal}
                  </h3>
                  <p className="text-sm text-slate-600">{FIRM_CONTACT.principalTitle}</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider">
                  <a
                    href={FIRM_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0D131D] hover:text-[#9C7532] underline underline-offset-4"
                  >
                    Facebook
                  </a>
                  <a
                    href={FIRM_CONTACT.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0D131D] hover:text-[#9C7532] underline underline-offset-4"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Full Editorial Overview */}
            <div className="lg:col-span-8 space-y-6">
              <h3 className="font-display text-3xl font-semibold text-[#0D131D]">Overview</h3>
              <div className="space-y-5 text-base text-slate-700 leading-[1.75] max-w-[70ch]">
                {KATRINA_BIO_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Accolades Showcase */}
      <section className="py-16 lg:py-20 bg-[#F8F7F4] border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
                National Legal Recognition
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D]">
                Awards, Finalist Honours &amp; Admissions
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
              <Award className="w-4 h-4 text-[#B88E44]" aria-hidden="true" />
              <span>2019 – 2026 Industry Distinctions</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {AWARD_BADGES.slice(1).map((badge) => (
              <div
                key={`${badge.title}-${badge.subtitle}-${badge.year}`}
                className="bg-white border border-black/10 rounded-sm p-4 flex flex-col items-center text-center justify-between gap-3"
              >
                {badge.image && (
                  <div className="w-24 h-24 flex items-center justify-center">
                    <ResilientImage
                      src={badge.image}
                      alt={`${badge.title} ${badge.year}`}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                )}
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0D131D] leading-snug">
                    {badge.title}
                  </p>
                  <p className="text-[11px] text-slate-600 leading-snug">{badge.subtitle}</p>
                  <p className="text-[11px] font-semibold text-[#9C7532] tabular-nums">
                    {badge.year}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white border border-black/10 rounded-sm p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-[#0D131D] mb-5">
              Admissions, Memberships &amp; Honours Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
              {RECOGNITION_HIGHLIGHTS.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#B88E44] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* JustFund Legal Financing */}
      <section className="py-16 lg:py-20 bg-[#ECEAE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-black/10 rounded-sm p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
                <Scale className="w-4 h-4" aria-hidden="true" />
                <span>JustFund Partnership</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D]">
                {JUSTFUND_COPY.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {JUSTFUND_COPY.body}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onOpenFinancing}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0D131D] hover:bg-[#161F2E] text-white text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Learn More About Legal Financing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
