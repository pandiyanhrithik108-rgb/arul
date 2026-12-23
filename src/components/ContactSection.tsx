import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

export const ContactSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'draft' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('DevOps / AWS Cloud Opportunity');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const copyValue = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleComposeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      setFormNotice('Please enter a short message before opening your email client.');
      return;
    }
    const bodyText = `Hi Arulnambi,\n\n${message.trim()}${
      senderName.trim() ? `\n\nBest regards,\n${senderName.trim()}` : ''
    }`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoHref;
    setFormNotice('Opening your default email client with your drafted message.');
  };

  const handleCopyDraft = async () => {
    const bodyText = `To: ${PROFILE.email}\nSubject: ${subject}\n\n${
      message.trim() || 'Hello Arulnambi, I would like to connect regarding an AWS DevOps role.'
    }${senderName.trim() ? `\n\n— ${senderName.trim()}` : ''}`;
    try {
      await navigator.clipboard.writeText(bodyText);
      setCopiedField('draft');
      setFormNotice('Message copied to clipboard so you can paste it anywhere.');
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setFormNotice('Could not copy automatically. You can email arulnambi186@gmail.com directly.');
    }
  };

  return (
    <section
      id="contact"
      className="py-24 lg:py-28 border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 5 Columns: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-[#F2B705] tracking-wide">05. Get in Touch</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
              Ready for Junior AWS DevOps & Cloud roles
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#98A2B3]">
              Based in {PROFILE.location} and open to cloud infrastructure, containerization, and
              DevOps engineering opportunities. Reach out directly or download the full resume PDF.
            </p>

            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {/* Email Row */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-[#98A2B3]">Email</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#F4F5F7] hover:text-[#F2B705] transition-colors truncate"
                  >
                    <Mail className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
                    <span className="truncate">{PROFILE.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('email', PROFILE.email)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs text-[#98A2B3] hover:text-[#F4F5F7] hover:border-white/25 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F2B705]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone Row */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-[#98A2B3]">Phone</span>
                  <a
                    href={`tel:+91${PROFILE.phone}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#F4F5F7] hover:text-[#F2B705] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
                    <span>{PROFILE.phoneFormatted}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('phone', PROFILE.phone)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-xs text-[#98A2B3] hover:text-[#F4F5F7] hover:border-white/25 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F2B705]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Row */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-xs font-mono text-[#98A2B3]">LinkedIn</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#F4F5F7] hover:text-[#F2B705] transition-colors truncate"
                  >
                    <span className="truncate">{PROFILE.linkedinLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#F2B705] shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <a
                href={PROFILE.resumePdfSrc}
                download="Arulnambi_M_AWS_DevOps_Engineer_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 bg-[#10141A] text-sm font-medium text-[#F4F5F7] hover:border-[#F2B705] hover:text-[#F2B705] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right 7 Columns: Quick Inquiry Composer */}
          <div className="lg:col-span-7 rounded-2xl bg-[#10141A] border border-white/[0.09] p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-[#F4F5F7]">Send a direct message</h3>
            <p className="mt-1.5 text-sm text-[#98A2B3]">
              Draft an inquiry to launch directly in your email client or copy to clipboard.
            </p>

            <form onSubmit={handleComposeSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-[#98A2B3] mb-2"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter or Hiring Manager"
                    className="w-full rounded-lg bg-[#07090C] border border-white/12 px-4 py-2.5 text-sm text-[#F4F5F7] placeholder:text-[#98A2B3]/50 focus:outline-none focus:border-[#F2B705] transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono text-[#98A2B3] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg bg-[#07090C] border border-white/12 px-4 py-2.5 text-sm text-[#F4F5F7] placeholder:text-[#98A2B3]/50 focus:outline-none focus:border-[#F2B705] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono text-[#98A2B3] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formNotice) setFormNotice(null);
                  }}
                  placeholder="Share role details, interview availability, or cloud project questions..."
                  className="w-full rounded-lg bg-[#07090C] border border-white/12 px-4 py-3 text-sm text-[#F4F5F7] placeholder:text-[#98A2B3]/50 focus:outline-none focus:border-[#F2B705] transition-colors resize-y"
                />
              </div>

              {formNotice && (
                <p className="text-xs text-[#F2B705]" role="status">
                  {formNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F2B705] text-[#07090C] text-sm font-semibold hover:bg-[#FACC15] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/12 text-sm font-medium text-[#E4E7EC] hover:border-white/30 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
                >
                  {copiedField === 'draft' ? (
                    <>
                      <Check className="w-4 h-4 text-[#F2B705]" aria-hidden="true" />
                      <span>Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
