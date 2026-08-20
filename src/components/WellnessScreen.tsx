import { useState } from 'react';
import { useApp } from '@/store';
import { Card, Badge } from '@/components/ui';
import { Button } from '@/components/Button';
import { wellnessItems } from '@/data';
import type { WellnessItem } from '@/types';
import {
  BookOpen, PlayCircle, Leaf, Wind, Target, ChevronRight, ChevronLeft,
  Play, Pause, ArrowRight, Clock,
} from '@/components/Icons';

const categories = ['All', 'Article', 'Video', 'Meditation', 'Breathing', 'Program'];

const typeMeta: Record<string, { icon: typeof BookOpen; color: string; label: string }> = {
  article: { icon: BookOpen, color: 'from-primary-400 to-primary-600', label: 'Article' },
  video: { icon: PlayCircle, color: 'from-teal-400 to-teal-600', label: 'Video' },
  meditation: { icon: Leaf, color: 'from-success-400 to-success-600', label: 'Meditation' },
  program: { icon: Target, color: 'from-warning-400 to-warning-600', label: 'Program' },
};

export function WellnessScreen() {
  const { selectWellness, navigate } = useApp();
  const [cat, setCat] = useState('All');

  const filtered = cat === 'All' ? wellnessItems : wellnessItems.filter((w) => {
    if (cat === 'Article') return w.type === 'article';
    if (cat === 'Video') return w.type === 'video';
    if (cat === 'Meditation') return w.type === 'meditation';
    if (cat === 'Breathing') return w.type === 'meditation' && w.category === 'Breathing';
    if (cat === 'Program') return w.type === 'program';
    return true;
  });

  const featured = wellnessItems[2];

  return (
    <div className="pb-4">
      <div className="px-5 pt-12 pb-2">
        <h1 className="text-2xl font-extrabold text-ink-900 font-display">Wellness library</h1>
        <p className="text-ink-500 text-sm mt-1">Articles, meditations, and programs for everyday wellbeing.</p>
      </div>

      {/* Featured */}
      <div className="px-5 mt-5">
        <button onClick={() => selectWellness(featured.id)} className="w-full text-left active:scale-[0.99] transition">
          <div className="relative rounded-3xl overflow-hidden shadow-float h-52">
            <img src={featured.cover} alt={featured.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/30 to-transparent" />
            <div className="absolute top-4 left-4">
              <Badge color="teal"><PlayCircle className="w-3 h-3" /> Featured</Badge>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white text-xs font-semibold uppercase tracking-wide">{featured.category} · {featured.duration}</p>
              <h2 className="text-white text-lg font-bold font-display mt-1 leading-tight">{featured.title}</h2>
            </div>
            <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg active:scale-90">
              <Play className="w-5 h-5 text-primary-600 ml-0.5" />
            </div>
          </div>
        </button>
      </div>

      {/* Breathing shortcut */}
      <div className="px-5 mt-4">
        <button onClick={() => navigate('breathing')} className="w-full text-left active:scale-[0.99] transition">
          <Card className="p-4 bg-gradient-to-r from-teal-500 to-primary-500 border-0 overflow-hidden relative">
            <div className="absolute -right-4 -top-4 w-20 h-20 bg-white/10 rounded-full" />
            <div className="relative flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-white font-bold font-display">Breathing exercise</p>
                <p className="text-teal-50 text-xs mt-0.5">Calm down in 60 seconds</p>
              </div>
              <ChevronRight className="w-5 h-5 text-white/80" />
            </div>
          </Card>
        </button>
      </div>

      {/* Category chips */}
      <div className="px-5 mt-6 flex gap-2 overflow-x-auto no-scrollbar">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`shrink-0 px-4 h-9 rounded-full text-sm font-semibold transition ${cat === c ? 'bg-primary-600 text-white' : 'bg-ink-100 text-ink-600'}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="px-5 mt-4 space-y-3">
        {filtered.map((w) => {
          const meta = typeMeta[w.type] || typeMeta.article;
          const Icon = meta.icon;
          return (
            <Card key={w.id} className="p-3.5 flex gap-3.5" onClick={() => selectWellness(w.id)}>
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0">
                <img src={w.cover} alt={w.title} className="w-full h-full object-cover" />
                <div className={`absolute inset-0 bg-gradient-to-br ${meta.color} opacity-30`} />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="flex-1 min-w-0 py-0.5">
                <div className="flex items-center gap-1.5">
                  <Badge color="neutral">{meta.label}</Badge>
                  <span className="text-[10px] text-ink-400 font-medium flex items-center gap-0.5"><Clock className="w-3 h-3" /> {w.duration}</span>
                </div>
                <p className="font-bold text-ink-900 text-sm mt-1.5 leading-snug font-display line-clamp-2">{w.title}</p>
                <p className="text-xs text-ink-500 mt-1 line-clamp-1">{w.author}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function WellnessDetailScreen() {
  const { selectedWellnessId, navigate, showToast } = useApp();
  const item = wellnessItems.find((w) => w.id === selectedWellnessId);
  if (!item) return null;
  const meta = typeMeta[item.type] || typeMeta.article;

  return (
    <div className="pb-32">
      {/* Cover */}
      <div className="relative h-60 overflow-hidden rounded-b-[2rem]">
        <img src={item.cover} alt={item.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 to-ink-900/10" />
        <button onClick={() => navigate('wellness')} className="absolute top-12 left-5 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center active:scale-90">
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <div className="absolute bottom-4 left-5 right-5">
          <Badge color="teal">{meta.label}</Badge>
          <h1 className="text-white text-xl font-bold font-display mt-2 leading-tight">{item.title}</h1>
        </div>
      </div>

      <div className="px-5 mt-5">
        <div className="flex items-center gap-3 text-xs text-ink-500">
          <span className="font-semibold text-ink-700">{item.author}</span>
          <span>·</span>
          <span>{item.duration}</span>
          <span>·</span>
          <span>{item.category}</span>
        </div>

        <p className="text-ink-600 text-[15px] leading-relaxed mt-4">{item.description}</p>

        {item.body && (
          <div className="mt-5 space-y-3">
            {item.body.split('\n\n').map((para, i) => (
              <p key={i} className="text-ink-700 text-[15px] leading-relaxed">{para}</p>
            ))}
          </div>
        )}

        {item.steps && (
          <div className="mt-6">
            <h3 className="font-bold text-ink-900 font-display mb-3">
              {item.type === 'program' ? 'Program phases' : 'Guided steps'}
            </h3>
            <div className="space-y-3">
              {item.steps.map((s, i) => (
                <Card key={i} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${meta.color} text-white font-bold flex items-center justify-center shrink-0 text-sm`}>
                      {i + 1}
                    </div>
                    <div>
                      <p className="font-bold text-ink-900 text-sm font-display">{s.title}</p>
                      <p className="text-sm text-ink-600 mt-1 leading-relaxed">{s.detail}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-30 px-4 pb-4 pt-3 bg-gradient-to-t from-white via-white/95 to-transparent">
        <div className="bg-white rounded-2xl shadow-float border border-ink-100 p-3 flex items-center gap-3">
          <button onClick={() => showToast('Saved to your library')} className="w-11 h-11 rounded-xl bg-ink-100 flex items-center justify-center text-ink-600 active:scale-90">
            <BookOpen className="w-5 h-5" />
          </button>
          <Button full size="md" onClick={() => item.type === 'meditation' && item.category === 'Breathing' ? navigate('breathing') : showToast('Starting playback...')}>
            <Play className="w-4 h-4" /> {item.type === 'article' ? 'Mark as read' : 'Start now'}
          </Button>
        </div>
      </div>
    </div>
  );
}

export function BreathingScreen() {
  const { navigate } = useApp();
  const [phase, setPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale' | 'done'>('idle');
  const [cycle, setCycle] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const start = () => {
    setPhase('inhale');
    setSeconds(4);
    setCycle(1);
  };

  // Simple timer effect via interval
  useState(() => {
    if (phase === 'idle' || phase === 'done') return;
  });

  // Use a manual countdown
  if (phase !== 'idle' && phase !== 'done' && seconds > 0) {
    window.setTimeout(() => setSeconds(seconds - 1), 1000);
  } else if (phase === 'inhale' && seconds === 0) {
    setPhase('hold');
    setSeconds(7);
  } else if (phase === 'hold' && seconds === 0) {
    setPhase('exhale');
    setSeconds(8);
  } else if (phase === 'exhale' && seconds === 0) {
    if (cycle >= 4) {
      setPhase('done');
    } else {
      setPhase('inhale');
      setSeconds(4);
      setCycle(cycle + 1);
    }
  }

  const scale = phase === 'inhale' ? 'scale-125' : phase === 'hold' ? 'scale-125' : phase === 'exhale' ? 'scale-90' : 'scale-100';
  const label = phase === 'inhale' ? 'Breathe in' : phase === 'hold' ? 'Hold' : phase === 'exhale' ? 'Breathe out' : 'Ready';
  const color = phase === 'inhale' ? 'bg-primary-400' : phase === 'hold' ? 'bg-teal-400' : phase === 'exhale' ? 'bg-success-400' : 'bg-primary-300';

  return (
    <div className="min-h-[100dvh] bg-gradient-to-b from-primary-900 via-primary-800 to-teal-900 flex flex-col relative overflow-hidden">
      {/* Ambient */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary-500/30 rounded-full blur-3xl animate-float" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-teal-500/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="relative px-5 pt-12">
        <button onClick={() => navigate('wellness')} className="w-10 h-10 rounded-full bg-white/15 backdrop-blur flex items-center justify-center">
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="relative flex items-center justify-center mb-12">
          {/* Pulse rings */}
          {(phase === 'inhale' || phase === 'exhale') && (
            <>
              <span className="absolute w-48 h-48 rounded-full bg-white/10 animate-pulse-ring" />
              <span className="absolute w-48 h-48 rounded-full bg-white/5 animate-pulse-ring" style={{ animationDelay: '0.8s' }} />
            </>
          )}
          {/* Breathing circle */}
          <div
            className={`w-44 h-44 rounded-full ${color} flex items-center justify-center transition-transform duration-[4000ms] ease-in-out shadow-2xl ${scale}`}
            style={{ transitionDuration: phase === 'inhale' ? '4000ms' : phase === 'exhale' ? '8000ms' : '7000ms' }}
          >
            <div className="w-36 h-36 rounded-full bg-white/20 backdrop-blur flex flex-col items-center justify-center">
              {phase === 'idle' || phase === 'done' ? (
                <Wind className="w-12 h-12 text-white" />
              ) : (
                <>
                  <p className="text-white font-bold text-lg font-display">{label}</p>
                  <p className="text-white/80 text-3xl font-extrabold mt-1">{seconds}</p>
                </>
              )}
            </div>
          </div>
        </div>

        {phase === 'idle' && (
          <>
            <h1 className="text-white text-2xl font-bold font-display">4-7-8 Breathing</h1>
            <p className="text-primary-100 text-sm mt-2 max-w-xs">A simple technique to calm your nervous system. Breathe in for 4, hold for 7, exhale for 8. We'll do 4 cycles together.</p>
            <Button size="lg" className="mt-8" onClick={start}>
              <Wind className="w-5 h-5" /> Begin
            </Button>
          </>
        )}

        {phase !== 'idle' && phase !== 'done' && (
          <p className="text-primary-100 text-sm">Cycle {cycle} of 4</p>
        )}

        {phase === 'done' && (
          <div className="animate-fade-up">
            <div className="w-16 h-16 rounded-full bg-success-500/30 flex items-center justify-center mx-auto mb-4">
              <Leaf className="w-8 h-8 text-success-300" />
            </div>
            <h1 className="text-white text-2xl font-bold font-display">Well done</h1>
            <p className="text-primary-100 text-sm mt-2 max-w-xs">You completed 4 breathing cycles. Notice how your body feels calmer now.</p>
            <div className="mt-8 flex gap-3">
              <Button variant="outline" className="bg-white/10 border-white/30 text-white" onClick={start}>Again</Button>
              <Button onClick={() => navigate('wellness')}>Done</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
