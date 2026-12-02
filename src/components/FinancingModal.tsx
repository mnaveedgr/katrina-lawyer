import { useEffect } from 'react';
import { Check, ShieldCheck, X } from 'lucide-react';
import { JUSTFUND_COPY, PageId } from '../data/firmData';

interface FinancingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateContact: (page: PageId, preselectedService?: string) => void;
}

export function FinancingModal({
  isOpen,
  onClose,
  onNavigateContact,
}: FinancingModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D131D]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="financing-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#F8F7F4] text-[#0D131D] border border-black/10 rounded-sm shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0D131D] text-white px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#D4AF63] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-widest text-[#D4AF63]">
                JustFund Partnership
              </p>
              <h3 id="financing-modal-title" className="font-display text-2xl font-semibold">
                {JUSTFUND_COPY.title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal financing details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            {JUSTFUND_COPY.body}
          </p>

          <div className="border-t border-black/10 pt-5 space-y-3">
            <h4 className="font-display text-lg font-semibold text-[#0D131D]">
              How Family Law Litigation Funding Supports Your Matter
            </h4>
            <ul className="space-y-2.5">
              {JUSTFUND_COPY.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#B88E44] mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-black/10">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0D131D] transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateContact('contact', 'Family Law');
              }}
              className="px-5 py-2.5 text-sm font-semibold bg-[#0D131D] hover:bg-[#161F2E] text-white rounded-sm transition-colors cursor-pointer"
            >
              Enquire About JustFund Financing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
