import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  badge?: string;
  title: ReactNode;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ badge, title, subtitle, className, align = 'center' }: SectionHeadingProps) {
  return (
    <div className={cn(align === 'center' ? 'text-center' : 'text-left', 'mb-16 md:mb-24', className)}>
      {badge && (
        <p className={cn(
          'text-xs font-sans font-semibold uppercase tracking-[0.15em] text-primary mb-5',
          align === 'center' && 'mx-auto'
        )}>
          {badge}
        </p>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-[clamp(2.5rem,4vw,3.5rem)] tracking-tight text-foreground leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-[1.05rem] md:text-lg text-muted-foreground max-w-2xl mx-auto font-sans leading-[1.8]">{subtitle}</p>
      )}
    </div>
  );
}
