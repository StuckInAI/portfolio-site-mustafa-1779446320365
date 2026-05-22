import { ArrowDown, Github, Linkedin, Twitter } from 'lucide-react';

export default function HeroSection() {
  const scrollToAbout = () => {
    const el = document.getElementById('about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#6366f1]/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#f59e0b]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#a78bfa]/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1e293b] border border-[#334155] text-sm text-[#94a3b8] mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for new opportunities
        </div>

        {/* Avatar */}
        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-[#6366f1] to-[#f59e0b] flex items-center justify-center text-3xl font-bold text-white glow">
          AM
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          <span className="text-[#f1f5f9]">Hi, I'm </span>
          <span className="gradient-text">Alex Morgan</span>
        </h1>

        <p className="text-xl md:text-2xl text-[#94a3b8] mb-4 font-medium">
          Full Stack Developer & UI/UX Enthusiast
        </p>

        <p className="text-base md:text-lg text-[#64748b] max-w-2xl mx-auto mb-12 leading-relaxed">
          I craft beautiful, performant web experiences with modern technologies.
          Passionate about clean code, pixel-perfect design, and building products that matter.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button
            onClick={() => {
              const el = document.getElementById('projects');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded-xl bg-[#6366f1] text-white font-semibold hover:bg-[#4f46e5] transition-all duration-200 shadow-lg shadow-[#6366f1]/30 hover:shadow-[#6366f1]/50"
          >
            View My Work
          </button>
          <button
            onClick={() => {
              const el = document.getElementById('contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-8 py-3.5 rounded-xl border border-[#334155] text-[#f1f5f9] font-semibold hover:border-[#6366f1] hover:text-[#6366f1] transition-all duration-200"
          >
            Get In Touch
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6">
          {[
            { icon: Github, label: 'GitHub', href: '#' },
            { icon: Linkedin, label: 'LinkedIn', href: '#' },
            { icon: Twitter, label: 'Twitter', href: '#' },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-10 h-10 rounded-full bg-[#1e293b] border border-[#334155] flex items-center justify-center text-[#94a3b8] hover:text-[#6366f1] hover:border-[#6366f1] transition-all duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#64748b] hover:text-[#6366f1] transition-colors animate-bounce"
      >
        <span className="text-xs font-medium">Scroll Down</span>
        <ArrowDown size={16} />
      </button>
    </section>
  );
}
