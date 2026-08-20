interface LogoProps {
  size?: number;
  className?: string;
  animated?: boolean;
}

export function Logo({ size = 40, className = '', animated = false }: LogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center ${animated ? 'animate-scale-in' : ''} ${className}`}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lc-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1e6df5" />
            <stop offset="1" stopColor="#06c9b0" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="14" fill="url(#lc-grad)" />
        {/* Heart + mind mark */}
        <path
          d="M24 36s-9-5.6-9-12.4c0-3.2 2.4-5.6 5.4-5.6 1.8 0 3.2 1 3.6 2.2.4-1.2 1.8-2.2 3.6-2.2 3 0 5.4 2.4 5.4 5.6C33 30.4 24 36 24 36z"
          fill="white"
          fillOpacity="0.95"
        />
        <circle cx="24" cy="23" r="2.4" fill="#1e6df5" />
      </svg>
    </div>
  );
}

export function LogoMark({ size = 28 }: { size?: number }) {
  return <Logo size={size} />;
}
