import { useState, useEffect, useRef } from 'react';
import { useApp } from '@/store';
import { Avatar } from '@/components/ui';
import { Button } from '@/components/Button';
import {
  Mic, MicOff, Video, VideoOff, PhoneOff, MessageCircle, MoreVertical,
  Volume2, Send, Users, Sparkles,
} from '@/components/Icons';
import { sampleChat } from '@/data';
import type { ChatMessage } from '@/types';

export function ConsultScreen() {
  const { appointments, navigate, showToast } = useApp();
  const upcoming = appointments.filter((a) => a.status === 'upcoming')[0] || appointments[0];
  const [joined, setJoined] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [seconds, setSeconds] = useState(0);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (!joined) return;
    const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [joined]);

  if (!upcoming) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center">
        <p className="font-bold text-ink-800">No active session</p>
        <Button className="mt-4" onClick={() => navigate('therapists')}>Book a session</Button>
      </div>
    );
  }

  const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  if (!joined) {
    return (
      <div className="min-h-[100dvh] flex flex-col bg-gradient-to-br from-ink-900 to-primary-950 relative overflow-hidden">
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl" />
        <div className="relative flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="relative">
            <span className="absolute inset-0 rounded-full bg-white/10 animate-pulse-ring" />
            <Avatar src={upcoming.therapistAvatar} name={upcoming.therapistName} size={120} ring />
          </div>
          <h1 className="text-white text-xl font-bold mt-6 font-display">{upcoming.therapistName}</h1>
          <p className="text-primary-200 text-sm mt-1">{upcoming.topic}</p>
          <div className="mt-2 inline-flex items-center gap-2 bg-white/10 backdrop-blur rounded-full px-3 py-1.5">
            {upcoming.type === 'video' && <Video className="w-4 h-4 text-white" />}
            {upcoming.type === 'voice' && <Mic className="w-4 h-4 text-white" />}
            {upcoming.type === 'chat' && <MessageCircle className="w-4 h-4 text-white" />}
            <span className="text-white text-xs font-semibold capitalize">{upcoming.type} consultation</span>
          </div>

          <div className="mt-3 text-primary-200 text-sm">
            {upcoming.date} at {upcoming.time}
          </div>

          <div className="mt-10 w-full max-w-xs space-y-3">
            <Button full size="lg" onClick={() => { setJoined(true); showToast('Session started'); }}>
              Join now
            </Button>
            <button onClick={() => navigate('home')} className="w-full text-primary-200 text-sm font-medium">
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-ink-900 flex flex-col max-w-[480px] mx-auto">
      {/* Video area */}
      <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-ink-800 to-primary-950">
        {/* Therapist "video" (avatar placeholder) */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center">
            <Avatar src={upcoming.therapistAvatar} name={upcoming.therapistName} size={96} ring />
            <p className="text-white font-semibold mt-3">{upcoming.therapistName}</p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="w-2 h-2 rounded-full bg-success-400 animate-pulse" />
              <span className="text-success-300 text-xs font-medium">Connected · {fmt(seconds)}</span>
            </div>
          </div>
        </div>

        {/* Self view PIP */}
        <div className="absolute top-4 right-4 w-24 h-32 rounded-2xl overflow-hidden bg-ink-700 border-2 border-white/20 shadow-lg">
          {camOn ? (
            <div className="w-full h-full bg-gradient-to-br from-primary-400 to-teal-400 flex items-center justify-center">
              <span className="text-white text-2xl">🙂</span>
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <VideoOff className="w-6 h-6 text-ink-400" />
            </div>
          )}
        </div>

        {/* Top bar */}
        <div className="absolute top-4 left-4 right-32 flex items-center justify-between">
          <div className="bg-ink-900/50 backdrop-blur rounded-full px-3 py-1.5">
            <span className="text-white text-xs font-semibold flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5" /> Encrypted
            </span>
          </div>
        </div>

        {/* Chat overlay */}
        {showChat && (
          <div className="absolute inset-x-0 bottom-0 top-1/2 bg-white rounded-t-3xl flex flex-col animate-fade-up">
            <div className="flex items-center justify-between px-4 py-3 border-b border-ink-100">
              <p className="font-bold text-ink-900">Session chat</p>
              <button onClick={() => setShowChat(false)} className="w-8 h-8 rounded-full bg-ink-100 flex items-center justify-center">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
            <ChatPanel therapistName={upcoming.therapistName} therapistAvatar={upcoming.therapistAvatar} />
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-ink-900 px-6 py-6 pb-8 flex items-center justify-center gap-3">
        <CtrlBtn active={micOn} onClick={() => setMicOn(!micOn)} on={<Mic className="w-5 h-5" />} off={<MicOff className="w-5 h-5" />} />
        <CtrlBtn active={camOn} onClick={() => setCamOn(!camOn)} on={<Video className="w-5 h-5" />} off={<VideoOff className="w-5 h-5" />} />
        <button
          onClick={() => setShowChat(!showChat)}
          className={`w-14 h-14 rounded-full flex items-center justify-center transition active:scale-90 ${showChat ? 'bg-primary-600 text-white' : 'bg-ink-700 text-white'}`}
        >
          <MessageCircle className="w-5 h-5" />
        </button>
        <button
          onClick={() => { setJoined(false); navigate('home'); showToast('Session ended'); }}
          className="w-16 h-14 rounded-full bg-error-500 flex items-center justify-center active:scale-90 transition"
        >
          <PhoneOff className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
}

function CtrlBtn({ active, onClick, on, off }: { active: boolean; onClick: () => void; on: React.ReactNode; off: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`w-14 h-14 rounded-full flex items-center justify-center transition active:scale-90 ${active ? 'bg-ink-700 text-white' : 'bg-error-500 text-white'}`}
    >
      {active ? on : off}
    </button>
  );
}

export function ChatPanel({ therapistName, therapistAvatar }: { therapistName: string; therapistAvatar: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>(sampleChat);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    const msg: ChatMessage = { id: `m${Date.now()}`, sender: 'user', text: input, time: 'now' };
    setMessages((m) => [...m, msg]);
    setInput('');
    window.setTimeout(() => {
      setMessages((m) => [...m, {
        id: `m${Date.now() + 1}`,
        sender: 'therapist',
        text: 'Thank you for sharing that. I hear you, and what you\'re feeling makes complete sense. Let\'s explore this together.',
        time: 'now',
      }]);
    }, 1400);
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-ink-50">
        {messages.map((m) => (
          <div key={m.id} className={`flex gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
            {m.sender === 'therapist' && <Avatar src={therapistAvatar} name={therapistName} size={32} />}
            <div className={`max-w-[75%] ${m.sender === 'user' ? 'items-end' : ''}`}>
              <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.sender === 'user' ? 'bg-primary-600 text-white rounded-br-md' : 'bg-white text-ink-800 rounded-bl-md shadow-soft'}`}>
                {m.text}
              </div>
              <p className={`text-[10px] text-ink-400 mt-1 ${m.sender === 'user' ? 'text-right' : ''}`}>{m.time}</p>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="px-3 py-3 bg-white border-t border-ink-100 flex items-center gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Type a message..."
          className="flex-1 h-11 px-4 rounded-full bg-ink-100 outline-none text-sm focus:bg-ink-50"
        />
        <button onClick={send} className="w-11 h-11 rounded-full bg-primary-600 flex items-center justify-center active:scale-90 transition">
          <Send className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
}

export function ChatScreen() {
  const { appointments, navigate } = useApp();
  const appt = appointments.filter((a) => a.status === 'completed')[0] || appointments[0];
  if (!appt) return null;
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <div className="sticky top-0 z-20 bg-white border-b border-ink-100 px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate('home')} className="w-10 h-10 rounded-full bg-ink-100 flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <Avatar src={appt.therapistAvatar} name={appt.therapistName} size={40} />
        <div className="flex-1">
          <p className="font-bold text-ink-900 text-sm">{appt.therapistName}</p>
          <p className="text-xs text-success-600 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-success-500" /> Active now
          </p>
        </div>
        <button onClick={() => navigate('consult')} className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
          <Video className="w-5 h-5" />
        </button>
      </div>
      <ChatPanel therapistName={appt.therapistName} therapistAvatar={appt.therapistAvatar} />
    </div>
  );
}
