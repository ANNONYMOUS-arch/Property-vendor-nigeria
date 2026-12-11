import { useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/business';
import { usePageMeta } from '../hooks/usePageMeta';

const SERVICE_OPTIONS = [
  'General Enquiry',
  'Real Estate — Property Sales & Related Services',
  'Real Estate — Property Appraisal',
  'Real Estate — Project Management',
  'Real Estate — Building Inspection',
  'Real Estate — Property Inspection',
  'Building Materials — Cement',
  'Building Materials — Fibre Cement Ceiling Boards',
  'Building Materials — POP Cement',
  'Building Materials — Iron Rods',
  'Building Materials — Swimming Pools & Related Services',
] as const;

const QUICK_WHATSAPP_TOPICS = [
  { label: 'General Enquiry', message: WHATSAPP_MESSAGES.general },
  { label: 'Property Inspection', message: WHATSAPP_MESSAGES.propertyInspection },
  { label: 'Property Appraisal', message: WHATSAPP_MESSAGES.propertyAppraisal },
  { label: 'Project Management', message: WHATSAPP_MESSAGES.projectManagement },
  { label: 'Building Materials', message: WHATSAPP_MESSAGES.buildingMaterialsGeneral },
] as const;

export function ContactPage() {
  usePageMeta(
    'Contact Us | Property Vendor Nigeria',
    'Contact Property Vendor Nigeria at Nipost, opposite UNIBEN, Benin City 300005, Edo State. Call 0706 481 6581 or send a WhatsApp enquiry.'
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [preparedEnquiry, setPreparedEnquiry] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setCopied(false);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }
    if (!trimmedPhone || trimmedPhone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address or leave the email field blank.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please enter a brief description of your enquiry.');
      return;
    }

    const formatted = [
      `Hello Property Vendor Nigeria,`,
      ``,
      `Name: ${trimmedName}`,
      `Phone: ${trimmedPhone}`,
      trimmedEmail ? `Email: ${trimmedEmail}` : null,
      `Subject: ${service}`,
      ``,
      `Message:`,
      trimmedMessage,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    setPreparedEnquiry(formatted);
  }

  async function handleCopy() {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(preparedEnquiry);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const mailtoHref = preparedEnquiry
    ? `mailto:?subject=${encodeURIComponent(
        `Enquiry for Property Vendor Nigeria — ${service}`
      )}&body=${encodeURIComponent(preparedEnquiry)}`
    : '#';

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#0B1B34] py-14 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#DFB457]">Contact Us</p>
          <h1 className="font-display mt-2 max-w-2xl text-[clamp(2rem,3.5vw,3rem)] leading-[1.15] font-bold tracking-tight text-balance">
            Speak Directly With Property Vendor Nigeria
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Visit our office opposite UNIBEN in Benin City, call us directly, or prepare an enquiry
            below to launch straight into WhatsApp or your email app.
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Info */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-md border border-slate-200 bg-[#F4F6F9] p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold tracking-tight text-[#0B1B34]">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Real Estate Services &amp; Building Materials
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#9D721C]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0B1B34]">Phone &amp; WhatsApp</dt>
                      <dd className="mt-1">
                        <a
                          href={BUSINESS_INFO.phoneHref}
                          className="font-medium tabular-nums text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-[#0B1B34]"
                        >
                          {BUSINESS_INFO.phoneDisplay}
                        </a>
                        <span className="ml-2 text-xs text-slate-500 tabular-nums">
                          ({BUSINESS_INFO.whatsappFormatted})
                        </span>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9D721C]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0B1B34]">Office Address</dt>
                      <dd className="mt-1 leading-relaxed text-slate-600">
                        {BUSINESS_INFO.address}
                      </dd>
                      <a
                        href={BUSINESS_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1B34] underline decoration-[#C69738] underline-offset-4 hover:text-[#1D3A66]"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#9D721C]" aria-hidden="true" />
                    <div>
                      <dt className="font-semibold text-[#0B1B34]">Opening Information</dt>
                      <dd className="mt-1 leading-relaxed text-slate-600">
                        {BUSINESS_INFO.openingHoursNote}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 border-t border-slate-200 pt-5">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded bg-[#0B1B34] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13294B]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#DFB457]" aria-hidden="true" />
                    <span>Direct WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>

              {/* Quick Pre-Filled WhatsApp Topics */}
              <div className="rounded-md border border-slate-200 bg-white p-6">
                <h3 className="font-display text-sm font-bold tracking-tight text-[#0B1B34]">
                  Quick WhatsApp Enquiry Topics
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Opens WhatsApp with a pre-filled message for your selected topic.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {QUICK_WHATSAPP_TOPICS.map((topic) => (
                    <a
                      key={topic.label}
                      href={buildWhatsAppUrl(topic.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-slate-200 bg-[#F4F6F9] px-3 py-1.5 text-xs font-medium text-[#0B1B34] transition-colors hover:border-[#0B1B34] hover:bg-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#9D721C]" aria-hidden="true" />
                      <span>{topic.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Enquiry Message Builder Form */}
            <div className="lg:col-span-7">
              <div className="rounded-md border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold tracking-tight text-[#0B1B34] sm:text-2xl">
                  Prepare an Enquiry Message
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Complete the fields below to format your enquiry. Submitting prepares your message
                  to send directly via WhatsApp or your email app—no data is stored on a server.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0B1B34]"
                      >
                        Full Name <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Osaro Edegbe"
                        className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1B34] placeholder:text-slate-400 focus:border-[#0B1B34] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#0B1B34]"
                      >
                        Phone / WhatsApp Number <span className="text-red-700">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0803 000 0000"
                        className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1B34] tabular-nums placeholder:text-slate-400 focus:border-[#0B1B34] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#0B1B34]"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1B34] placeholder:text-slate-400 focus:border-[#0B1B34] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold text-[#0B1B34]"
                      >
                        Service or Material of Interest
                      </label>
                      <select
                        id="contact-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1B34] focus:border-[#0B1B34] focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0B1B34]"
                    >
                      Enquiry Details <span className="text-red-700">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the property service, inspection location, or building materials you are enquiring about..."
                      className="mt-1.5 w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1B34] placeholder:text-slate-400 focus:border-[#0B1B34] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center rounded bg-[#0B1B34] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#13294B]"
                  >
                    Prepare Enquiry Message
                  </button>
                </form>

                {/* Prepared Enquiry Preview & Dispatch Options */}
                {preparedEnquiry && (
                  <div className="mt-8 rounded-md border border-slate-200 bg-[#F4F6F9] p-6">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="font-display text-sm font-bold text-[#0B1B34]">
                        Your Enquiry Message is Ready
                      </h3>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 rounded border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-[#0B1B34] transition-colors hover:border-[#0B1B34]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy Text</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="mt-3 overflow-x-auto rounded border border-slate-200 bg-white p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-slate-700">
                      {preparedEnquiry}
                    </pre>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <a
                        href={buildWhatsAppUrl(preparedEnquiry)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded bg-[#C69738] px-5 py-2.5 text-sm font-semibold text-[#0B1B34] transition-colors hover:bg-[#DFB457]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>

                      <a
                        href={mailtoHref}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1B34] transition-colors hover:border-[#0B1B34]"
                      >
                        <Mail className="h-4 w-4 text-[#9D721C]" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
