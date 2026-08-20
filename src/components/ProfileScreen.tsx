import { useState } from 'react';
import { useApp } from '@/store';
import { Avatar, Card, Badge } from '@/components/ui';
import { Button } from '@/components/Button';
import { therapists, mentalHealthTests } from '@/data';
import {
  Crown, Calendar, Heart, TrendingUp, Settings, ChevronRight,
  CreditCard, Shield, Bell, HelpCircle, LogOut, UserIcon,
  Lock, Star, Video, Phone, MessageCircle, Award, BookOpen,
} from '@/components/Icons';

export function ProfileScreen() {
  const { user, navigate, logout, isDemo, favoriteIds, appointments, moodEntries, testResults } = useApp();
  if (!user) return null;

  const favTherapists = therapists.filter((t) => favoriteIds.includes(t.id));
  const completedSessions = appointments.filter((a) => a.status === 'completed').length;

  return (
    <div className="pb-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-600 to-teal-600 px-5 pt-12 pb-20 rounded-b-[2.5rem] relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-44 h-44 bg-white/10 rounded-full blur-2xl" />
        <div className="relative flex items-center gap-4">
          <Avatar src={user.avatar} name={user.name} size={72} ring />
          <div className="flex-1 min-w-0">
            <h1 className="text-white text-lg font-bold font-display truncate">{user.name}</h1>
            <p className="text-primary-100 text-xs truncate">{user.email}</p>
            <div className="flex items-center gap-2 mt-1.5">
              {user.isPremium ? (
                <span className="inline-flex items-center gap-1 bg-warning-400/30 backdrop-blur text-warning-100 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  <Crown className="w-3 h-3" /> PREMIUM
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 bg-white/15 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">BASIC</span>
              )}
              {isDemo && <span className="bg-white/15 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">DEMO</span>}
            </div>
          </div>
          <button onClick={() => navigate('settings')} className="w-10 h-10 rounded-full bg-white/15 backdrop-blur flex items-center justify-center active:scale-90">
            <Settings className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 -mt-12 relative z-10">
        <Card className="p-4 grid grid-cols-3 divide-x divide-ink-100">
          <Stat value={completedSessions.toString()} label="Sessions" />
          <Stat value={testResults.length.toString()} label="Tests taken" />
          <Stat value={moodEntries.length.toString()} label="Mood days" />
        </Card>
      </div>

      {/* Subscription card */}
      <div className="px-5 mt-4">
        <button onClick={() => navigate('subscription')} className="w-full text-left active:scale-[0.99]">
          <Card className={`p-4 ${user.isPremium ? 'bg-gradient-to-r from-warning-50 to-warning-100 border-warning-100' : 'bg-gradient-to-r from-primary-50 to-teal-50 border-primary-100'}`}>
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${user.isPremium ? 'bg-gradient-to-br from-warning-400 to-warning-600' : 'bg-gradient-brand'}`}>
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-ink-900 font-display text-sm">{user.isPremium ? 'Premium member' : 'Upgrade to Premium'}</p>
                <p className="text-xs text-ink-500">{user.isPremium ? 'Unlimited access · manage' : 'Unlock everything'}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-ink-400" />
            </div>
          </Card>
        </button>
      </div>

      {/* Menu sections */}
      <div className="px-5 mt-6 space-y-5">
        <MenuSection title="My care">
          <MenuItem icon={<Calendar className="w-5 h-5" />} label="Appointment history" badge={appointments.length.toString()} onClick={() => navigate('appointments')} />
          <MenuItem icon={<Heart className="w-5 h-5" />} label="Favorite therapists" badge={favTherapists.length.toString()} onClick={() => navigate('favorites')} />
          <MenuItem icon={<TrendingUp className="w-5 h-5" />} label="Mental health progress" onClick={() => navigate('progress')} />
          <MenuItem icon={<BookOpen className="w-5 h-5" />} label="Saved articles" onClick={() => navigate('wellness')} />
        </MenuSection>

        <MenuSection title="Account">
          <MenuItem icon={<CreditCard className="w-5 h-5" />} label="Subscription & billing" onClick={() => navigate('subscription')} />
          <MenuItem icon={<Shield className="w-5 h-5" />} label="Privacy controls" onClick={() => navigate('settings')} />
          <MenuItem icon={<Bell className="w-5 h-5" />} label="Notifications" onClick={() => navigate('settings')} />
          <MenuItem icon={<Lock className="w-5 h-5" />} label="Security" onClick={() => navigate('settings')} />
        </MenuSection>

        <MenuSection title="Support">
          <MenuItem icon={<HelpCircle className="w-5 h-5" />} label="Help center" onClick={() => {}} />
          <MenuItem icon={<UserIcon className="w-5 h-5" />} label="Admin dashboard" onClick={() => navigate('admin')} />
        </MenuSection>
      </div>

      <div className="px-5 mt-6">
        <Button full variant="outline" onClick={logout}>
          <LogOut className="w-4 h-4" /> Sign out
        </Button>
        <p className="text-center text-xs text-ink-400 mt-4">Labeih Care · v1.0.0</p>
        <p className="text-center text-xs text-ink-300 mt-1">Member since {user.joinedDate}</p>
      </div>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center px-1">
      <p className="text-xl font-extrabold text-ink-900 font-display">{value}</p>
      <p className="text-[10px] text-ink-400 font-medium mt-0.5">{label}</p>
    </div>
  );
}

function MenuSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-bold text-ink-400 uppercase tracking-wider mb-2 px-1">{title}</h2>
      <Card className="divide-y divide-ink-100 overflow-hidden">
        {children}
      </Card>
    </div>
  );
}

function MenuItem({ icon, label, badge, onClick }: { icon: React.ReactNode; label: string; badge?: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full flex items-center gap-3.5 p-4 active:bg-ink-50 transition">
      <div className="w-9 h-9 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">{icon}</div>
      <span className="flex-1 text-left text-sm font-semibold text-ink-800">{label}</span>
      {badge && <span className="text-xs font-bold text-ink-400 bg-ink-100 px-2 py-0.5 rounded-full">{badge}</span>}
      <ChevronRight className="w-5 h-5 text-ink-300" />
    </button>
  );
}

export function AppointmentsScreen() {
  const { appointments, navigate } = useApp();
  const upcoming = appointments.filter((a) => a.status === 'upcoming');
  const completed = appointments.filter((a) => a.status === 'completed');

  return (
    <div className="pb-4">
      <div className="px-5 pt-12 pb-2 flex items-center gap-3">
        <button onClick={() => navigate('profile')} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <h1 className="text-xl font-bold text-ink-900 font-display">Appointments</h1>
      </div>

      <div className="px-5 mt-4">
        {upcoming.length > 0 && (
          <>
            <h2 className="font-bold text-ink-900 font-display mb-3">Upcoming</h2>
            <div className="space-y-3 mb-6">
              {upcoming.map((a) => (
                <Card key={a.id} className="p-4" onClick={() => navigate('consult')}>
                  <div className="flex items-center gap-3">
                    <Avatar src={a.therapistAvatar} name={a.therapistName} size={52} />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-ink-900 truncate">{a.therapistName}</p>
                      <p className="text-xs text-ink-500 truncate">{a.topic}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        {a.type === 'video' && <Badge color="primary"><Video className="w-3 h-3" /> Video</Badge>}
                        {a.type === 'voice' && <Badge color="teal"><Phone className="w-3 h-3" /> Voice</Badge>}
                        {a.type === 'chat' && <Badge color="neutral"><MessageCircle className="w-3 h-3" /> Chat</Badge>}
                        <span className="text-xs font-semibold text-ink-600">{a.date} · {a.time}</span>
                      </div>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-success-500" />
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        <h2 className="font-bold text-ink-900 font-display mb-3">History</h2>
        <div className="space-y-3">
          {completed.map((a) => (
            <Card key={a.id} className="p-4 opacity-90">
              <div className="flex items-center gap-3">
                <Avatar src={a.therapistAvatar} name={a.therapistName} size={48} />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-ink-900 truncate text-sm">{a.therapistName}</p>
                  <p className="text-xs text-ink-500 truncate">{a.topic}</p>
                  <span className="text-xs text-ink-400">{a.date} · {a.time}</span>
                </div>
                <Badge color="success">Done</Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

export function FavoritesScreen() {
  const { favoriteIds, selectTherapist, navigate } = useApp();
  const favs = therapists.filter((t) => favoriteIds.includes(t.id));

  return (
    <div className="pb-4">
      <div className="px-5 pt-12 pb-2 flex items-center gap-3">
        <button onClick={() => navigate('profile')} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <h1 className="text-xl font-bold text-ink-900 font-display">Favorites</h1>
      </div>

      <div className="px-5 mt-4">
        {favs.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-ink-100 flex items-center justify-center">
              <Heart className="w-7 h-7 text-ink-400" />
            </div>
            <p className="font-bold text-ink-800 mt-4">No favorites yet</p>
            <p className="text-sm text-ink-500 mt-1">Tap the heart on a therapist to save them.</p>
            <Button className="mt-4" onClick={() => navigate('therapists')}>Browse therapists</Button>
          </div>
        ) : (
          <div className="space-y-3">
            {favs.map((t) => (
              <Card key={t.id} className="p-4 flex items-center gap-3.5" onClick={() => selectTherapist(t.id)}>
                <Avatar src={t.avatar} name={t.name} size={56} />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-ink-900 truncate">{t.name}</p>
                  <p className="text-xs text-ink-500 truncate">{t.title}</p>
                  <div className="flex items-center gap-1 mt-1.5">
                    <Star className="w-3 h-3 text-warning-400 fill-warning-400" />
                    <span className="text-xs font-bold text-ink-700">{t.rating}</span>
                    <span className="text-xs text-ink-400">· ${t.pricePerSession}/session</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-ink-300" />
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProgressScreen() {
  const { testResults, moodEntries, navigate } = useApp();
  const tests = mentalHealthTests;

  return (
    <div className="pb-4">
      <div className="px-5 pt-12 pb-2 flex items-center gap-3">
        <button onClick={() => navigate('profile')} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <h1 className="text-xl font-bold text-ink-900 font-display">Your progress</h1>
      </div>

      {/* Mood overview */}
      <div className="px-5 mt-4">
        <Card className="p-5">
          <h2 className="font-bold text-ink-900 font-display mb-1">Mood this week</h2>
          <p className="text-xs text-ink-500 mb-4">Your daily check-ins</p>
          <div className="flex justify-between items-end h-28">
            {moodEntries.slice(0, 7).reverse().map((m, i) => {
              const h = m.level === 'great' ? 90 : m.level === 'good' ? 74 : m.level === 'okay' ? 56 : m.level === 'low' ? 38 : 24;
              const c = m.level === 'great' ? 'from-success-400 to-success-500' : m.level === 'good' ? 'from-primary-400 to-primary-500' : m.level === 'okay' ? 'from-warning-400 to-warning-500' : m.level === 'low' ? 'from-ink-400 to-ink-500' : 'from-error-400 to-error-500';
              return (
                <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                  <div className={`w-full max-w-[30px] rounded-xl bg-gradient-to-t ${c}`} style={{ height: `${h}%` }} />
                  <span className="text-[9px] text-ink-400 font-medium">{m.date.split(' ')[1]}</span>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Test progress */}
      <div className="px-5 mt-4 space-y-4">
        {tests.map((test) => {
          const results = testResults.filter((r) => r.testId === test.id).reverse();
          if (results.length === 0) return null;
          const maxScore = test.scoring.max;
          return (
            <Card key={test.id} className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-ink-900 font-display text-sm">{test.title}</h3>
                <Award className="w-4 h-4 text-primary-500" />
              </div>
              {/* Mini line chart */}
              <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="w-full h-20">
                <defs>
                  <linearGradient id={`g-${test.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={results[0].color} stopOpacity="0.3" />
                    <stop offset="100%" stopColor={results[0].color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                {(() => {
                  const pts = results.map((r, i) => ({ x: (i / (results.length - 1 || 1)) * 100, y: 50 - (r.score / maxScore) * 45, r }));
                  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                  return (
                    <>
                      <path d={`${path} L 100 50 L 0 50 Z`} fill={`url(#g-${test.id})`} />
                      <path d={path} fill="none" stroke={results[0].color} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="1.5" fill={results[0].color} vectorEffect="non-scaling-stroke" />)}
                    </>
                  );
                })()}
              </svg>
              <div className="flex justify-between mt-2">
                {results.map((r, i) => (
                  <span key={i} className="text-[9px] text-ink-400">{r.date}</span>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: results[results.length - 1].color }} />
                <span className="text-xs font-semibold text-ink-700">Latest: {results[results.length - 1].band} ({results[results.length - 1].score}/{maxScore})</span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function SettingsScreen() {
  const { navigate, logout, showToast } = useApp();
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [reminderEnabled, setReminderEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  return (
    <div className="pb-4">
      <div className="px-5 pt-12 pb-2 flex items-center gap-3">
        <button onClick={() => navigate('profile')} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <h1 className="text-xl font-bold text-ink-900 font-display">Settings</h1>
      </div>

      <div className="px-5 mt-4 space-y-5">
        <div>
          <h2 className="text-xs font-bold text-ink-400 uppercase tracking-wider mb-2 px-1">Notifications</h2>
          <Card className="divide-y divide-ink-100 overflow-hidden">
            <ToggleRow label="Push notifications" desc="Session reminders and updates" value={notifEnabled} onChange={setNotifEnabled} />
            <ToggleRow label="Appointment reminders" desc="Get notified before sessions" value={reminderEnabled} onChange={setReminderEnabled} />
          </Card>
        </div>

        <div>
          <h2 className="text-xs font-bold text-ink-400 uppercase tracking-wider mb-2 px-1">Privacy</h2>
          <Card className="divide-y divide-ink-100 overflow-hidden">
            <ToggleRow label="Share analytics" desc="Help improve Labeih Care" value={analyticsEnabled} onChange={setAnalyticsEnabled} />
            <button onClick={() => showToast('Export requested — check your email')} className="w-full flex items-center gap-3.5 p-4 active:bg-ink-50">
              <div className="w-9 h-9 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center"><Shield className="w-5 h-5" /></div>
              <span className="flex-1 text-left text-sm font-semibold text-ink-800">Export my data</span>
              <ChevronRight className="w-5 h-5 text-ink-300" />
            </button>
          </Card>
        </div>

        <div>
          <h2 className="text-xs font-bold text-ink-400 uppercase tracking-wider mb-2 px-1">About</h2>
          <Card className="divide-y divide-ink-100 overflow-hidden">
            <button onClick={() => showToast('Version 1.0.0')} className="w-full flex items-center gap-3.5 p-4 active:bg-ink-50">
              <div className="w-9 h-9 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center"><HelpCircle className="w-5 h-5" /></div>
              <span className="flex-1 text-left text-sm font-semibold text-ink-800">App version</span>
              <span className="text-xs text-ink-400">1.0.0</span>
            </button>
          </Card>
        </div>

        <Button full variant="outline" onClick={logout}>
          <LogOut className="w-4 h-4" /> Sign out
        </Button>
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, value, onChange }: { label: string; desc: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="w-full flex items-center gap-3.5 p-4">
      <div className="flex-1">
        <p className="text-sm font-semibold text-ink-800">{label}</p>
        <p className="text-xs text-ink-500 mt-0.5">{desc}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`w-12 h-7 rounded-full transition relative ${value ? 'bg-primary-600' : 'bg-ink-200'}`}
      >
        <span className={`absolute top-0.5 w-6 h-6 rounded-full bg-white shadow transition-all ${value ? 'left-[26px]' : 'left-0.5'}`} />
      </button>
    </div>
  );
}
