import clsx from 'clsx';

type BadgeProps = {
  children: React.ReactNode;
  variant?: 'default' | 'outline';
  className?: string;
};

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variant === 'default' && 'bg-[#6366f1]/20 text-[#a78bfa]',
        variant === 'outline' && 'border border-[#6366f1]/40 text-[#a78bfa]',
        className
      )}
    >
      {children}
    </span>
  );
}
