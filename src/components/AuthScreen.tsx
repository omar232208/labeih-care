import { useState } from 'react';
import { useApp } from '@/store';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { Mail, Lock, Eye, EyeOff, Phone, UserIcon, ShieldCheck, Sparkles } from '@/components/Icons';

type Mode = 'login' | 'register';
type ContactMethod = 'email' | 'phone';

export function AuthScreen() {
  const { login, register, loginDemo, navigate } = useApp();
  const [mode, setMode] = useState<Mode>('login');
  const [method, setMethod] = useState<ContactMethod>('email');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      if (mode === 'login') {
        login(email || 'aisha@example.com');
      } else {
        register(name || 'Aisha Mahmoud', email || 'aisha@example.com');
      }
    }, 700);
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-gradient-soft">
      <div className="bg-gradient-mesh px-6 pt-12 pb-8">
        <div className="flex items-center gap-3">
          <Logo size={44} />
          <div>
            <h1 className="text-lg font-extrabold text-ink-900 font-display">Labeih Care</h1>
            <p className="text-xs text-ink-500">Your mind, cared for.</p>
          </div>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-[2rem] px-6 pt-7 pb-8 -mt-2 shadow-float">
        <h2 className="text-2xl font-extrabold text-ink-900 font-display">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h2>
        <p className="text-ink-500 mt-1.5 text-sm">
          {mode === 'login' ? 'Sign in to continue your wellness journey.' : 'Start caring for your mind in minutes.'}
        </p>

        {/* Tabs */}
        <div className="mt-6 grid grid-cols-2 gap-1.5 bg-ink-100 p-1.5 rounded-2xl">
          {(['login', 'register'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`h-10 rounded-xl text-sm font-semibold transition ${mode === m ? 'bg-white text-primary-700 shadow-soft' : 'text-ink-500'}`}
            >
              {m === 'login' ? 'Sign in' : 'Sign up'}
            </button>
          ))}
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3.5">
          {mode === 'register' && (
            <Field icon={<UserIcon className="w-5 h-5" />} label="Full name">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="input-base"
              />
            </Field>
          )}

          {/* Contact method toggle */}
          <div className="flex items-center gap-1.5 bg-ink-100 p-1 rounded-xl">
            <button type="button" onClick={() => setMethod('email')} className={`flex-1 h-8 rounded-lg text-xs font-semibold ${method === 'email' ? 'bg-white text-primary-700 shadow-sm' : 'text-ink-500'}`}>
              Email
            </button>
            <button type="button" onClick={() => setMethod('phone')} className={`flex-1 h-8 rounded-lg text-xs font-semibold ${method === 'phone' ? 'bg-white text-primary-700 shadow-sm' : 'text-ink-500'}`}>
              Phone
            </button>
          </div>

          {method === 'email' ? (
            <Field icon={<Mail className="w-5 h-5" />} label="Email">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="input-base" />
            </Field>
          ) : (
            <Field icon={<Phone className="w-5 h-5" />} label="Phone number">
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+20 100 555 0199" className="input-base" />
            </Field>
          )}

          <Field icon={<Lock className="w-5 h-5" />} label="Password" right={
            <button type="button" onClick={() => setShowPwd(!showPwd)} className="text-ink-400 active:scale-90">
              {showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          }>
            <input type={showPwd ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="input-base" />
          </Field>

          {mode === 'login' && (
            <div className="flex justify-end">
              <button type="button" className="text-sm font-semibold text-primary-600">Forgot password?</button>
            </div>
          )}

          <Button full size="lg" type="submit" loading={loading} className="mt-2">
            {mode === 'login' ? 'Sign in' : 'Create account'}
          </Button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="flex-1 h-px bg-ink-200" />
          <span className="text-xs text-ink-400 font-medium">or</span>
          <div className="flex-1 h-px bg-ink-200" />
        </div>

        <button
          onClick={loginDemo}
          className="w-full h-12 rounded-2xl border-2 border-dashed border-primary-200 bg-primary-50/50 text-primary-700 font-semibold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition"
        >
          <Sparkles className="w-4 h-4" />
          Explore in demo mode
        </button>

        <div className="mt-5 flex items-start gap-2 text-xs text-ink-400 leading-relaxed">
          <ShieldCheck className="w-4 h-4 mt-0.5 text-success-500 shrink-0" />
          <span>Protected with bank-grade encryption. Your conversations are private and confidential.</span>
        </div>
      </div>

      <style>{`
        .input-base {
          width: 100%;
          background: transparent;
          outline: none;
          font-size: 15px;
          font-weight: 500;
          color: #0f172a;
        }
        .input-base::placeholder { color: #94a3b8; font-weight: 400; }
      `}</style>
    </div>
  );
}

function Field({ icon, label, children, right }: { icon: React.ReactNode; label: string; children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-ink-600 ml-1">{label}</span>
      <div className="mt-1.5 flex items-center gap-3 h-12 px-4 rounded-2xl bg-ink-50 border border-ink-200 focus-within:border-primary-400 focus-within:bg-white focus-within:shadow-glow transition">
        <span className="text-ink-400">{icon}</span>
        <div className="flex-1">{children}</div>
        {right}
      </div>
    </label>
  );
}
