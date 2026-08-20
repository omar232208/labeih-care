import { useState } from 'react';
import { useApp } from '@/store';
import { Card, Badge, EmptyState } from '@/components/ui';
import { Button } from '@/components/Button';
import { mentalHealthTests } from '@/data';
import type { MentalHealthTest, TestResult } from '@/types';
import {
  Brain, Activity, Smile, CheckCircle2, TrendingUp, ChevronRight,
  ClipboardList, Award, BarChart3,
} from '@/components/Icons';

const iconMap: Record<string, typeof Brain> = { Brain, Activity, Smile };

export function TestsScreen() {
  const { navigate, testResults, selectTest } = useApp();

  return (
    <div className="pb-4">
      <div className="px-5 pt-12 pb-2">
        <h1 className="text-2xl font-extrabold text-ink-900 font-display">Mental health tests</h1>
        <p className="text-ink-500 text-sm mt-1">Science-backed assessments to understand yourself better.</p>
      </div>

      {/* Test cards */}
      <div className="px-5 mt-5 space-y-3">
        {mentalHealthTests.map((t) => {
          const Icon = iconMap[t.icon] || Brain;
          const lastResult = testResults.find((r) => r.testId === t.id);
          return (
            <Card key={t.id} className="p-5 overflow-hidden relative" onClick={() => selectTest(mentalHealthTests.indexOf(t))}>
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center shadow-soft shrink-0`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-ink-900 font-display">{t.title}</p>
                  <p className="text-xs text-ink-500 mt-0.5">{t.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge color="neutral"><ClipboardList className="w-3 h-3" /> {t.questions.length} questions</Badge>
                    {lastResult && (
                      <Badge color="success"><Award className="w-3 h-3" /> Last: {lastResult.band}</Badge>
                    )}
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-ink-300" />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Results dashboard */}
      <div className="px-5 mt-7">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-ink-900 font-display">Your results</h2>
          <button onClick={() => navigate('progress')} className="text-sm font-semibold text-primary-600">View progress</button>
        </div>

        {testResults.length === 0 ? (
          <EmptyState icon={<BarChart3 className="w-8 h-8" />} title="No results yet" subtitle="Take a test to see your scores here." />
        ) : (
          <div className="space-y-2.5">
            {testResults.slice(0, 4).map((r) => (
              <Card key={r.id} className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${r.color}20` }}>
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: r.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-ink-900 text-sm truncate">{r.testTitle}</p>
                  <p className="text-xs text-ink-400">{r.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm" style={{ color: r.color }}>{r.score}</p>
                  <p className="text-[10px] font-semibold text-ink-500">{r.band}</p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Progress chart preview */}
      <div className="px-5 mt-6">
        <Card className="p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-ink-900 font-display">Anxiety trend</h3>
            <TrendingUp className="w-4 h-4 text-success-500" />
          </div>
          <ProgressChart results={testResults.filter((r) => r.testId === 'anxiety')} />
          <p className="text-xs text-ink-500 mt-3 text-center">Your anxiety scores are trending down — great progress!</p>
        </Card>
      </div>
    </div>
  );
}

export function ProgressChart({ results }: { results: TestResult[] }) {
  if (results.length === 0) return <p className="text-sm text-ink-400 text-center py-6">No data yet</p>;
  const sorted = [...results].reverse();
  const maxScore = Math.max(...sorted.map((r) => r.score), 1);
  const minScore = 0;
  const width = 100;
  const height = 100;
  const points = sorted.map((r, i) => {
    const x = (i / (sorted.length - 1 || 1)) * width;
    const y = height - ((r.score - minScore) / (maxScore - minScore)) * height;
    return { x, y, r };
  });
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <div className="relative">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-32">
        <defs>
          <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e6df5" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#1e6df5" stopOpacity="0" />
          </linearGradient>
        </defs>
        {path && <path d={`${path} L 100 100 L 0 100 Z`} fill="url(#chart-grad)" />}
        {path && <path d={path} fill="none" stroke="#1e6df5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />}
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="1.6" fill="#1e6df5" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="flex justify-between mt-2">
        {sorted.map((r, i) => (
          <span key={i} className="text-[9px] text-ink-400 font-medium">{r.date.split(' ')[1]}</span>
        ))}
      </div>
    </div>
  );
}

export function TestRunScreen() {
  const { navigate, addTestResult, showToast, selectedTestIdx } = useApp();
  const test: MentalHealthTest = mentalHealthTests[selectedTestIdx] || mentalHealthTests[0];
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const submit = () => {
    if (selected === null) return;
    const newAnswers = [...answers, selected];
    setAnswers(newAnswers);
    setSelected(null);
    if (qIdx + 1 < test.questions.length) {
      setQIdx(qIdx + 1);
    } else {
      // Compute score
      const score = newAnswers.reduce((a, b) => a + b, 0);
      const band = test.scoring.bands.find((b) => score >= b.range[0] && score <= b.range[1]) || test.scoring.bands[0];
      const result: TestResult = {
        id: `tr${Date.now()}`,
        testId: test.id,
        testTitle: test.title,
        score,
        band: band.label,
        color: band.color,
        date: 'Today',
      };
      addTestResult(result);
      navigate('testResults');
    }
  };

  const q = test.questions[qIdx];
  const progress = ((qIdx) / test.questions.length) * 100;

  return (
    <div className="min-h-[100dvh] flex flex-col bg-gradient-soft">
      <div className="px-5 pt-12 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => navigate('tests')} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <span className="text-sm font-semibold text-ink-500">{qIdx + 1} of {test.questions.length}</span>
        </div>
        <div className="h-2 rounded-full bg-ink-200 overflow-hidden">
          <div className="h-full bg-gradient-brand rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="flex-1 px-5 pt-4">
        <p className="text-xs font-semibold text-primary-600 uppercase tracking-wider mb-2">Question {qIdx + 1}</p>
        <h2 className="text-xl font-bold text-ink-900 font-display leading-snug">{q.text}</h2>
        <p className="text-sm text-ink-500 mt-2">Over the last two weeks, how often have you been bothered by this?</p>

        <div className="mt-6 space-y-2.5">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 transition text-left ${selected === i ? 'border-primary-500 bg-primary-50' : 'border-ink-200 bg-white'}`}
            >
              <span className={`font-medium text-sm ${selected === i ? 'text-primary-700' : 'text-ink-700'}`}>{opt.label}</span>
              {selected === i && (
                <div className="w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 py-5 bg-white border-t border-ink-100">
        <Button full size="lg" disabled={selected === null} onClick={submit}>
          {qIdx + 1 === test.questions.length ? 'See my results' : 'Next question'}
        </Button>
      </div>
    </div>
  );
}

export function TestResultsScreen() {
  const { testResults, navigate } = useApp();
  const latest = testResults[0];
  if (!latest) return null;
  const test = mentalHealthTests.find((t) => t.id === latest.testId)!;

  return (
    <div className="min-h-[100dvh] bg-gradient-soft pb-8">
      <div className="px-5 pt-12 pb-4">
        <button onClick={() => navigate('tests')} className="w-10 h-10 rounded-full bg-white shadow-soft flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
      </div>

      <div className="px-5 mt-4">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto rounded-3xl flex items-center justify-center animate-scale-in shadow-float" style={{ backgroundColor: `${latest.color}20` }}>
            <Award className="w-10 h-10" style={{ color: latest.color }} />
          </div>
          <h1 className="text-2xl font-extrabold text-ink-900 font-display mt-4">{latest.testTitle}</h1>
          <p className="text-ink-500 text-sm mt-1">Your results are ready</p>
        </div>

        {/* Score gauge */}
        <Card className="p-6 mt-6 text-center">
          <p className="text-xs font-semibold text-ink-400 uppercase tracking-wide">Your score</p>
          <p className="text-5xl font-extrabold font-display mt-1" style={{ color: latest.color }}>{latest.score}</p>
          <p className="text-sm text-ink-400">out of {test.scoring.max}</p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full" style={{ backgroundColor: `${latest.color}15` }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: latest.color }} />
            <span className="font-bold text-sm" style={{ color: latest.color }}>{latest.band}</span>
          </div>
        </Card>

        {/* Band scale */}
        <Card className="p-5 mt-4">
          <p className="font-bold text-ink-900 mb-3 font-display">Score scale</p>
          <div className="space-y-2">
            {test.scoring.bands.map((b) => {
              const active = b.label === latest.band;
              return (
                <div key={b.label} className={`flex items-center gap-3 p-2.5 rounded-xl transition ${active ? 'bg-ink-50' : ''}`}>
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: b.color }} />
                  <span className={`text-sm flex-1 ${active ? 'font-bold text-ink-900' : 'text-ink-600'}`}>{b.label}</span>
                  <span className="text-xs text-ink-400">{b.range[0]}–{b.range[1]}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Recommendation */}
        <Card className="p-5 mt-4 bg-gradient-to-br from-primary-50 to-teal-50 border-primary-100">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-soft">
              <Brain className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <p className="font-bold text-ink-900 font-display text-sm">What this means</p>
              <p className="text-sm text-ink-600 mt-1 leading-relaxed">
                Your results suggest a <b>{latest.band.toLowerCase()}</b> level. This is a screening tool, not a diagnosis. If you'd like support, consider booking a session with one of our licensed therapists.
              </p>
            </div>
          </div>
        </Card>

        <div className="mt-6 space-y-3">
          <Button full size="lg" onClick={() => navigate('therapists')}>Find a therapist</Button>
          <Button full variant="outline" onClick={() => navigate('tests')}>Retake test</Button>
        </div>

        <p className="text-xs text-ink-400 text-center mt-5 leading-relaxed px-4">
          This assessment is for informational purposes and is not a medical diagnosis. Always consult a qualified professional for clinical advice.
        </p>
      </div>
    </div>
  );
}
