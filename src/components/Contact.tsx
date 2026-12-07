import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Copy, ExternalLink, Instagram } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Video Editing & Post',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const projectOptions = [
    'Video Editing & Post',
    'Social Media Handling',
    'VFX & Compositing',
    'Motion Graphics & Titles',
    '3D Environment & Modeling',
    'UI/UX & Web Design',
    'AR VR Labs',
    'Creative Direction',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (!formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please write a brief note about your project.');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    setTimeout(() => {
      const subject = encodeURIComponent(`Inquiry from ${formData.name}: ${formData.projectType}`);
      const body = encodeURIComponent(
        `Hi Rohan,\n\nName: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nMessage:\n${formData.message}\n\n---\nSent via Portfolio Contact Form`
      );

      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
      setStatus('success');
    }, 600);
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-[#050505] text-white relative overflow-hidden film-grain-dark border-t border-white/15"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Section Index */}
        <div className="flex items-center gap-2.5 text-xs font-mono tracking-widest text-white/60 uppercase mb-6">
          <span className="text-[#F7A928] font-bold tabular-nums">07</span>
          <span className="text-white/30" aria-hidden="true">·</span>
          <span>Start a Project</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: CTA Headline & Direct Contact */}
          <div className="lg:col-span-6 flex flex-col justify-between min-w-0">
            <div>
              <h2
                id="contact-main-heading"
                className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight uppercase leading-[0.95] text-white mb-5 text-balance"
              >
                LET&apos;S
                <br />
                <span className="text-[#F7A928]">CREATE.</span>
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-white/75 font-normal leading-relaxed max-w-lg mb-9">
                Have a film, VFX sequence, motion identity, or web experience in mind? Share your brief and let&apos;s bring it to life.
              </p>

              {/* Direct Email Card */}
              <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 mb-8 max-w-md">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs text-[#F7A928] uppercase font-bold tracking-wider">
                    Direct Email
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1.5 text-xs font-mono text-white/65 hover:text-[#F7A928] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <CheckCircle2 size={13} className="text-[#F7A928]" />
                        <span className="text-[#F7A928]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="font-display font-bold text-base sm:text-lg text-white hover:text-[#F7A928] transition-colors break-all block"
                >
                  {PERSONAL_INFO.email}
                </a>

                <p className="mt-2.5 text-xs font-mono text-white/50">
                  Typical response within 24 hours
                </p>
              </div>

              {/* Social Links */}
              <div className="space-y-3 mb-8">
                <span className="block font-mono text-xs uppercase tracking-wider text-white/50">
                  Connect Online
                </span>
                <div className="grid grid-cols-2 gap-2.5 max-w-md">
                  {PERSONAL_INFO.socials.map((social) => (
                    <a
                      key={social.name}
                      id={`contact-social-${social.name.toLowerCase()}`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-3.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-[#F7A928] hover:bg-white/[0.08] transition-all flex items-center justify-between text-xs font-mono"
                    >
                      <span className="text-white font-medium group-hover:text-[#F7A928] truncate">
                        {social.name}
                      </span>
                      <ExternalLink
                        size={14}
                        className="text-white/40 group-hover:text-[#F7A928] transition-colors shrink-0"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Social Media Handling */}
              <div className="space-y-3">
                <span className="block font-mono text-xs uppercase tracking-wider text-white/50">
                  Social Media Handling
                </span>
                <a
                  id="contact-social-media-handling-beathawks"
                  href="https://www.instagram.com/beathawksofficial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#F7A928] hover:bg-white/[0.07] transition-all max-w-md flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#F7A928]/15 border border-[#F7A928]/30 text-[#F7A928] flex items-center justify-center shrink-0 group-hover:bg-[#F7A928] group-hover:text-black transition-colors">
                      <Instagram size={20} />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] text-[#F7A928] font-semibold">
                        Managed Instagram Handle
                      </span>
                      <span className="block font-display font-bold text-base text-white group-hover:text-[#F7A928] transition-colors truncate mt-0.5">
                        @beathawksofficial
                      </span>
                      <span className="block text-xs text-white/55 truncate mt-0.5">
                        Content direction, reels &amp; page management
                      </span>
                    </div>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-white/10 text-white group-hover:bg-[#F7A928] group-hover:text-black flex items-center justify-center transition-all group-hover:rotate-45 shrink-0">
                    <ArrowUpRight size={16} />
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Project Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="p-6 sm:p-9 rounded-3xl bg-[#0e0e0e] border border-white/15 shadow-2xl relative">
              <div className="flex items-center justify-between gap-2 pb-5 mb-6 border-b border-white/10 font-mono text-xs">
                <span className="text-white font-bold tracking-wider uppercase">
                  Project Inquiry
                </span>
                <span className="text-[#F7A928] uppercase shrink-0">Direct Brief</span>
              </div>

              {status === 'success' ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4 animate-in fade-in">
                  <div className="w-14 h-14 rounded-full bg-[#F7A928] text-black flex items-center justify-center shadow-lg">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white">
                    Message Ready
                  </h3>
                  <p className="text-sm text-white/70 max-w-sm leading-relaxed">
                    Your email client should open with your project brief. You can also write directly to{' '}
                    <span className="text-[#F7A928] break-all">{PERSONAL_INFO.email}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ name: '', email: '', projectType: 'Video Editing & Post', message: '' });
                    }}
                    className="mt-4 px-5 py-2.5 rounded-lg bg-white/10 text-xs font-mono font-bold uppercase tracking-wider text-white hover:bg-white/20 transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-hidden focus:border-[#F7A928] focus:ring-1 focus:ring-[#F7A928] transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alex@studio.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-hidden focus:border-[#F7A928] focus:ring-1 focus:ring-[#F7A928] transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-project-type"
                      className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#161616] border border-white/15 text-white text-sm focus:outline-hidden focus:border-[#F7A928] focus:ring-1 focus:ring-[#F7A928] transition-all cursor-pointer"
                    >
                      {projectOptions.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#161616] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs uppercase tracking-wider text-white/70 mb-2"
                    >
                      Project Brief *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your timeline, deliverables, and visual goals..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-hidden focus:border-[#F7A928] focus:ring-1 focus:ring-[#F7A928] transition-all resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="p-3.5 rounded-xl bg-red-950/60 border border-red-500/50 flex items-center gap-2.5 text-xs text-red-200">
                      <AlertCircle size={16} className="text-red-400 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#F7A928] hover:bg-white text-black font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2.5 shadow-lg disabled:opacity-50 cursor-pointer"
                  >
                    {status === 'loading' ? (
                      <span>Preparing Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <ArrowUpRight size={17} />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] font-mono text-center text-white/40 break-all">
                    Direct inquiry to {PERSONAL_INFO.email}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
