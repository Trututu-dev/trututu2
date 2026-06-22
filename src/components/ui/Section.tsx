import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'default' | 'secondary';
}

export function Section({ children, id, className, background = 'default' }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-24 md:py-32',
        background === 'secondary' ? 'bg-bg-secondary' : 'bg-bg',
        className
      )}
    >
      {children}
    </section>
  );
}

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('max-w-7xl mx-auto px-6', className)}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn('text-center mb-16', className)}>
      {eyebrow && (
        <span className="text-xs tracking-[0.4em] text-white/30 uppercase">{eyebrow}</span>
      )}
      <h2 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">{title}</h2>
      {description && (
        <p className="mt-4 text-white/40 max-w-xl mx-auto leading-relaxed">{description}</p>
      )}
    </div>
  );
}
