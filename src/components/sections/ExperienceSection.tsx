import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import clsx from 'clsx';
import { experiences } from '@/lib/data';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';

export default function ExperienceSection() {
  const [active, setActive] = useState(0);
  const { ref, isVisible } = useIntersectionObserver();
  const exp = experiences[active];

  return (
    <section id="experience" className="py-24 px-6 bg-[#1e293b]/50" ref={ref as any}>
      <div className={clsx('max-w-6xl mx-auto section-fade', isVisible && 'visible')}>
        <SectionHeader
          eyebrow="My Journey"
          title="Work Experience"
          subtitle="A timeline of my professional growth and the impactful work I've done."
        />

        <div className="grid md:grid-cols-3 gap-8">
          {/* Tab List */}
          <div className="flex flex-col gap-2">
            {experiences.map((e, i) => (
              <button
                key={e.id}
                onClick={() => setActive(i)}
                className={clsx(
                  'text-left px-5 py-4 rounded-xl border transition-all duration-200',
                  active === i
                    ? 'bg-[#6366f1]/10 border-[#6366f1] text-[#f1f5f9]'
                    : 'bg-[#0f172a] border-[#334155] text-[#94a3b8] hover:border-[#6366f1]/50'
                )}
              >
                <div className="font-semibold text-sm mb-0.5">{e.company}</div>
                <div className="text-xs text-[#64748b]">{e.period}</div>
              </button>
            ))}
          </div>

          {/* Detail Panel */}
          <div className="md:col-span-2 bg-[#0f172a] border border-[#334155] rounded-2xl p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-[#f1f5f9] mb-1">{exp.role}</h3>
              <div className="flex items-center gap-3">
                <span className="text-[#6366f1] font-medium text-sm">{exp.company}</span>
                <span className="text-[#64748b] text-xs">·</span>
                <span className="text-[#64748b] text-xs">{exp.period}</span>
              </div>
            </div>

            <ul className="space-y-4 mb-6">
              {exp.description.map((d, i) => (
                <li key={i} className="flex gap-3 text-[#94a3b8] text-sm leading-relaxed">
                  <CheckCircle size={16} className="text-[#6366f1] shrink-0 mt-0.5" />
                  {d}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-5 border-t border-[#334155]">
              {exp.technologies.map((tech) => (
                <Badge key={tech} variant="outline">{tech}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
