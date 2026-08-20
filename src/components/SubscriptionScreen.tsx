import { useState } from 'react';
import { useApp } from '@/store';
import { Card, Badge } from '@/components/ui';
import { Button } from '@/components/Button';
import { subscriptionPlans } from '@/data';
import { Crown, Check, ChevronLeft, ShieldCheck, CreditCard, Zap } from '@/components/Icons';

export function SubscriptionScreen() {
  const { navigate, upgradePremium, user, showToast } = useApp();
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');
  const [selectedPlan, setSelectedPlan] = useState('plus');
  const [showPayment, setShowPayment] = useState(false);

  const pay = () => {
    setShowPayment(false);
    upgradePremium();
    navigate('profile');
  };

  if (showPayment) {
    return (
      <div className="min-h-[100dvh] bg-gradient-soft pb-8">
        <div className="px-5 pt-12 pb-4">
          <button onClick={() => setShowPayment(false)} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center">
            <ChevronLeft className="w-5 h-5 text-ink-700" />
          </button>
        </div>
        <div className="px-5 mt-4">
          <h1 className="text-2xl font-extrabold text-ink-900 font-display">Complete your payment</h1>
          <p className="text-ink-500 text-sm mt-1">Secure checkout — you're upgrading to {subscriptionPlans.find((p) => p.id === selectedPlan)?.name}.</p>

          {/* Card preview */}
          <div className="mt-6 relative h-48 rounded-3xl bg-gradient-to-br from-primary-600 to-teal-600 p-6 shadow-float overflow-hidden">
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full" />
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20" />
            <div className="relative flex flex-col h-full justify-between">
              <div className="flex items-center justify-between">
                <Crown className="w-7 h-7 text-white" />
                <span className="text-white/80 text-xs font-semibold">LABEIH CARE</span>
              </div>
              <div>
                <p className="text-white/70 text-xs tracking-widest font-mono">•••• •••• •••• 4242</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-white/80 text-xs">AISHA MAHMOUD</span>
                  <span className="text-white/80 text-xs">12/27</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="mt-6 space-y-3.5">
            <FormField label="Cardholder name" placeholder="Aisha Mahmoud" />
            <FormField label="Card number" placeholder="4242 4242 4242 4242" />
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Expiry" placeholder="MM / YY" />
              <FormField label="CVC" placeholder="•••" />
            </div>
          </div>

          {/* Summary */}
          <Card className="p-4 mt-5 bg-primary-50 border-primary-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-600">{subscriptionPlans.find((p) => p.id === selectedPlan)?.name} · {billing}</span>
              <span className="font-bold text-primary-700">
                ${billing === 'monthly' ? subscriptionPlans.find((p) => p.id === selectedPlan)?.priceMonthly : subscriptionPlans.find((p) => p.id === selectedPlan)?.priceYearly}
              </span>
            </div>
          </Card>

          <Button full size="lg" className="mt-6" onClick={pay}>
            <ShieldCheck className="w-5 h-5" /> Pay securely
          </Button>
          <p className="text-xs text-ink-400 text-center mt-3 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> 256-bit encrypted · Cancel anytime
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-gradient-soft pb-8">
      <div className="px-5 pt-12 pb-4">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center">
          <ChevronLeft className="w-5 h-5 text-ink-700" />
        </button>
      </div>

      <div className="px-5 mt-4 text-center">
        <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-br from-warning-400 to-warning-600 flex items-center justify-center shadow-float animate-scale-in">
          <Crown className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-extrabold text-ink-900 font-display mt-4">Upgrade to Premium</h1>
        <p className="text-ink-500 text-sm mt-1.5 max-w-xs mx-auto">Unlock unlimited therapy sessions, AI support, and your full wellness toolkit.</p>
      </div>

      {/* Billing toggle */}
      <div className="px-5 mt-6">
        <div className="flex items-center gap-1.5 bg-ink-100 p-1.5 rounded-2xl">
          {(['monthly', 'yearly'] as const).map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              className={`flex-1 h-10 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-1.5 ${billing === b ? 'bg-white text-primary-700 shadow-soft' : 'text-ink-500'}`}
            >
              {b === 'monthly' ? 'Monthly' : 'Yearly'}
              {b === 'yearly' && <Badge color="success">Save 20%</Badge>}
            </button>
          ))}
        </div>
      </div>

      {/* Plans */}
      <div className="px-5 mt-5 space-y-3">
        {subscriptionPlans.map((plan) => {
          const price = billing === 'monthly' ? plan.priceMonthly : plan.priceYearly;
          const active = selectedPlan === plan.id;
          return (
            <Card
              key={plan.id}
              className={`p-5 border-2 transition cursor-pointer ${active ? 'border-primary-500 bg-primary-50/50' : 'border-ink-100'}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${plan.highlighted ? 'bg-gradient-brand' : 'bg-ink-100'}`}>
                    {plan.id === 'free' ? <Zap className="w-5 h-5 text-ink-600" /> : plan.id === 'plus' ? <Crown className="w-5 h-5 text-white" /> : <ShieldCheck className="w-5 h-5 text-white" />}
                  </div>
                  <div>
                    <p className="font-bold text-ink-900 font-display">{plan.name}</p>
                    <p className="text-xs text-ink-500">{plan.tagline}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-extrabold text-ink-900 font-display">${price}</p>
                  <p className="text-[10px] text-ink-400">/{billing === 'monthly' ? 'month' : 'year'}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                {plan.features.map((f) => (
                  <div key={f} className="flex items-center gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${active ? 'bg-success-100' : 'bg-ink-100'}`}>
                      <Check className={`w-3 h-3 ${active ? 'text-success-600' : 'text-ink-500'}`} />
                    </div>
                    <span className="text-sm text-ink-700">{f}</span>
                  </div>
                ))}
              </div>

              {plan.highlighted && (
                <div className="mt-3">
                  <Badge color="primary"><Crown className="w-3 h-3" /> Most popular</Badge>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      <div className="px-5 mt-6">
        <Button full size="lg" disabled={selectedPlan === 'free'} onClick={() => setShowPayment(true)}>
          <CreditCard className="w-5 h-5" /> {user?.isPremium ? 'Manage subscription' : 'Continue to payment'}
        </Button>
        {user?.isPremium && (
          <p className="text-center text-sm text-success-600 font-semibold mt-3">You're already a Premium member</p>
        )}
      </div>
    </div>
  );
}

function FormField({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-ink-600 ml-1">{label}</span>
      <input
        placeholder={placeholder}
        className="mt-1.5 w-full h-12 px-4 rounded-2xl bg-ink-50 border border-ink-200 outline-none text-[15px] focus:border-primary-400 focus:bg-white transition"
      />
    </label>
  );
}
