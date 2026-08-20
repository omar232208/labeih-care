import { useState } from 'react';
import { useApp } from '@/store';
import { Button } from '@/components/Button';
import { HeartHandshake, Brain, Sparkles } from '@/components/Icons';

const steps = [
  {
    icon: HeartHandshake,
    title: 'Talk to someone who cares',
    text: 'Connect with licensed therapists who listen without judgment — by video, voice, or chat, whenever you need.',
    color: 'from-primary-400 to-primary-600',
    art: 'therapy',
  },
  {
    icon: Brain,
    title: 'Understand your mind',
    text: 'Track your mood, take science-backed assessments, and see your progress unfold with clear, gentle insights.',
    color: 'from-teal-400 to-teal-600',
    art: 'mind',
  },
  {
    icon: Sparkles,
    title: 'Wellness, every day',
    text: 'Meditations, breathing exercises, articles, and an AI companion — a complete toolkit for your wellbeing.',
    color: 'from-primary-400 to-teal-500',
    art: 'wellness',
  },
];

export function Onboarding() {
  const { navigate, loginDemo } = useApp();
  const [step, setStep] = useState(0);

  const next = () => (step < 2 ? setStep(step + 1) : navigate('auth'));
  const current = steps[step];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-gradient-soft">
      {/* Illustration area */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden px-6 pt-10">
        <div className="absolute inset-0 bg-gradient-mesh opacity-70" />
        <div className="relative w-full max-w-xs">
          <div
            key={step}
            className={`relative aspect-square rounded-[2.5rem] bg-gradient-to-br ${current.color} shadow-float flex items-center justify-center animate-scale-in`}
          >
            {/* Decorative floating shapes */}
            <div className="absolute top-6 right-6 w-10 h-10 rounded-2xl bg-white/20 animate-float" />
            <div className="absolute bottom-8 left-6 w-7 h-7 rounded-full bg-white/20 animate-float" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-4 w-5 h-5 rounded-lg bg-white/20 animate-float" style={{ animationDelay: '0.5s' }} />

            <div className="bg-white/95 rounded-3xl p-7 shadow-xl">
              <current.icon className="w-16 h-16 text-primary-600" strokeWidth={1.8} />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-white rounded-t-[2.5rem] shadow-float px-6 pt-7 pb-8 -mt-6 relative z-10">
        <div className="flex items-center gap-1.5 mb-6">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-7 bg-primary-600' : i < step ? 'w-3 bg-primary-400' : 'w-3 bg-ink-200'}`}
            />
          ))}
        </div>

        <div key={step} className="animate-fade-up">
          <h2 className="text-2xl font-extrabold text-ink-900 font-display leading-tight">{current.title}</h2>
          <p className="text-ink-500 mt-3 text-[15px] leading-relaxed">{current.text}</p>
        </div>

        <div className="mt-7 space-y-3">
          <Button full size="lg" onClick={next}>
            {step < 2 ? 'Continue' : 'Get started'}
          </Button>
          {step === 0 && (
            <button onClick={loginDemo} className="w-full h-12 rounded-2xl text-ink-500 font-semibold text-sm active:opacity-60">
              Explore in demo mode
            </button>
          )}
          {step < 2 && (
            <button onClick={() => navigate('auth')} className="w-full text-center text-sm text-ink-400 font-medium pt-1">
              Skip
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
