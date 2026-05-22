import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import clsx from 'clsx';
import { projects } from '@/lib/data';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import SectionHeader from '@/components/ui/SectionHeader';
import Badge from '@/components/ui/Badge';

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const { ref, isVisible } = useIntersectionObserver();

  const displayed = showAll ? projects : projects.filter((p) => p.featured);

  return (
    <section id="projects" className="py-24 px-6" ref={ref as any}>
      <div className={clsx('max-w-6xl mx-auto section-fade', isVisible && 'visible')}>
        <SectionHeader
          eyebrow="My Work"
          title="Featured Projects"
          subtitle="A showcase of projects that highlight my technical skills and creative problem-solving."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {displayed.map((project) => (
            <div
              key={project.id}
              className="group bg-[#1e293b] border border-[#334155] rounded-2xl overflow-hidden card-hover"
            >
              {/* Gradient Header */}
              <div className={clsx('h-40 bg-gradient-to-br flex items-center justify-center', project.gradient)}>
                <span className="text-4xl font-extrabold text-white/20 select-none">{project.title[0]}</span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#f1f5f9] mb-2 group-hover:text-[#6366f1] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-[#334155]">
                  <a
                    href={project.liveUrl}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#94a3b8] hover:text-[#6366f1] transition-colors"
                  >
                    <ExternalLink size={13} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#94a3b8] hover:text-[#6366f1] transition-colors"
                  >
                    <Github size={13} />
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3 rounded-xl border border-[#334155] text-[#94a3b8] text-sm font-medium hover:border-[#6366f1] hover:text-[#6366f1] transition-all duration-200"
          >
            {showAll ? 'Show Less' : `View All ${projects.length} Projects`}
          </button>
        </div>
      </div>
    </section>
  );
}
