import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { LocationMap } from './LocationMap';

interface FormState {
  name: string;
  contact: string;
  topic: string;
  message: string;
}

export const ContactSection: React.FC = () => {
  const { location, contact, brand } = siteConfig;

  const [whatsappNoticeOpen, setWhatsappNoticeOpen] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    topic: 'EV Charging & Launch Updates',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const destinationParam = location.configuredCoordinates
    ? `${location.configuredCoordinates.lat},${location.configuredCoordinates.lng}`
    : location.mapSearchQuery;
  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    destinationParam
  )}`;

  const whatsappHref = contact.whatsappNumberE164
    ? `https://wa.me/${contact.whatsappNumberE164}?text=${encodeURIComponent(
        contact.whatsappPrefillMessage
      )}`
    : null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedContact = form.contact.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = trimmedContact.replace(/\D/g, '');
    if (!emailRegex.test(trimmedContact) && phoneDigits.length < 10) {
      setFormError('Please enter a valid email address or 10-digit mobile number.');
      return;
    }

    if (trimmedMessage.length < 6) {
      setFormError('Please share a brief message or inquiry.');
      return;
    }

    setFormError(null);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#08090B] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#A5F500]">
            Location & Contact · {brand.domain}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Find us along NH-40 near Mydukur.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B2B7BF] sm:text-base">
            Connect with the {brand.name} development team for Phase 1 charging
            updates, commercial EV fleet discussions, or hospitality inquiries.
          </p>
        </div>

        {/* Interactive Google Map */}
        <div className="mt-10">
          <LocationMap />
        </div>

        {/* Contact Details + Validated Inquiry Form */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Address & Channels */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#0D0E10] p-7 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Destination Address & Channels
              </h3>

              <dl className="mt-6 space-y-5 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F500]" />
                  <div>
                    <dt className="text-xs text-[#9A9FA6]">Location</dt>
                    <dd className="mt-1 text-white">
                      <span className="font-semibold">{location.venueName}</span>
                      {location.addressLines.map((line) => (
                        <span key={line} className="block text-[#D0D4DA]">
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F500]" />
                  <div>
                    <dt className="text-xs text-[#9A9FA6]">Website</dt>
                    <dd className="mt-1 font-mono text-sm text-white">
                      {brand.domain}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F500]" />
                  <div>
                    <dt className="text-xs text-[#9A9FA6]">Phone</dt>
                    <dd className="mt-1 text-[#D0D4DA]">
                      {contact.phoneHref ? (
                        <a
                          href={contact.phoneHref}
                          className="transition-colors hover:text-[#A5F500]"
                        >
                          {contact.phoneDisplay}
                        </a>
                      ) : (
                        <span>{contact.phoneDisplay}</span>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A5F500]" />
                  <div>
                    <dt className="text-xs text-[#9A9FA6]">Email</dt>
                    <dd className="mt-1 text-[#D0D4DA]">
                      {contact.emailHref ? (
                        <a
                          href={contact.emailHref}
                          className="transition-colors hover:text-[#A5F500]"
                        >
                          {contact.emailDisplay}
                        </a>
                      ) : (
                        <span>{contact.emailDisplay}</span>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Action Buttons: Get Directions + WhatsApp */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#A5F500] px-5 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#B8FF26] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
                >
                  Get Directions
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                {whatsappHref ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#A5F500] hover:text-[#A5F500] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4 text-[#A5F500]" />
                    WhatsApp Us
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setWhatsappNoticeOpen((prev) => !prev)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#A5F500] hover:text-[#A5F500] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#A5F500]" />
                    WhatsApp Contact
                  </button>
                )}
              </div>

              {whatsappNoticeOpen && !whatsappHref && (
                <p className="mt-3 border border-white/10 bg-[#08090B] p-3 text-xs leading-relaxed text-[#B2B7BF]">
                  Official WhatsApp helpline number is being finalized ahead of
                  launch. Site owners can activate direct WhatsApp chat anytime by
                  setting <code className="font-mono text-[#A5F500]">whatsappNumberE164</code>{' '}
                  in <code className="font-mono text-white">src/config/siteConfig.ts</code>.
                </p>
              )}
            </div>

            <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#8C929B]">
              {contact.contactNotice}
            </p>
          </div>

          {/* Pre-Launch Inquiry Form */}
          <div className="border border-white/10 bg-[#0D0E10] p-7 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-white">
              Send a Pre-Launch Inquiry
            </h3>
            <p className="mt-1.5 text-xs text-[#9A9FA6]">
              Register your interest for Phase 1 launch updates, fleet charging,
              or destination inquiries.
            </p>

            {submitted ? (
              <div className="mt-8 border border-[#A5F500]/40 bg-[#08090B] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A5F500]" />
                  <div>
                    <h4 className="font-display text-lg font-semibold text-white">
                      Inquiry Recorded
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#B2B7BF]">
                      Thank you, {form.name}. Your inquiry regarding{' '}
                      <span className="text-white">{form.topic}</span> has been
                      validated. Once official helpline endpoints are connected,
                      the {brand.name} team will reach out to you.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          contact: '',
                          topic: 'EV Charging & Launch Updates',
                          message: '',
                        });
                      }}
                      className="mt-5 inline-flex min-h-[40px] items-center rounded-md border border-white/20 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/45"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#D0D4DA]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="mt-2 w-full rounded-md border border-white/15 bg-[#08090B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E747D] focus:border-[#A5F500] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-xs font-medium text-[#D0D4DA]"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={form.contact}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, contact: e.target.value }))
                      }
                      placeholder="Mobile number or email"
                      className="mt-2 w-full rounded-md border border-white/15 bg-[#08090B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E747D] focus:border-[#A5F500] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[#D0D4DA]"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, topic: e.target.value }))
                    }
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#08090B] px-3.5 py-2.5 text-sm text-white focus:border-[#A5F500] focus:outline-none"
                  >
                    <option value="EV Charging & Launch Updates">
                      EV Charging & Launch Updates
                    </option>
                    <option value="Commercial & Fleet EV Charging">
                      Commercial & Fleet EV Charging
                    </option>
                    <option value="Mydukur Cafe & Veeraiah Hotel">
                      Mydukur Cafe & Veeraiah Hotel
                    </option>
                    <option value="Swimming Pool & Facilities">
                      Swimming Pool & Facilities
                    </option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#D0D4DA]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share your questions or feedback..."
                    className="mt-2 w-full rounded-md border border-white/15 bg-[#08090B] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6E747D] focus:border-[#A5F500] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-amber-300"
                  >
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#A5F500] px-6 py-2.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#B8FF26] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5F500]"
                >
                  <Send className="h-4 w-4" />
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
