import clsx from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'secondary';
}

export default function Button({ className, variant = 'primary', children, ...props }: ButtonProps) {
  const styles = clsx(
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70',
    variant === 'primary' && 'bg-cyan-400 text-slate-950 shadow-[0_18px_70px_rgba(0,240,255,0.18)] hover:bg-cyan-300',
    variant === 'secondary' && 'border border-white/10 bg-white/5 text-white hover:bg-white/10',
    variant === 'ghost' && 'text-cyan-200 hover:text-white',
    className
  );
  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
