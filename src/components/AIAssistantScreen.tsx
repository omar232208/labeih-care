import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/store';
import { Button } from '@/components/Button';
import { Logo } from '@/components/Logo';
import { Send, Sparkles, ShieldCheck, Sun, CloudRain, Leaf } from '@/components/Icons';
import type { ChatMessage } from '@/types';

const quickPrompts = [
  { icon: '💙', label: 'I feel anxious today' },
  { icon: '😴', label: 'I can\'t sleep well' },
  { icon: '🌧️', label: 'I feel overwhelmed' },
  { icon: '🧘', label: 'Help me relax' },
];

const aiResponses: { keywords: string[]; reply: string }[] = [
  {
    keywords: ['anxious', 'anxiety', 'nervous', 'worried', 'panic'],
    reply: 'I hear you — anxiety can feel really overwhelming, and it\'s brave of you to name it. Let\'s try something together: take a slow breath in for 4 seconds, hold for 4, and exhale for 6. You\'re safe in this moment. Would you like to try a quick grounding exercise, or talk more about what\'s on your mind?',
  },
  {
    keywords: ['sleep', 'tired', 'insomnia', 'rest', 'bed'],
    reply: 'Sleep struggles are so common, and they affect everything. A few gentle ideas: dim screens an hour before bed, keep the room cool, and try a 4-7-8 breathing exercise. Writing down racing thoughts before bed can also help offload them. What does your wind-down routine look like lately?',
  },
  {
    keywords: ['overwhelm', 'stress', 'pressure', 'too much', 'burnt', 'burnout'],
    reply: 'Feeling overwhelmed makes sense when a lot is coming at once. You don\'t have to carry it all at the same time. Let\'s break it down: what\'s the one thing weighing on you most right now? Sometimes naming it makes it smaller.',
  },
  {
    keywords: ['relax', 'calm', 'meditate', 'breath', 'breathe'],
    reply: 'Love that you\'re reaching for calm. Let\'s do a mini breathing exercise right now: breathe in slowly for 4, hold for 7, exhale softly for 8. Repeat 3 times. I\'ll wait. You can also explore the Breathing section in Wellness for guided sessions.',
  },
  {
    keywords: ['sad', 'down', 'depressed', 'low', 'cry', 'lonely'],
    reply: 'I\'m really glad you told me. Feeling low is valid, and you don\'t have to push through it alone. You matter, and this feeling doesn\'t define you. Would it help to talk about what brought this on, or would you prefer some gentle self-care suggestions?',
  },
  {
    keywords: ['happy', 'good', 'great', 'better', 'grateful'],
    reply: 'That\'s wonderful to hear! Hold onto that feeling — savoring good moments actually strengthens them. What do you think contributed to feeling this way today? Noticing what helps can be a powerful tool.',
  },
];

const defaultReply = 'Thank you for sharing that with me. I\'m here to listen and support you. Could you tell me a little more about what you\'re experiencing? Remember, there\'s no right or wrong way to feel.';

function getAIReply(text: string): string {
  const lower = text.toLowerCase();
  for (const r of aiResponses) {
    if (r.keywords.some((k) => lower.includes(k))) return r.reply;
  }
  return defaultReply;
}

export function AIAssistantScreen() {
  const { navigate, moodEntries, showToast } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'ai1',
      sender: 'ai',
      text: "Hi, I'm your Labeih AI companion. I'm here to listen, support you, and suggest small things that might help. How are you feeling right now?",
      time: 'now',
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = { id: `u${Date.now()}`, sender: 'user', text, time: 'now' };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: `a${Date.now()}`, sender: 'ai', text: getAIReply(text), time: 'now' }]);
    }, 1200);
  };

  const lastMood = moodEntries[0];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-gradient-soft">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-xl border-b border-ink-100 px-5 pt-12 pb-3">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-ink-100 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <div className="flex items-center gap-2.5 flex-1">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-success-400 rounded-full ring-2 ring-white" />
            </div>
            <div>
              <p className="font-bold text-ink-900 text-sm font-display">AI Companion</p>
              <p className="text-xs text-success-600">Online · always here</p>
            </div>
          </div>
        </div>

        {/* Mood context */}
        {lastMood && (
          <div className="mt-3 flex items-center gap-2 bg-primary-50 rounded-xl px-3 py-2">
            <span className="text-base">{
              lastMood.level === 'great' ? '😄' : lastMood.level === 'good' ? '🙂' :
              lastMood.level === 'okay' ? '😐' : lastMood.level === 'low' ? '😔' : '😢'
            }</span>
            <p className="text-xs text-primary-700 font-medium">You checked in as {lastMood.level} today. I'm here for you.</p>
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* AI intro card */}
        <div className="flex flex-col items-center text-center py-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-float">
            <Sparkles className="w-7 h-7 text-white" />
          </div>
          <p className="font-bold text-ink-800 mt-3 font-display">Your AI wellbeing companion</p>
          <p className="text-xs text-ink-500 mt-1 max-w-[260px]">Emotional support, mood tracking, and self-care ideas — anytime, anywhere.</p>
        </div>

        {messages.map((m) => (
          <div key={m.id} className={`flex gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''} animate-fade-up`}>
            {m.sender === 'ai' && (
              <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center shrink-0 mt-1">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
            )}
            <div className={`max-w-[78%] ${m.sender === 'user' ? 'items-end' : ''}`}>
              <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${m.sender === 'user' ? 'bg-primary-600 text-white rounded-br-md' : 'bg-white text-ink-800 rounded-bl-md shadow-soft border border-ink-100/60'}`}>
                {m.text}
              </div>
              <p className={`text-[10px] text-ink-400 mt-1 ${m.sender === 'user' ? 'text-right' : ''}`}>{m.time}</p>
            </div>
          </div>
        ))}

        {typing && (
          <div className="flex gap-2.5 animate-fade-in">
            <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="bg-white shadow-soft border border-ink-100/60 rounded-2xl rounded-bl-md px-4 py-3.5 flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-1.5 h-1.5 rounded-full bg-ink-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s`, animationDuration: '1s' }} />
              ))}
            </div>
          </div>
        )}

        {/* Quick prompts (only at start) */}
        {messages.length <= 1 && (
          <div className="grid grid-cols-2 gap-2 pt-2">
            {quickPrompts.map((p) => (
              <button
                key={p.label}
                onClick={() => send(p.label)}
                className="flex items-center gap-2 p-3 rounded-2xl bg-white border border-ink-200 text-left active:scale-[0.98] transition"
              >
                <span className="text-lg">{p.icon}</span>
                <span className="text-xs font-semibold text-ink-700 leading-tight">{p.label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Self-care suggestion */}
        {messages.length > 2 && (
          <div className="bg-gradient-to-br from-teal-50 to-primary-50 rounded-2xl p-4 border border-teal-100">
            <div className="flex items-center gap-2 mb-2">
              <Leaf className="w-4 h-4 text-teal-600" />
              <p className="text-xs font-bold text-teal-700 uppercase tracking-wide">Self-care suggestion</p>
            </div>
            <p className="text-sm text-ink-700">Try a 5-minute 4-7-8 breathing exercise to calm your nervous system. You can find it in the Wellness library.</p>
            <button onClick={() => navigate('breathing')} className="mt-3 text-sm font-semibold text-teal-700">Start breathing exercise →</button>
          </div>
        )}

        <div ref={endRef} />
      </div>

      {/* Disclaimer */}
      <div className="px-4 pt-2">
        <div className="flex items-start gap-2 bg-warning-50 rounded-xl px-3 py-2.5 border border-warning-100">
          <ShieldCheck className="w-4 h-4 text-warning-600 shrink-0 mt-0.5" />
          <p className="text-[11px] text-warning-800 leading-relaxed">
            The AI companion supports you and does not replace professional therapy. If you're in crisis, please contact a licensed therapist or emergency services.
          </p>
        </div>
      </div>

      {/* Input */}
      <div className="sticky bottom-0 px-3 py-3 bg-white border-t border-ink-100 flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send(input)}
          placeholder="Share what's on your mind..."
          className="flex-1 h-12 px-4 rounded-full bg-ink-100 outline-none text-sm focus:bg-ink-50"
        />
        <button
          onClick={() => send(input)}
          disabled={!input.trim()}
          className="w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center active:scale-90 transition disabled:opacity-40"
        >
          <Send className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}
