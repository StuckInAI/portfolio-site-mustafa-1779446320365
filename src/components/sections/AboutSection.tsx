import { MapPin, Coffee, Code2, Zap } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import clsx from 'clsx';

const stats = [
  { label: 'Years Experience', value: '6+' },
  { label: 'Projects Delivered', value: '40+' },
  { label: 'Happy Clients', value: '30+' },
  { label: 'GitHub Stars', value: '2.5k' },
];

const highlights = [
  { icon: Code2, text: 'Clean, maintainable code', color: 'text-[#6366f1]' },
  { icon: Zap, text: 'Performance-first mindset', color: 'text-[#f59e0b]' },
  { icon: Coffee, text: 'Coffee-fueled creativity', color: 'text-[#10b981]' },
  { icon: MapPin, text: 'San Francisco, CA', color: 'text-[#f43f5e]' },
];

export default function AboutSection() {
  const { ref, isVisible } = useIntersectionObserver();

  return (
    <section id="about" className="py-24 px-6" ref={ref as any}>
      <div
        className={clsx('max-w-6xl mx-auto section-fade', isVisible && 'visible')}
      >
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <div className="relative">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Main card */}
              <div className="absolute inset-4 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#a78bfa] opacity-20 blur-xl" />
              <div className="relative rounded-2xl bg-[#1e293b] border border-[#334155] overflow-hidden p-8 h-full flex flex-col items-center justify-center">
                {/* Avatar large */}
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#6366f1] to-[#f59e0b] flex items-center justify-center text-5xl font-bold text-white mb-6 glow">
                  AM
                </div>
                <h3 className="text-xl font-bold text-[#f1f5f9] mb-1">Alex Morgan</h3>
                <p className="text-[#94a3b8] text-sm mb-6">Full Stack Developer</p>
                <div className="grid grid-cols-2 gap-3 w-full">
                  {highlights.map(({ icon: Icon, text, color }) => (
                    <div key={text} className="flex items-center gap-2 bg-[#0f172a] rounded-lg px-3 py-2">
                      <Icon size={14} className={color} />
                      <span className="text-xs text-[#94a3b8]">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#6366f1] mb-3">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#f1f5f9] mb-6">
              Turning ideas into{' '}
              <span className="gradient-text">digital reality</span>
            </h2>
            <div className="space-y-4 text-[#94a3b8] leading-relaxed mb-8">
              <p>
                I'm a full-stack developer with over 6 years of experience building scalable web
                applications. I specialize in React, TypeScript, and Node.js — the technologies that
                power modern web experiences.
              </p>
              <p>
                My journey started with a deep curiosity for how things work on the web. Today, I
                bring that same curiosity to every project, whether it's architecting complex
                systems or fine-tuning a UI animation.
              </p>
              <p>
                When I'm not coding, you'll find me contributing to open source, writing technical
                articles, or exploring the latest in AI and machine learning.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ label, value }) => (
                <div key={label} className="bg-[#1e293b] border border-[#334155] rounded-xl p-4">
                  <div className="text-2xl font-bold gradient-text mb-1">{value}</div>
                  <div className="text-xs text-[#64748b]">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
