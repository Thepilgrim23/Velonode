import clsx from 'clsx';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'neutral' | 'success' | 'accent';
}

export default function Badge({ className, variant = 'neutral', children, ...props }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.32em]',
        variant === 'accent' && 'bg-cyan-400/15 text-cyan-200',
        variant === 'success' && 'bg-green-400/15 text-green-200',
        variant === 'neutral' && 'bg-white/5 text-slate-200',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
