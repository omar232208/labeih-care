import { useApp } from '@/store';
import { Avatar, Card, Stars, Badge } from '@/components/ui';
import { therapists, dailyQuote, moodQuotes } from '@/data';
import type { MoodLevel } from '@/types';
import {
  Calendar, MessageCircle, ClipboardList, Leaf, Video, Phone, Sparkles,
  Quote, ChevronRight, Bell, Crown, Sun, Cloud, CloudRain, Smile,
} from '@/components/Icons';

const moods: { level: MoodLevel; emoji: string; label: string; color: string }[] = [
  { level: 'great', emoji: '😄', label: 'Great', color: 'bg-success-100 text-success-700' },
  { level: 'good', emoji: '🙂', label: 'Good', color: 'bg-primary-100 text-primary-700' },
  { level: 'okay', emoji: '😐', label: 'Okay', color: 'bg-warning-100 text-warning-700' },
  { level: 'low', emoji: '😔', label: 'Low', color: 'bg-ink-100 text-ink-600' },
  { level: 'rough', emoji: '😢', label: 'Rough', color: 'bg-error-100 text-error-700' },
];

const quickActions = [
  { icon: Calendar, label: 'Book consultation', screen: 'therapists' as const, color: 'from-primary-400 to-primary-600' },
  { icon: MessageCircle, label: 'Chat with therapist', screen: 'chat' as const, color: 'from-teal-400 to-teal-600' },
  { icon: ClipboardList, label: 'Mental tests', screen: 'tests' as const, color: 'from-primary-400 to-teal-500' },
  { icon: Leaf, label: 'Self-care', screen: 'wellness' as const, color: 'from-success-400 to-success-600' },
];

export function HomeScreen() {
  const { user, navigate, selectTherapist, appointments, moodEntries, addMood, showToast, isDemo } = useApp();
  if (!user) return null;

  const upcoming = appointments.filter((a) => a.status === 'upcoming');
  const recommended = therapists.slice(0, 3);
  const firstName = user.name.split(' ')[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const lastMood = moodEntries[0];

  const pickMood = (level: MoodLevel) => {
    addMood({ id: `me${Date.now()}`, level, note: '', date: 'Today' });
    showToast(moodQuotes[level]);
  };

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-teal-600 px-5 pt-12 pb-24 rounded-b-[2.5rem] relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute bottom-10 -left-12 w-40 h-40 bg-teal-300/20 rounded-full blur-3xl" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Avatar src={user.avatar} name={user.name} size={44} ring />
            <div>
              <p className="text-primary-100 text-xs font-medium">{greeting},</p>
              <p className="text-white font-bold text-lg font-display">{firstName} {isDemo && <span className="text-xs align-top">· Demo</span>}</p>
            </div>
          </div>
          <button onClick={() => navigate('settings')} className="relative w-10 h-10 rounded-full bg-white/15 backdrop-blur flex items-center justify-center active:scale-90 transition">
            <Bell className="w-5 h-5 text-white" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-warning-400 rounded-full ring-2 ring-primary-600" />
          </button>
        </div>
      </div>

      {/* Mood check-in card overlapping header */}
      <div className="px-5 -mt-16 relative z-10">
        <Card className="p-5 animate-fade-up">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-bold text-ink-900 font-display">How are you feeling?</h2>
              <p className="text-xs text-ink-500">Check in with yourself today</p>
            </div>
            {lastMood && <span className="text-xs text-ink-400">Last: {lastMood.date}</span>}
          </div>
          <div className="flex justify-between gap-1.5">
            {moods.map((m) => (
              <button
                key={m.level}
                onClick={() => pickMood(m.level)}
                className={`flex flex-col items-center gap-1.5 flex-1 py-2.5 rounded-2xl transition active:scale-95 ${m.color} ${lastMood?.level === m.level ? 'ring-2 ring-offset-1 ring-current' : ''}`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="text-[10px] font-semibold">{m.label}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* Daily quote */}
      <div className="px-5 mt-4">
        <Card className="p-5 bg-gradient-to-br from-primary-50 to-teal-50 border-primary-100 animate-fade-up" >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-soft">
              <Quote className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="text-[13px] font-semibold text-primary-600 uppercase tracking-wider">Daily affirmation</p>
              <p className="text-ink-800 font-medium mt-1.5 leading-relaxed text-[15px]">"{dailyQuote.text}"</p>
              <p className="text-xs text-ink-500 mt-2">— {dailyQuote.author}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="px-5 mt-6">
        <h2 className="font-bold text-ink-900 font-display mb-3">Quick actions</h2>
        <div className="grid grid-cols-4 gap-2.5">
          {quickActions.map((a) => (
            <button
              key={a.label}
              onClick={() => navigate(a.screen)}
              className="flex flex-col items-center gap-2 active:scale-95 transition"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${a.color} flex items-center justify-center shadow-soft`}>
                <a.icon className="w-6 h-6 text-white" strokeWidth={2.2} />
              </div>
              <span className="text-[10px] font-semibold text-ink-600 text-center leading-tight">{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Upcoming appointment */}
      {upcoming.length > 0 && (
        <div className="px-5 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-ink-900 font-display">Upcoming session</h2>
            <button onClick={() => navigate('appointments')} className="text-sm font-semibold text-primary-600">All</button>
          </div>
          <Card className="p-4 overflow-hidden" onClick={() => navigate('consult')}>
            <div className="flex items-center gap-3">
              <Avatar src={upcoming[0].therapistAvatar} name={upcoming[0].therapistName} size={52} />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-ink-900 truncate">{upcoming[0].therapistName}</p>
                <p className="text-xs text-ink-500 truncate">{upcoming[0].topic}</p>
                <div className="flex items-center gap-2 mt-1.5">
                  <Badge color={upcoming[0].type === 'video' ? 'primary' : upcoming[0].type === 'voice' ? 'teal' : 'neutral'}>
                    {upcoming[0].type === 'video' && <Video className="w-3 h-3" />}
                    {upcoming[0].type === 'voice' && <Phone className="w-3 h-3" />}
                    {upcoming[0].type === 'chat' && <MessageCircle className="w-3 h-3" />}
                    {upcoming[0].type}
                  </Badge>
                  <span className="text-xs font-semibold text-ink-600">{upcoming[0].date} · {upcoming[0].time}</span>
                </div>
              </div>
              <div className="bg-primary-50 rounded-xl px-3 py-2 text-center">
                <p className="text-[10px] text-primary-600 font-semibold">STARTS</p>
                <p className="text-xs font-bold text-primary-700">in 2h</p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* AI assistant banner */}
      <div className="px-5 mt-6">
        <button onClick={() => navigate('aiAssistant')} className="w-full text-left active:scale-[0.99] transition">
          <Card className="p-5 bg-gradient-to-r from-primary-600 to-teal-600 border-0 overflow-hidden relative">
            <div className="absolute -right-6 -top-6 w-28 h-28 bg-white/10 rounded-full" />
            <div className="relative flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-bold font-display">Meet your AI companion</p>
                <p className="text-primary-100 text-xs mt-0.5">Always here to listen, 24/7</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/80" />
            </div>
          </Card>
        </button>
      </div>

      {/* Recommended therapists */}
      <div className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-ink-900 font-display">Recommended for you</h2>
          <button onClick={() => navigate('therapists')} className="text-sm font-semibold text-primary-600">See all</button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-5 px-5 pb-1">
          {recommended.map((t) => (
            <button
              key={t.id}
              onClick={() => selectTherapist(t.id)}
              className="shrink-0 w-44 text-left active:scale-[0.98] transition"
            >
              <Card className="p-4 h-full">
                <div className="relative">
                  <Avatar src={t.avatar} name={t.name} size={56} />
                  {t.verified && (
                    <span className="absolute bottom-0 right-0 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="#1e6df5"><path d="M12 2l2.4 1.8 3 .1.9 2.8 2.4 1.8-.9 2.8.9 2.8-2.4 1.8-.9 2.8-3 .1L12 22l-2.4-1.8-3-.1-.9-2.8L3.3 15.5l.9-2.8-.9-2.8 2.4-1.8.9-2.8 3-.1L12 2z" /><path d="M9.5 12l1.8 1.8 3.2-3.2" stroke="#fff" strokeWidth="2" fill="none" /></svg>
                    </span>
                  )}
                </div>
                <p className="font-bold text-ink-900 text-sm mt-3 truncate">{t.name}</p>
                <p className="text-xs text-ink-500 truncate">{t.title}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Stars rating={t.rating} size={12} />
                  <span className="text-xs font-semibold text-ink-700">{t.rating}</span>
                </div>
                <p className="text-xs text-primary-600 font-bold mt-2">${t.pricePerSession}<span className="text-ink-400 font-normal">/session</span></p>
              </Card>
            </button>
          ))}
        </div>
      </div>

      {/* Premium upsell */}
      {!user.isPremium && (
        <div className="px-5 mt-6">
          <button onClick={() => navigate('subscription')} className="w-full text-left active:scale-[0.99]">
            <Card className="p-5 bg-gradient-to-br from-amber-50 to-warning-50 border-warning-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-warning-400 to-warning-600 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-ink-900 font-display">Go Premium</p>
                  <p className="text-xs text-ink-500">Unlimited sessions + AI companion</p>
                </div>
                <ChevronRight className="w-5 h-5 text-ink-400" />
              </div>
            </Card>
          </button>
        </div>
      )}

      {/* Mood trend mini */}
      <div className="px-5 mt-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-ink-900 font-display">Your week</h2>
            <button onClick={() => navigate('progress')} className="text-sm font-semibold text-primary-600">Details</button>
          </div>
          <div className="flex justify-between items-end h-24">
            {moodEntries.slice(0, 7).reverse().map((m, i) => {
              const h = m.level === 'great' ? 88 : m.level === 'good' ? 72 : m.level === 'okay' ? 54 : m.level === 'low' ? 36 : 22;
              const c = m.level === 'great' ? 'from-success-400 to-success-500' : m.level === 'good' ? 'from-primary-400 to-primary-500' : m.level === 'okay' ? 'from-warning-400 to-warning-500' : m.level === 'low' ? 'from-ink-400 to-ink-500' : 'from-error-400 to-error-500';
              return (
                <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                  <div className={`w-full max-w-[28px] rounded-xl bg-gradient-to-t ${c}`} style={{ height: `${h}%` }} />
                  <span className="text-[9px] text-ink-400 font-medium">{m.date.split(' ')[1]}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
