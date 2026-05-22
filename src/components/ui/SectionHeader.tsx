import clsx from 'clsx';

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export default function SectionHeader({ eyebrow, title, subtitle, className }: SectionHeaderProps) {
  return (
    <div className={clsx('text-center mb-16', className)}>
      <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#6366f1] mb-3">
        {eyebrow}
      </span>
      <h2 className="text-3xl md:text-4xl font-bold text-[#f1f5f9] mb-4">{title}</h2>
      {subtitle && (
        <p className="text-[#94a3b8] max-w-xl mx-auto text-base leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
