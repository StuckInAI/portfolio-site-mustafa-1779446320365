import { useState } from 'react';
import { Send, Mail, MapPin, Github, Linkedin } from 'lucide-react';
import clsx from 'clsx';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import SectionHeader from '@/components/ui/SectionHeader';
import type { ContactForm } from '@/types';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export default function ContactSection() {
  const { ref, isVisible } = useIntersectionObserver();
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (e: any) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6" ref={ref as any}>
      <div className={clsx('max-w-6xl mx-auto section-fade', isVisible && 'visible')}>
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Work Together"
          subtitle="I'm always open to discussing new opportunities, collaborations, or just having a chat."
        />

        <div className="grid md:grid-cols-5 gap-12">
          {/* Info */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div>
              <h3 className="text-lg font-bold text-[#f1f5f9] mb-4">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'alex@morgan.dev' },
                  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#6366f1]/10 border border-[#6366f1]/30 flex items-center justify-center">
                      <Icon size={16} className="text-[#6366f1]" />
                    </div>
                    <div>
                      <div className="text-xs text-[#64748b] mb-0.5">{label}</div>
                      <div className="text-sm text-[#f1f5f9]">{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#94a3b8] mb-4">Find me online</h4>
              <div className="flex gap-3">
                {[
                  { icon: Github, label: 'GitHub', href: '#' },
                  { icon: Linkedin, label: 'LinkedIn', href: '#' },
                  { icon: Mail, label: 'Email', href: 'mailto:alex@morgan.dev' },
                ].map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-[#1e293b] border border-[#334155] flex items-center justify-center text-[#94a3b8] hover:text-[#6366f1] hover:border-[#6366f1] transition-all"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bg-[#1e293b] border border-[#334155] rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-[#f1f5f9]">Currently Available</span>
              </div>
              <p className="text-xs text-[#64748b] leading-relaxed">
                I'm open to full-time roles, freelance projects, and interesting collaborations.
                Response time is usually within 24 hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-2">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-4 py-3 text-sm text-[#f1f5f9] placeholder-[#475569] focus:outline-none focus:border-[#6366f1] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#94a3b8] mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-4 py-3 text-sm text-[#f1f5f9] placeholder-[#475569] focus:outline-none focus:border-[#6366f1] transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#94a3b8] mb-2">Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-[#0f172a] border border-[#334155] rounded-xl px-4 py-3 text-sm text-[#f1f5f9] placeholder-[#475569] focus:outline-none focus:border-[#6366f1] transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className={clsx(
                  'w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200',
                  status === 'success'
                    ? 'bg-emerald-500 text-white cursor-not-allowed'
                    : 'bg-[#6366f1] text-white hover:bg-[#4f46e5] shadow-lg shadow-[#6366f1]/30'
                )}
              >
                {status === 'sending' ? (
                  <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                ) : status === 'success' ? (
                  'Message Sent! ✓'
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="text-center text-xs text-emerald-400">
                  Thanks for reaching out! I'll get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
