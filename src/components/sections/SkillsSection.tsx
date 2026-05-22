import { useState } from 'react';
import clsx from 'clsx';
import { skills } from '@/lib/data';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import SectionHeader from '@/components/ui/SectionHeader';
import type { Skill } from '@/types';

type Category = 'all' | 'frontend' | 'backend' | 'tools';

const categories: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Tools & DevOps', value: 'tools' },
];

function SkillBar({ skill, isVisible }: { skill: Skill; isVisible: boolean }) {
  return (
    <div className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-[#f1f5f9]">{skill.name}</span>
        <span className="text-xs text-[#6366f1] font-semibold">{skill.level}%</span>
      </div>
      <div className="h-2 bg-[#0f172a] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#6366f1] to-[#a78bfa] transition-all duration-1000 ease-out"
          style={{ width: isVisible ? `${skill.level}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const { ref, isVisible } = useIntersectionObserver();

  const filtered = activeCategory === 'all'
    ? skills
    : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 px-6 bg-[#1e293b]/50" ref={ref as any}>
      <div className={clsx('max-w-6xl mx-auto section-fade', isVisible && 'visible')}>
        <SectionHeader
          eyebrow="My Skills"
          title="Technologies I Work With"
          subtitle="A curated selection of tools and technologies I've mastered over the years."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setActiveCategory(value)}
              className={clsx(
                'px-5 py-2 rounded-full text-sm font-medium transition-all duration-200',
                activeCategory === value
                  ? 'bg-[#6366f1] text-white shadow-lg shadow-[#6366f1]/30'
                  : 'bg-[#1e293b] border border-[#334155] text-[#94a3b8] hover:border-[#6366f1] hover:text-[#f1f5f9]'
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((skill) => (
            <SkillBar key={skill.name} skill={skill} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
