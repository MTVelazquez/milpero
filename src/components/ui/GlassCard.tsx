import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type GlassVariant = 'default' | 'elevated' | 'accent' | 'warning' | 'dark';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: GlassVariant;
  hoverGlow?: boolean;
  onClick?: () => void;
}

const variantClasses: Record<GlassVariant, string> = {
  default:
    'bg-[rgba(255,253,248,0.6)] backdrop-blur-[24px] border border-[rgba(200,169,110,0.12)] shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.03)]',
  elevated:
    'bg-[rgba(255,255,255,0.75)] backdrop-blur-[24px] border border-[rgba(200,169,110,0.18)] shadow-[0_4px_6px_rgba(0,0,0,0.04),0_16px_48px_rgba(0,0,0,0.06)]',
  accent:
    'bg-[rgba(45,122,63,0.04)] backdrop-blur-[24px] border border-[rgba(45,122,63,0.12)]',
  warning:
    'bg-[rgba(196,69,54,0.04)] backdrop-blur-[24px] border border-[rgba(196,69,54,0.12)]',
  dark:
    'bg-[rgba(0,0,0,0.3)] backdrop-blur-[24px] border border-white/[0.08]',
};

export function GlassCard({
  children,
  className,
  variant = 'default',
  hoverGlow,
  onClick,
}: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'relative rounded-2xl transition-all duration-200',
        variantClasses[variant],
        hoverGlow && 'hover:shadow-[0_4px_12px_rgba(46,125,50,0.1),0_12px_32px_rgba(0,0,0,0.06)]',
        onClick && 'cursor-pointer hover:-translate-y-0.5',
        className,
      )}
    >
      {children}
    </div>
  );
}
