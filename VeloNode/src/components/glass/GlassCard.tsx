import clsx from 'clsx';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export default function GlassCard({ children, className, ...props }: GlassCardProps) {
  return (
    <div
      className={clsx(
        'glass-panel glass-border backdrop-blur-xl shadow-soft transition hover:-translate-y-1 hover:ring-1 hover:ring-cyan-200/20',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
