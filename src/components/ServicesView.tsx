import { useState } from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import {
  FIRM_CONTACT,
  FREQUENT_SERVICES,
  PRACTICE_AREAS,
  PageId,
  PracticeArea,
} from '../data/firmData';
import { ResilientImage } from './ResilientImage';

interface ServicesViewProps {
  onNavigate: (page: PageId, preselectedService?: string) => void;
}

type PracticeCategory = 'all' | PracticeArea['category'];

export function ServicesView({ onNavigate }: ServicesViewProps) {
  const [category, setCategory] = useState<PracticeCategory>('all');

  const filteredAreas =
    category === 'all'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((area) => area.category === category);

  return (
    <div className="bg-[#F8F7F4]">
      {/* Page Header */}
      <section className="bg-[#0D131D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
              Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-balance">
              Specialist Legal Services Across Seven Practice Disciplines
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              From urgent bail applications and serious criminal defence to complex Federal Circuit
              and Family Court litigation, every matter receives meticulous preparation.
            </p>
          </div>
          <a
            href={FIRM_CONTACT.phoneHref}
            className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#D4AF63] hover:bg-[#B88E44] text-[#0D131D] hover:text-white text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>24/7 Advice · {FIRM_CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </section>

      {/* Practice Areas Filter & Detailed Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-black/10">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0D131D]">
              Core Practice Areas
            </h2>
            <div
              role="group"
              aria-label="Filter practice areas"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#ECEAE4] rounded-sm self-start sm:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Practice Areas' },
                  { id: 'criminal-traffic', label: 'Criminal & Traffic' },
                  { id: 'family-care', label: 'Family & Care' },
                  { id: 'civil-advisory', label: 'Civil, Wills & Consultancy' },
                ] as { id: PracticeCategory; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    category === tab.id
                      ? 'bg-[#0D131D] text-white'
                      : 'text-slate-700 hover:text-[#0D131D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredAreas.map((area) => (
              <article
                key={area.id}
                className="bg-white border border-black/10 rounded-sm overflow-hidden flex flex-col"
              >
                <div className="relative h-56 bg-[#0D131D] overflow-hidden">
                  <ResilientImage
                    src={area.image}
                    alt={area.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={area.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0D131D]/90 via-[#0D131D]/30 to-transparent"
                  />
                  <div className="absolute bottom-4 left-6 right-6">
                    <p className="text-xs font-medium text-[#D4AF63]">{area.categoryLabel}</p>
                    <h3 className="font-display text-3xl font-semibold text-white">
                      {area.title}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-5">
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {area.summary}
                    </p>
                    <ul className="space-y-2 border-t border-black/10 pt-4">
                      {area.matters.map((matter) => (
                        <li key={matter} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 text-[#B88E44] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{matter}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-black/10 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', area.title)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D131D] hover:text-[#9C7532] transition-colors cursor-pointer"
                    >
                      <span>Enquire About {area.title}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Used Services Directory */}
      <section className="py-16 lg:py-20 bg-white border-t border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 pb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
              Criminal &amp; Traffic Index
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0D131D]">
              Our Frequently Used Services
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-black/10">
            {FREQUENT_SERVICES.map((item) => (
              <div
                key={item.number}
                className="p-6 sm:p-7 border-r border-b border-black/10 space-y-2.5 bg-white hover:bg-[#F8F7F4] transition-colors"
              >
                <span className="font-display text-sm font-semibold text-[#9C7532] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="font-display text-xl font-semibold text-[#0D131D]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
