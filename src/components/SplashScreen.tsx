import { useEffect } from 'react';
import { useApp } from '@/store';
import { Logo } from '@/components/Logo';

export function SplashScreen() {
  const { navigate } = useApp();

  useEffect(() => {
    const t = window.setTimeout(() => navigate('onboarding'), 2600);
    return () => window.clearTimeout(t);
  }, [navigate]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-primary-600 via-primary-700 to-teal-600 overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float" />
      <div className="absolute -bottom-24 -right-16 w-80 h-80 bg-teal-300/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/3 right-10 w-24 h-24 bg-white/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '0.8s' }} />

      <div className="relative flex flex-col items-center">
        {/* Pulse ring behind logo */}
        <div className="relative flex items-center justify-center">
          <span className="absolute w-28 h-28 rounded-full bg-white/20 animate-pulse-ring" />
          <span className="absolute w-28 h-28 rounded-full bg-white/10 animate-pulse-ring" style={{ animationDelay: '0.6s' }} />
          <div className="relative animate-scale-in">
            <div className="bg-white rounded-[28px] p-3.5 shadow-2xl">
              <Logo size={64} />
            </div>
          </div>
        </div>

        <div className="mt-7 text-center animate-fade-up" style={{ animationDelay: '0.4s' }}>
          <h1 className="text-3xl font-extrabold text-white tracking-tight font-display">Labeih Care</h1>
          <p className="text-primary-100 mt-2 text-sm font-medium tracking-wide">Your mind, cared for.</p>
        </div>
      </div>

      {/* Loading dots */}
      <div className="absolute bottom-16 flex items-center gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-2 h-2 rounded-full bg-white/80 animate-bounce"
            style={{ animationDelay: `${i * 0.15}s`, animationDuration: '1.2s' }}
          />
        ))}
      </div>

      <p className="absolute bottom-6 text-xs text-primary-100/70 font-medium">Premium Mental Health Platform</p>
    </div>
  );
}
