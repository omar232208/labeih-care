import { useState } from 'react';
import { useApp, getTherapist } from '@/store';
import { therapists, reviews } from '@/data';
import { Avatar, Stars, Badge, Card } from '@/components/ui';
import { Button } from '@/components/Button';
import {
  BadgeCheck as Verify, Clock, Globe, Award, Video, Phone, MessageCircle,
  Star, ChevronRight, Check, Calendar,
} from '@/components/Icons';
import type { ConsultationType } from '@/types';

export function TherapistProfileScreen() {
  const { selectedTherapistId, navigate, favoriteIds, toggleFavorite, addAppointment, showToast } = useApp();
  const therapist = getTherapist(selectedTherapistId, therapists);
  const [tab, setTab] = useState<'about' | 'reviews' | 'schedule'>('about');
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [consultType, setConsultType] = useState<ConsultationType>('video');

  if (!therapist) return null;

  const therapistReviews = reviews.filter((r) => r.therapistId === therapist.id);
  const isFav = favoriteIds.includes(therapist.id);

  const book = () => {
    if (!selectedSlot) {
      showToast('Please choose a time slot');
      return;
    }
    addAppointment({
      id: `a${Date.now()}`,
      therapistId: therapist.id,
      therapistName: therapist.name,
      therapistAvatar: therapist.avatar,
      date: selectedSlot.split(' ')[0] === 'Today' ? 'Today' : selectedSlot.split(' ')[0] === 'Tomorrow' ? 'Tomorrow' : selectedSlot.split(' ')[0],
      time: selectedSlot.split(' ').slice(1).join(' '),
      type: consultType,
      status: 'upcoming',
      topic: 'Initial consultation',
    });
    showToast('Session booked successfully!');
    navigate('appointments');
  };

  return (
    <div className="pb-32">
      {/* Hero header */}
      <div className="relative bg-gradient-to-br from-primary-600 to-teal-600 pt-12 pb-20 rounded-b-[2.5rem] overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-teal-300/20 rounded-full blur-3xl" />
        <div className="relative px-5">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('therapists')} className="w-10 h-10 rounded-full bg-white/15 backdrop-blur flex items-center justify-center active:scale-90">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button
              onClick={() => toggleFavorite(therapist.id)}
              className="w-10 h-10 rounded-full bg-white/15 backdrop-blur flex items-center justify-center active:scale-90"
              aria-label="Favorite"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill={isFav ? '#ef4444' : 'none'} stroke={isFav ? '#ef4444' : 'white'} strokeWidth="2">
                <path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 000-7.8z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Profile card */}
      <div className="px-5 -mt-14 relative z-10">
        <Card className="p-5 animate-fade-up">
          <div className="flex items-start gap-4">
            <div className="relative shrink-0">
              <Avatar src={therapist.avatar} name={therapist.name} size={76} ring />
              {therapist.verified && (
                <span className="absolute -bottom-1 -right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-md">
                  <Verify className="w-5 h-5 text-primary-600" />
                </span>
              )}
            </div>
            <div className="flex-1 pt-1">
              <h1 className="text-lg font-extrabold text-ink-900 font-display">{therapist.name}</h1>
              <p className="text-sm text-ink-500">{therapist.title}</p>
              <div className="flex items-center gap-1.5 mt-2">
                <Stars rating={therapist.rating} size={14} />
                <span className="text-sm font-bold text-ink-800">{therapist.rating}</span>
                <span className="text-xs text-ink-400">({therapist.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <Badge color="success"><Clock className="w-3 h-3" /> {therapist.nextAvailable}</Badge>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-ink-100">
            <Stat icon={<Award className="w-4 h-4" />} value={`${therapist.experienceYears} yrs`} label="Experience" />
            <Stat icon={<Calendar className="w-4 h-4" />} value={`${therapist.totalSessions.toLocaleString()}`} label="Sessions" />
            <Stat icon={<Globe className="w-4 h-4" />} value={therapist.languages.length.toString()} label="Languages" />
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="px-5 mt-6">
        <div className="flex gap-1.5 bg-ink-100 p-1.5 rounded-2xl">
          {(['about', 'reviews', 'schedule'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 h-10 rounded-xl text-sm font-semibold capitalize transition ${tab === t ? 'bg-white text-primary-700 shadow-soft' : 'text-ink-500'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="px-5 mt-5">
        {tab === 'about' && (
          <div className="space-y-5 animate-fade-up">
            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-2 font-display">About</h3>
              <p className="text-sm text-ink-600 leading-relaxed">{therapist.bio}</p>
            </Card>

            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-3 font-display">Specialties</h3>
              <div className="flex flex-wrap gap-2">
                {therapist.specialties.map((s) => (
                  <Badge key={s} color="primary">{s}</Badge>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-3 font-display">Qualifications</h3>
              <div className="space-y-2.5">
                {therapist.qualifications.map((q) => (
                  <div key={q} className="flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-success-100 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-success-600" />
                    </div>
                    <p className="text-sm text-ink-700">{q}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-3 font-display">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {therapist.languages.map((l) => (
                  <Badge key={l} color="teal"><Globe className="w-3 h-3" /> {l}</Badge>
                ))}
              </div>
            </Card>
          </div>
        )}

        {tab === 'reviews' && (
          <div className="space-y-3 animate-fade-up">
            <Card className="p-5">
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-4xl font-extrabold text-ink-900 font-display">{therapist.rating}</p>
                  <Stars rating={therapist.rating} size={14} />
                  <p className="text-xs text-ink-400 mt-1">{therapist.reviewCount} reviews</p>
                </div>
                <div className="flex-1 space-y-1">
                  {[5, 4, 3, 2, 1].map((s) => {
                    const pct = s === 5 ? 82 : s === 4 ? 14 : s === 3 ? 3 : s === 2 ? 1 : 0;
                    return (
                      <div key={s} className="flex items-center gap-2">
                        <span className="text-xs text-ink-500 w-3">{s}</span>
                        <Star className="w-3 h-3 text-warning-400 fill-warning-400" />
                        <div className="flex-1 h-1.5 rounded-full bg-ink-100 overflow-hidden">
                          <div className="h-full bg-warning-400 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-xs text-ink-400 w-8 text-right">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>

            {therapistReviews.map((r) => (
              <Card key={r.id} className="p-5">
                <div className="flex items-center gap-3">
                  <Avatar src={r.avatar} name={r.author} size={40} />
                  <div className="flex-1">
                    <p className="font-semibold text-ink-900 text-sm">{r.author}</p>
                    <p className="text-xs text-ink-400">{r.date}</p>
                  </div>
                  <Stars rating={r.rating} size={12} />
                </div>
                <p className="text-sm text-ink-600 mt-3 leading-relaxed">{r.comment}</p>
              </Card>
            ))}
          </div>
        )}

        {tab === 'schedule' && (
          <div className="space-y-5 animate-fade-up">
            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-1 font-display">Choose consultation type</h3>
              <p className="text-xs text-ink-500 mb-4">Select how you'd like to meet</p>
              <div className="space-y-2">
                {([
                  { type: 'video' as ConsultationType, icon: Video, label: 'Video call', desc: 'Face-to-face, most popular' },
                  { type: 'voice' as ConsultationType, icon: Phone, label: 'Voice call', desc: 'Audio only, more privacy' },
                  { type: 'chat' as ConsultationType, icon: MessageCircle, label: 'Text chat', desc: 'Message-based session' },
                ]).map((c) => (
                  <button
                    key={c.type}
                    onClick={() => setConsultType(c.type)}
                    className={`w-full flex items-center gap-3 p-3.5 rounded-2xl border-2 transition ${consultType === c.type ? 'border-primary-500 bg-primary-50' : 'border-ink-200 bg-white'}`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${consultType === c.type ? 'bg-primary-600 text-white' : 'bg-ink-100 text-ink-500'}`}>
                      <c.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-ink-900 text-sm">{c.label}</p>
                      <p className="text-xs text-ink-500">{c.desc}</p>
                    </div>
                    {consultType === c.type && <Check className="w-5 h-5 text-primary-600" />}
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-5">
              <h3 className="font-bold text-ink-900 mb-1 font-display">Available times</h3>
              <p className="text-xs text-ink-500 mb-4">Pick a slot that works for you</p>
              <div className="grid grid-cols-2 gap-2.5">
                {therapist.availableSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`p-3 rounded-2xl border-2 text-sm font-semibold transition ${selectedSlot === slot ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-ink-200 text-ink-700 hover:border-primary-200'}`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Sticky booking bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-30 px-4 pb-4 pt-3 bg-gradient-to-t from-white via-white/95 to-transparent">
        <div className="bg-white rounded-2xl shadow-float border border-ink-100 p-3 flex items-center gap-3">
          <div className="px-2">
            <p className="text-xs text-ink-400">Session fee</p>
            <p className="text-lg font-extrabold text-primary-700 font-display">${therapist.pricePerSession}</p>
          </div>
          <Button full size="md" onClick={book} disabled={tab !== 'schedule' || !selectedSlot}>
            {tab === 'schedule' && selectedSlot ? `Book ${consultType} session` : 'Go to schedule'}
          </Button>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="w-8 h-8 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center mx-auto mb-1.5">{icon}</div>
      <p className="text-sm font-bold text-ink-900">{value}</p>
      <p className="text-[10px] text-ink-400 font-medium">{label}</p>
    </div>
  );
}
