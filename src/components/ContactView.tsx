import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Video } from 'lucide-react';
import { FIRM_CONTACT, PRACTICE_AREAS } from '../data/firmData';

interface ContactViewProps {
  preselectedService?: string;
}

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  comments: string;
}

export function ContactView({ preselectedService = '' }: ContactViewProps) {
  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: preselectedService,
    comments: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.firstName.trim()) nextErrors.firstName = 'Please enter your first name.';
    if (!form.lastName.trim()) nextErrors.lastName = 'Please enter your last name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      nextErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.service) nextErrors.service = 'Please select a legal service.';
    if (!form.comments.trim()) nextErrors.comments = 'Please briefly describe how we can help.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F8F7F4]">
      {/* Page Header */}
      <section className="bg-[#0D131D] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF63]">
              Contact Us
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
              Get in Touch
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              To contact an experienced family, criminal defence or traffic lawyer, call KF Lawyers
              Australia 24/7 on{' '}
              <a
                href={FIRM_CONTACT.phoneHref}
                className="text-[#D4AF63] font-semibold tabular-nums underline underline-offset-4"
              >
                {FIRM_CONTACT.phoneDisplay}
              </a>{' '}
              or submit your details using the online enquiry form below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Content */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Consultation & Office Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-black/10 rounded-sm p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold text-[#0D131D]">
                  Direct Contact &amp; Consultations
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Contact us now to arrange a consultation over the phone, or video call using
                  Skype, Zoom or FaceTime.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-black/10 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#B88E44] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">24/7 Direct Legal Line</p>
                    <a
                      href={FIRM_CONTACT.phoneHref}
                      className="font-semibold text-[#0D131D] hover:text-[#9C7532] tabular-nums"
                    >
                      {FIRM_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#B88E44] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <a
                      href={`mailto:${FIRM_CONTACT.email}`}
                      className="font-semibold text-[#0D131D] hover:text-[#9C7532]"
                    >
                      {FIRM_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Video className="w-4 h-4 text-[#B88E44] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">Remote Appointments</p>
                    <p className="text-slate-700">Phone, Zoom, Skype, or FaceTime</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-black/10 rounded-sm p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#B88E44] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="space-y-2">
                  <h2 className="font-display text-2xl font-semibold text-[#0D131D]">
                    Head Office &amp; Court Locations
                  </h2>
                  <p className="text-sm font-semibold text-[#0D131D]">
                    {FIRM_CONTACT.headOffice}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {FIRM_CONTACT.headOfficeNote}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-black/10 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9C7532]">
                  NSW Consultation Offices (By Appointment)
                </p>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {FIRM_CONTACT.offices.join(' · ')} — all nearby to local Court Houses. If you
                  prefer, we also offer consultations at your home or any other convenient location.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={FIRM_CONTACT.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-[#0D131D] hover:text-[#9C7532] underline underline-offset-4"
                >
                  Visit Our Facebook Page
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Online Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-black/10 rounded-sm p-6 sm:p-10">
              <div className="space-y-2 pb-6 border-b border-black/10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9C7532]">
                  Send Online Enquiry
                </p>
                <h2 className="font-display text-3xl font-semibold text-[#0D131D]">
                  How Can We Help?
                </h2>
              </div>

              {submitted ? (
                <div
                  role="status"
                  className="mt-8 p-6 sm:p-8 bg-[#F8F7F4] border border-black/10 rounded-sm space-y-4"
                >
                  <div className="flex items-center gap-3 text-emerald-800">
                    <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-semibold text-[#0D131D]">
                      Enquiry Prepared for KF Lawyers Australia
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    Thank you, <span className="font-semibold">{form.firstName}</span>. Your{' '}
                    <span className="font-semibold">{form.service}</span> enquiry details have been
                    validated. For immediate 24/7 assistance or urgent court dates, please call{' '}
                    <a
                      href={FIRM_CONTACT.phoneHref}
                      className="font-semibold text-[#0D131D] underline tabular-nums"
                    >
                      {FIRM_CONTACT.phoneDisplay}
                    </a>{' '}
                    or email{' '}
                    <a
                      href={`mailto:${FIRM_CONTACT.email}?subject=${encodeURIComponent(
                        `Legal Enquiry: ${form.service} - ${form.firstName} ${form.lastName}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.firstName} ${form.lastName}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\n\nDetails:\n${form.comments}`
                      )}`}
                      className="font-semibold text-[#0D131D] underline"
                    >
                      {FIRM_CONTACT.email}
                    </a>
                    .
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${FIRM_CONTACT.email}?subject=${encodeURIComponent(
                        `Legal Enquiry: ${form.service} - ${form.firstName} ${form.lastName}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.firstName} ${form.lastName}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\n\nDetails:\n${form.comments}`
                      )}`}
                      className="px-5 py-2.5 bg-[#0D131D] hover:bg-[#161F2E] text-white text-xs font-semibold rounded-sm transition-colors"
                    >
                      Open in Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          firstName: '',
                          lastName: '',
                          email: '',
                          phone: '',
                          service: '',
                          comments: '',
                        });
                      }}
                      className="px-4 py-2.5 border border-black/15 text-xs font-semibold text-[#0D131D] hover:bg-white rounded-sm transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="first-name"
                        className="block text-xs font-semibold text-[#0D131D] mb-1.5"
                      >
                        First Name <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="first-name"
                        type="text"
                        value={form.firstName}
                        onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-black/15 rounded-sm text-sm text-[#0D131D] focus:outline-none focus:border-[#0D131D]"
                      />
                      {errors.firstName && (
                        <p className="text-xs text-rose-700 mt-1">{errors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="last-name"
                        className="block text-xs font-semibold text-[#0D131D] mb-1.5"
                      >
                        Last Name <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="last-name"
                        type="text"
                        value={form.lastName}
                        onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-black/15 rounded-sm text-sm text-[#0D131D] focus:outline-none focus:border-[#0D131D]"
                      />
                      {errors.lastName && (
                        <p className="text-xs text-rose-700 mt-1">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-[#0D131D] mb-1.5"
                      >
                        Email <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-black/15 rounded-sm text-sm text-[#0D131D] focus:outline-none focus:border-[#0D131D]"
                      />
                      {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-semibold text-[#0D131D] mb-1.5"
                      >
                        Phone <span className="text-rose-700">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-black/15 rounded-sm text-sm text-[#0D131D] focus:outline-none focus:border-[#0D131D] tabular-nums"
                      />
                      {errors.phone && <p className="text-xs text-rose-700 mt-1">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service-select"
                      className="block text-xs font-semibold text-[#0D131D] mb-1.5"
                    >
                      Select a Service <span className="text-rose-700">*</span>
                    </label>
                    <select
                      id="service-select"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-black/15 rounded-sm text-sm text-[#0D131D] focus:outline-none focus:border-[#0D131D]"
                    >
                      <option value="">Select a Service</option>
                      {PRACTICE_AREAS.map((area) => (
                        <option key={area.id} value={area.title}>
                          {area.title}
                        </option>
                      ))}
                      <option value="JustFund Family Law Legal Financing">
                        JustFund Family Law Legal Financing
                      </option>
                      <option value="Other Legal Enquiry">Other Legal Enquiry</option>
                    </select>
                    {errors.service && (
                      <p className="text-xs text-rose-700 mt-1">{errors.service}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="comments"
                      className="block text-xs font-semibold text-[#0D131D] mb-1.5"
                    >
                      Comments <span className="text-rose-700">*</span>
                    </label>
                    <textarea
                      id="comments"
                      rows={5}
                      value={form.comments}
                      onChange={(e) => setForm({ ...form, comments: e.target.value })}
                      placeholder="Briefly outline your matter, upcoming court date (if any), and preferred consultation method..."
                      className="w-full px-3.5 py-2.5 bg-[#F8F7F4] border border-black/15 rounded-sm text-sm text-[#0D131D] focus:outline-none focus:border-[#0D131D]"
                    />
                    {errors.comments && (
                      <p className="text-xs text-rose-700 mt-1">{errors.comments}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 bg-[#0D131D] hover:bg-[#161F2E] text-white text-sm font-semibold tracking-wide rounded-sm transition-colors cursor-pointer"
                    >
                      Submit Now
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
