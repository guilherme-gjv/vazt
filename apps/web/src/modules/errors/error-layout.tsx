'use client';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

interface ErrorLayoutProps {
  /** Big status number shown behind the card (e.g. `403`). */
  code?: string | number;
  icon: LucideIcon;
  title: string;
  description: React.ReactNode;
  /** Action buttons. */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Shared visual shell for every error page (401/403/404/500). Keeps the design
 * system (shadcn tokens, Tailwind v4 oklch colors) and a consistent layout:
 * a soft gradient backdrop, a glass card, a lucide icon badge, the big status
 * code, title, muted description and an actions slot.
 */
export function ErrorLayout({
  code,
  icon: Icon,
  title,
  description,
  children,
  className,
}: ErrorLayoutProps) {
  return (
    <div
      className={cn(
        'relative flex h-svh w-full items-center justify-center overflow-hidden p-6',
        className,
      )}
    >
      {/* Soft radial gradient backdrop using theme tokens. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,var(--primary)/8%,transparent_70%)]"
      />

      <div className="relative flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border bg-card/60 p-10 text-center shadow-sm backdrop-blur">
        <div className="bg-muted text-muted-foreground flex size-16 items-center justify-center rounded-2xl">
          <Icon className="size-8" strokeWidth={1.5} aria-hidden />
        </div>

        {code !== undefined && (
          <h1 className="text-foreground/90 text-[5rem] font-bold leading-none tracking-tight">
            {code}
          </h1>
        )}

        <div className="flex flex-col gap-2">
          <span className="text-lg font-medium">{title}</span>
          <p className="text-muted-foreground text-balance text-sm leading-relaxed">
            {description}
          </p>
        </div>

        {children && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
