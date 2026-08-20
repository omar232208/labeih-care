import { useState } from 'react';
import { useApp } from '@/store';
import { Avatar, Card, Badge } from '@/components/ui';
import { therapists, adminStats } from '@/data';
import {
  Users, Stethoscope, CalendarCheck, DollarSign, TrendingUp,
  ChevronRight, BarChart3, PieChart, MoreVertical, Search, Bell,
  Star, Video, Phone, MessageCircle, Layers,
} from '@/components/Icons';

type AdminTab = 'overview' | 'users' | 'therapists' | 'appointments' | 'content';

export function AdminScreen() {
  const { navigate } = useApp();
  const [tab, setTab] = useState<AdminTab>('overview');

  return (
    <div className="min-h-[100dvh] bg-ink-50 pb-8">
      {/* Header */}
      <div className="bg-ink-900 px-5 pt-12 pb-5 rounded-b-3xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-ink-400 text-xs font-medium">Labeih Care</p>
            <h1 className="text-white text-xl font-bold font-display">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center relative">
              <Bell className="w-5 h-5 text-white" />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-error-500 rounded-full" />
            </button>
            <button onClick={() => navigate('profile')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 mt-5 overflow-x-auto no-scrollbar">
          {([
            { id: 'overview' as const, label: 'Overview' },
            { id: 'users' as const, label: 'Users' },
            { id: 'therapists' as const, label: 'Therapists' },
            { id: 'appointments' as const, label: 'Sessions' },
            { id: 'content' as const, label: 'Content' },
          ]).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`shrink-0 px-4 h-9 rounded-full text-sm font-semibold transition ${tab === t.id ? 'bg-white text-ink-900' : 'bg-white/10 text-ink-300'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 mt-5">
        {tab === 'overview' && <OverviewTab />}
        {tab === 'users' && <UsersTab />}
        {tab === 'therapists' && <TherapistsTab />}
        {tab === 'appointments' && <AppointmentsTab />}
        {tab === 'content' && <ContentTab />}
      </div>
    </div>
  );
}

function OverviewTab() {
  const { totalUsers, activeTherapists, sessionsThisMonth, revenueThisMonth, userGrowth, sessionsByType, topTherapists } = adminStats;

  return (
    <div className="space-y-4">
      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-3">
        <KpiCard icon={<Users className="w-5 h-5" />} label="Total users" value={totalUsers.toLocaleString()} change="+8.2%" color="from-primary-500 to-primary-700" />
        <KpiCard icon={<Stethoscope className="w-5 h-5" />} label="Therapists" value={activeTherapists.toString()} change="+3.1%" color="from-teal-500 to-teal-700" />
        <KpiCard icon={<CalendarCheck className="w-5 h-5" />} label="Sessions / mo" value={sessionsThisMonth.toLocaleString()} change="+12.4%" color="from-success-500 to-success-700" />
        <KpiCard icon={<DollarSign className="w-5 h-5" />} label="Revenue / mo" value={`$${(revenueThisMonth / 1000).toFixed(0)}k`} change="+18.7%" color="from-warning-500 to-warning-700" />
      </div>

      {/* User growth chart */}
      <Card className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-bold text-ink-900 font-display">User growth</h3>
            <p className="text-xs text-ink-500">Last 12 months</p>
          </div>
          <div className="flex items-center gap-1 text-success-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-bold">+85%</span>
          </div>
        </div>
        <BarChart data={userGrowth} />
        <div className="flex justify-between mt-2">
          <span className="text-[9px] text-ink-400">Jan</span>
          <span className="text-[9px] text-ink-400">Apr</span>
          <span className="text-[9px] text-ink-400">Jul</span>
          <span className="text-[9px] text-ink-400">Oct</span>
          <span className="text-[9px] text-ink-400">Dec</span>
        </div>
      </Card>

      {/* Sessions by type */}
      <Card className="p-5">
        <h3 className="font-bold text-ink-900 font-display mb-4">Sessions by type</h3>
        <div className="space-y-3">
          <TypeBar icon={<Video className="w-4 h-4" />} label="Video" pct={sessionsByType.video} color="bg-primary-500" />
          <TypeBar icon={<Phone className="w-4 h-4" />} label="Voice" pct={sessionsByType.voice} color="bg-teal-500" />
          <TypeBar icon={<MessageCircle className="w-4 h-4" />} label="Chat" pct={sessionsByType.chat} color="bg-success-500" />
        </div>
      </Card>

      {/* Top therapists */}
      <Card className="p-5">
        <h3 className="font-bold text-ink-900 font-display mb-4">Top therapists</h3>
        <div className="space-y-3">
          {topTherapists.map((t, i) => (
            <div key={t.name} className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-lg bg-ink-100 text-ink-600 font-bold text-xs flex items-center justify-center">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-ink-900 text-sm truncate">{t.name}</p>
                <p className="text-xs text-ink-500">{t.sessions} sessions · {t.rating} ★</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function KpiCard({ icon, label, value, change, color }: { icon: React.ReactNode; label: string; value: string; change: string; color: string }) {
  return (
    <Card className="p-4">
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white`}>
        {icon}
      </div>
      <p className="text-2xl font-extrabold text-ink-900 font-display mt-3">{value}</p>
      <div className="flex items-center gap-1.5 mt-0.5">
        <span className="text-[10px] text-ink-400 font-medium">{label}</span>
      </div>
      <span className="inline-block text-[10px] font-bold text-success-600 mt-1">{change}</span>
    </Card>
  );
}

function BarChart({ data }: { data: number[] }) {
  const max = Math.max(...data);
  return (
    <div className="flex items-end justify-between gap-1 h-32">
      {data.map((v, i) => (
        <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-primary-400 to-primary-600" style={{ height: `${(v / max) * 100}%` }} />
      ))}
    </div>
  );
}

function TypeBar({ icon, label, pct, color }: { icon: React.ReactNode; label: string; pct: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-700">{icon} {label}</span>
        <span className="text-xs font-bold text-ink-600">{pct}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-ink-100 overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function UsersTab() {
  const users = [
    { name: 'Aisha Mahmoud', email: 'aisha@example.com', plan: 'Premium', sessions: 14, status: 'Active' },
    { name: 'Omar Saleh', email: 'omar@example.com', plan: 'Plus', sessions: 6, status: 'Active' },
    { name: 'Mona Adel', email: 'mona@example.com', plan: 'Basic', sessions: 1, status: 'Active' },
    { name: 'Khaled Naser', email: 'khaled@example.com', plan: 'Plus', sessions: 9, status: 'Active' },
    { name: 'Sara Tarek', email: 'sara@example.com', plan: 'Unlimited', sessions: 22, status: 'Active' },
    { name: 'Yousef Ali', email: 'yousef@example.com', plan: 'Basic', sessions: 0, status: 'Inactive' },
  ];

  return (
    <div>
      <div className="flex items-center gap-2.5 h-11 px-4 rounded-2xl bg-white border border-ink-200 mb-4">
        <Search className="w-4 h-4 text-ink-400" />
        <input placeholder="Search users..." className="flex-1 bg-transparent outline-none text-sm" />
      </div>
      <div className="space-y-2.5">
        {users.map((u) => (
          <Card key={u.email} className="p-4 flex items-center gap-3">
            <Avatar name={u.name} src="" size={44} />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-ink-900 text-sm truncate">{u.name}</p>
              <p className="text-xs text-ink-500 truncate">{u.email}</p>
              <div className="flex items-center gap-1.5 mt-1">
                <Badge color={u.plan === 'Unlimited' ? 'warning' : u.plan === 'Plus' ? 'primary' : 'neutral'}>{u.plan}</Badge>
                <span className="text-[10px] text-ink-400">{u.sessions} sessions</span>
              </div>
            </div>
            <span className={`w-2 h-2 rounded-full ${u.status === 'Active' ? 'bg-success-500' : 'bg-ink-300'}`} />
          </Card>
        ))}
      </div>
    </div>
  );
}

function TherapistsTab() {
  return (
    <div className="space-y-2.5">
      {therapists.map((t) => (
        <Card key={t.id} className="p-4 flex items-center gap-3">
          <Avatar src={t.avatar} name={t.name} size={48} />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-ink-900 text-sm truncate">{t.name}</p>
            <p className="text-xs text-ink-500 truncate">{t.title}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <Badge color="success">Verified</Badge>
              <span className="text-[10px] text-ink-400">{t.totalSessions.toLocaleString()} sessions · {t.rating} ★</span>
            </div>
          </div>
          <button className="w-9 h-9 rounded-xl bg-ink-100 flex items-center justify-center"><MoreVertical className="w-4 h-4 text-ink-500" /></button>
        </Card>
      ))}
    </div>
  );
}

function AppointmentsTab() {
  const sessions = [
    { therapist: 'Dr. Amira Hassan', user: 'Aisha Mahmoud', type: 'video', date: 'Today 6:30 PM', status: 'upcoming' },
    { therapist: 'Dr. Karim Adel', user: 'Omar Saleh', type: 'voice', date: 'Today 7:00 PM', status: 'upcoming' },
    { therapist: 'Dr. Omar Khalil', user: 'Sara Tarek', type: 'video', date: 'Aug 12', status: 'completed' },
    { therapist: 'Dr. Lina Farouk', user: 'Khaled Naser', type: 'chat', date: 'Aug 11', status: 'completed' },
    { therapist: 'Dr. Sara Mansour', user: 'Mona Adel', type: 'video', date: 'Aug 10', status: 'completed' },
  ];

  return (
    <div className="space-y-2.5">
      {sessions.map((s, i) => (
        <Card key={i} className="p-4">
          <div className="flex items-center justify-between">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink-900 text-sm">{s.therapist}</p>
              <p className="text-xs text-ink-500">with {s.user}</p>
            </div>
            <Badge color={s.status === 'upcoming' ? 'primary' : 'success'}>{s.status}</Badge>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Badge color="neutral">
              {s.type === 'video' && <Video className="w-3 h-3" />}
              {s.type === 'voice' && <Phone className="w-3 h-3" />}
              {s.type === 'chat' && <MessageCircle className="w-3 h-3" />}
              {s.type}
            </Badge>
            <span className="text-xs text-ink-500">{s.date}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

function ContentTab() {
  const content = [
    { title: 'Understanding Anxiety: A Gentle Guide', type: 'Article', views: 12480 },
    { title: 'Guided Meditation for Beginners', type: 'Video', views: 8920 },
    { title: '4-7-8 Breathing for Calm', type: 'Meditation', views: 6410 },
    { title: '21-Day Stress Reset', type: 'Program', views: 3280 },
    { title: 'The Science of Sleep and Mood', type: 'Article', views: 5190 },
  ];

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-ink-500">{content.length} items published</p>
      </div>
      {content.map((c, i) => (
        <Card key={i} className="p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
            <Layers className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-ink-900 text-sm truncate">{c.title}</p>
            <div className="flex items-center gap-2 mt-1">
              <Badge color="neutral">{c.type}</Badge>
              <span className="text-[10px] text-ink-400">{c.views.toLocaleString()} views</span>
            </div>
          </div>
          <button className="w-9 h-9 rounded-xl bg-ink-100 flex items-center justify-center"><MoreVertical className="w-4 h-4 text-ink-500" /></button>
        </Card>
      ))}
    </div>
  );
}
