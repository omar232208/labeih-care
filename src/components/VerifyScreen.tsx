import { useState, useRef } from 'react';
import { useApp } from '@/store';
import { Button } from '@/components/Button';
import { ShieldCheck, CheckCircle2 } from '@/components/Icons';

export function VerifyScreen() {
  const { login, navigate } = useApp();
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [verified, setVerified] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const next = [...code];
    next[i] = v;
    setCode(next);
    if (v && i < 5) inputs.current[i + 1]?.focus();
  };

  const complete = code.every((c) => c !== '');
  const full = code.join('');

  const verify = () => {
    setVerified(true);
    window.setTimeout(() => login('aisha@example.com'), 1100);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-gradient-soft">
      <div className="bg-gradient-mesh px-6 pt-14 pb-10 text-center">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-brand flex items-center justify-center shadow-float animate-scale-in">
          {verified ? (
            <CheckCircle2 className="w-10 h-10 text-white" />
          ) : (
            <ShieldCheck className="w-10 h-10 text-white" />
          )}
        </div>
        <h1 className="text-2xl font-extrabold text-ink-900 font-display mt-5">Verify your account</h1>
        <p className="text-ink-500 mt-2 text-sm max-w-xs mx-auto">
          {verified ? 'All set! Taking you to your dashboard.' : 'We sent a 6-digit code to your email. Enter it below to continue.'}
        </p>
      </div>

      <div className="flex-1 bg-white rounded-t-[2rem] px-6 pt-8 pb-8 -mt-2 shadow-float">
        {!verified && (
          <>
            <div className="flex justify-center gap-2.5">
              {code.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => { inputs.current[i] = el; }}
                  value={d}
                  onChange={(e) => setDigit(i, e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Backspace' && !code[i] && i > 0) inputs.current[i - 1]?.focus(); }}
                  inputMode="numeric"
                  maxLength={1}
                  className={`w-12 h-14 text-center text-xl font-extrabold rounded-2xl border-2 transition ${d ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-ink-200 bg-ink-50 text-ink-800'} focus:outline-none focus:border-primary-500 focus:bg-white focus:shadow-glow`}
                />
              ))}
            </div>

            <div className="mt-6 text-center">
              <p className="text-sm text-ink-500">
                Didn't receive it?{' '}
                <button className="font-semibold text-primary-600">Resend code</button>
              </p>
              <p className="text-xs text-ink-400 mt-2">For this demo, any 6 digits will work.</p>
            </div>

            <Button full size="lg" className="mt-7" disabled={!complete} onClick={verify}>
              Verify & continue
            </Button>

            <button onClick={() => navigate('auth')} className="w-full mt-3 text-sm text-ink-400 font-medium">
              Use a different account
            </button>
          </>
        )}

        {verified && (
          <div className="flex flex-col items-center py-10 animate-fade-up">
            <div className="w-16 h-16 rounded-full bg-success-100 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-success-600" />
            </div>
            <p className="text-lg font-bold text-ink-800 mt-4 font-display">Verified!</p>
            <p className="text-sm text-ink-500 mt-1">Welcome to Labeih Care.</p>
          </div>
        )}
      </div>
    </div>
  );
}
