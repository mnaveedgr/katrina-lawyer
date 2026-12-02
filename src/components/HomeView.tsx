import { useState } from 'react';
import { ArrowRight, Mail, Phone, Scale } from 'lucide-react';
import {
  AWARD_BADGES,
  FIRM_CONTACT,
  FREQUENT_SERVICES,
  JUSTFUND_COPY,
  PRACTICE_AREAS,
  PageId,
} from '../data/firmData';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
  onOpenFinancing: () => void;
}

type ServiceFilter = 'all' | 'criminal' | 'court' | 'traffic';

export function HomeView({ onNavigate, onOpenFinancing }: HomeViewProps) {
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>('all');

  const filteredFrequent =
    serviceFilter === 'all'
      ? FREQUENT_SERVICES
      : FREQUENT_SERVICES.filter((item) => item.group === serviceFilter);

  return (
    <div>
      {/* 1. Hero Section using uploaded hero_background_image_17168cb8.jpg */}
      <section className="relative bg-[#0D131D] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={FIRM_CONTACT.heroImage}
            alt="Principal Lawyer Katrina Favre outside the law courts"
            className="w-full h-full object-cover object-[68%_22%] sm:object-[62%_20%]"
            fallbackTitle="KF Lawyers Australia"
          />
          {/* Directional architectural scrim for guaranteed 4.5:1+ contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D131D] via-[#0D131D]/85 to-[#0D131D]/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D131D] via-transparent to-[#0D131D]/55"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#D4AF63]">
              Welcome to KF Lawyers Australia
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold leading-[1.06] tracking-tight text-white text-balance">
              Criminal Defence and Family Law Specialists
            </h1>

            <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl">
              Committed to achieving individualised justice and decisive advocacy in NSW Local,
              District, Supreme, and Federal Circuit and Family Courts.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#D4AF63] hover:bg-[#B88E44] text-[#0D131D] hover:text-white font-semibold text-sm rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={FIRM_CONTACT.phoneHref}
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-white hover:text-[#D4AF63] transition-colors whitespace-nowrap shrink-0 tabular-nums underline underline-offset-4 decoration-white/30 hover:decoration-[#D4AF63]"
              >
                <Phone className="w-4 h-4 text-[#D4AF63]" aria-hidden="true" />
                <span>24/7 Urgent Line · {FIRM_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Strip */}
        <div className="relative border-t border-white/10 bg-[#0D131D]/90 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
              <p className="text-xs text-[#D4AF63] font-medium">Head Office</p>
              <p className="text-sm font-medium text-white mt-1">
                Opposite Downing Centre Court, Sydney
              </p>
            </div>
            <div className="py-5 pl-4 lg:px-6">
              <p className="text-xs text-[#D4AF63] font-medium">Court Admissions</p>
              <p className="text-sm font-medium text-white mt-1">
                Supreme Court of NSW &amp; High Court
              </p>
            </div>
            <div className="py-5 pr-4 lg:px-6">
              <p className="text-xs text-[#D4AF63] font-medium">Regional Coverage</p>
              <p className="text-sm font-medium text-white mt-1">
                Sydney, Parramatta, Wollongong, Penrith &amp; Newcastle
              </p>
            </div>
            <div className="py-5 pl-4 lg:px-6 lg:last:pr-0">
              <p className="text-xs text-[#D4AF63] font-medium">Industry Recognition</p>
              <p className="text-sm font-medium text-white mt-1">
                Lawyers Weekly Finalist 2021–2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Practice Areas Asymmetric Grid */}
      <section className="py-16 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
                Areas of Practice
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D] text-balance">
                Focused Representation Across Criminal, Family &amp; Civil Jurisdictions
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D131D] hover:text-[#9C7532] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PRACTICE_AREAS.map((area, index) => {
              const isLarge = index < 2;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => onNavigate('services')}
                  className={`group relative overflow-hidden rounded-sm text-left bg-[#0D131D] border border-black/10 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B88E44] ${
                    isLarge ? 'lg:col-span-2 min-h-[290px]' : 'min-h-[250px]'
                  } ${index === 6 ? 'md:col-span-2 lg:col-span-2' : ''}`}
                >
                  <ResilientImage
                    src={area.image}
                    alt={area.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-[1.03] group-hover:opacity-75 transition-all duration-300"
                    fallbackTitle={area.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D131D] via-[#0D131D]/60 to-[#0D131D]/20"
                  />
                  <div className="relative h-full p-6 flex flex-col justify-end">
                    <span className="text-xs font-medium text-[#D4AF63] mb-1.5">
                      {area.categoryLabel}
                    </span>
                    <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-white">
                      {area.title}
                    </h3>
                    <p className="text-sm text-white/80 mt-2 line-clamp-2 max-w-lg">
                      {area.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Our Frequently Used Services (Editorial Index 01-09) */}
      <section className="py-16 lg:py-24 bg-white border-y border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
                Our Frequently Used Services
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D] text-balance">
                Dedicated Criminal Defence &amp; Court Advocacy
              </h2>
            </div>

            {/* Interactive Filter Control */}
            <div
              role="group"
              aria-label="Filter frequently used services"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE4] rounded-sm self-start lg:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Services' },
                  { id: 'criminal', label: 'Criminal Defence' },
                  { id: 'court', label: 'Bail & Appeals' },
                  { id: 'traffic', label: 'Traffic & Sec 10' },
                ] as { id: ServiceFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setServiceFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    serviceFilter === tab.id
                      ? 'bg-[#0D131D] text-white'
                      : 'text-slate-700 hover:text-[#0D131D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-black/10">
            {filteredFrequent.map((service) => (
              <div
                key={service.number}
                className="p-6 sm:p-8 border-r border-b border-black/10 flex flex-col justify-between bg-white hover:bg-[#F8F7F4] transition-colors duration-150"
              >
                <div className="space-y-3">
                  <span className="font-display text-sm font-semibold text-[#9C7532] tabular-nums">
                    {service.number}.
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#0D131D]">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
                </div>
                <div className="pt-6">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(
                        'contact',
                        service.group === 'traffic' ? 'Traffic Law' : 'Criminal Law'
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D131D] hover:text-[#9C7532] transition-colors cursor-pointer"
                  >
                    <span>Discuss Your Matter</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Principal Lawyer Spotlight & Recognition */}
      <section className="py-16 lg:py-24 bg-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[380px] rounded-sm overflow-hidden border border-black/10 bg-[#ECEAE4]">
                <ResilientImage
                  src={FIRM_CONTACT.headshotPortrait}
                  alt="Katrina Favre, Principal Lawyer at KF Lawyers Australia"
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Katrina Favre — Principal Lawyer"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
                  Principal Lawyer · Sydney &amp; NSW
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D]">
                  Katrina Favre, LLB (Hons)
                </h2>
              </div>

              <p className="text-base text-slate-700 leading-relaxed">
                Admitted in the Supreme Court of NSW and the High Court of Australia, Katrina Favre
                founded KF Lawyers Australia to deliver meticulous preparation and fearless advocacy
                across criminal defence, family law, and care proceedings. Katrina is also a
                Nationally Accredited Mediator and Committee Member of Defence Lawyers NSW.
              </p>

              {/* Credentials / Recognition strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t border-black/10">
                {AWARD_BADGES.slice(1, 7).map((badge) => (
                  <div
                    key={`${badge.title}-${badge.subtitle}`}
                    className="flex items-center gap-3 py-2"
                  >
                    {badge.image && (
                      <ResilientImage
                        src={badge.image}
                        alt={badge.subtitle}
                        className="w-11 h-11 object-contain shrink-0 rounded-sm bg-white p-1 border border-black/10"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0D131D] truncate">
                        {badge.title}
                      </p>
                      <p className="text-[11px] text-slate-600 truncate">
                        {badge.year} · {badge.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0D131D] hover:bg-[#161F2E] text-white text-sm font-semibold rounded-sm transition-colors cursor-pointer"
                >
                  <span>Read Full Profile &amp; Awards</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-slate-600">
                  Member of the Law Society of NSW · Defence Lawyers NSW
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Flexible Legal Financing (JustFund Partnership) */}
      <section className="py-16 lg:py-20 bg-[#ECEAE4] border-y border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-black/10 rounded-sm p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
                <Scale className="w-4 h-4" aria-hidden="true" />
                <span>JustFund Litigation Funding Partnership</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D] text-balance">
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

      {/* 6. Couldn't Find What You Were Looking For? */}
      <section className="py-16 lg:py-20 bg-[#F8F7F4]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
            Tailored Legal Counsel
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D] text-balance">
            Couldn&apos;t Find What You Were Looking For?
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            The services listed are our most common enquiries and areas of expertise. If you are
            looking for assistance outside of these services, or any other area of law, please
            contact us and we will discuss your enquiry further.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-[#0D131D]">
            <a
              href={FIRM_CONTACT.phoneHref}
              className="inline-flex items-center gap-2 hover:text-[#9C7532] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#B88E44]" aria-hidden="true" />
              <span>{FIRM_CONTACT.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="text-black/25">
              ·
            </span>
            <a
              href={`mailto:${FIRM_CONTACT.email}`}
              className="inline-flex items-center gap-2 hover:text-[#9C7532] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#B88E44]" aria-hidden="true" />
              <span>{FIRM_CONTACT.email}</span>
            </a>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D131D] hover:bg-[#161F2E] text-white text-sm font-semibold rounded-sm transition-colors cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
