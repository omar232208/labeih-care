import type { ReactNode } from 'react';
import { useApp } from '@/store';

export function Header({
  title,
  subtitle,
  right,
  showBack = false,
  transparent = false,
}: {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  showBack?: boolean;
  transparent?: boolean;
}) {
  const { goBack } = useApp();
  return (
    <div className={`flex items-center gap-3 px-5 pt-5 pb-3 ${transparent ? '' : ''}`}>
      {showBack && (
        <button
          onClick={goBack}
          className="w-10 h-10 shrink-0 rounded-full bg-white shadow-soft border border-ink-100 flex items-center justify-center text-ink-700 active:scale-90 transition"
          aria-label="Go back"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
      )}
      <div className="flex-1 min-w-0">
        <h1 className="text-xl font-bold text-ink-900 truncate font-display">{title}</h1>
        {subtitle && <p className="text-sm text-ink-500 truncate">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

export function Card({ children, className = '', onClick }: { children: ReactNode; className?: string; onClick?: () => void }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-3xl shadow-card border border-ink-100/60 ${onClick ? 'cursor-pointer active:scale-[0.99] transition' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function Badge({ children, color = 'primary' }: { children: ReactNode; color?: 'primary' | 'teal' | 'success' | 'warning' | 'error' | 'neutral' }) {
  const colors = {
    primary: 'bg-primary-50 text-primary-700',
    teal: 'bg-teal-50 text-teal-700',
    success: 'bg-success-50 text-success-700',
    warning: 'bg-warning-50 text-warning-700',
    error: 'bg-error-50 text-error-700',
    neutral: 'bg-ink-100 text-ink-600',
  };
  return <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${colors[color]}`}>{children}</span>;
}

export function Avatar({ src, name, size = 48, ring = false }: { src: string; name?: string; size?: number; ring?: boolean }) {
  const initials = name
    ? name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()
    : '';
  return (
    <div
      className={`rounded-full overflow-hidden bg-primary-100 shrink-0 ${ring ? 'ring-3 ring-white shadow-soft' : ''}`}
      style={{ width: size, height: size }}
    >
      {src ? (
        <img src={src} alt={name || 'avatar'} className="w-full h-full object-cover" loading="lazy" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-primary-700 font-bold" style={{ fontSize: size * 0.36 }}>
          {initials}
        </div>
      )}
    </div>
  );
}

export function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="inline-flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(rating) ? '#fbbf24' : '#e2e8f0'}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export function EmptyState({ icon, title, subtitle, action }: { icon: ReactNode; title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center text-primary-400 mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-ink-800 font-display">{title}</h3>
      {subtitle && <p className="text-sm text-ink-500 mt-1 max-w-xs">{subtitle}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div className="flex items-center justify-between mb-3 mt-1">
      <h2 className="text-base font-bold text-ink-900 font-display">{title}</h2>
      {action && (
        <button onClick={onAction} className="text-sm font-semibold text-primary-600 active:opacity-60">
          {action}
        </button>
      )}
    </div>
  );
}

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="fixed left-1/2 -translate-x-1/2 bottom-24 z-50 pointer-events-none">
      <div className="bg-ink-900 text-white text-sm font-medium px-5 py-3 rounded-2xl shadow-float animate-fade-up max-w-[90vw] text-center">
        {toast}
      </div>
    </div>
  );
}
