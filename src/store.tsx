import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Screen, User, MoodEntry, TestResult, Appointment, Therapist } from './types';
import { demoUser, initialMoodEntries, initialTestResults, appointments as initialAppts } from './data';

interface AppState {
  screen: Screen;
  navigate: (screen: Screen) => void;
  goBack: () => void;
  canGoBack: boolean;

  user: User | null;
  isAuthed: boolean;
  isDemo: boolean;
  login: (email: string) => void;
  register: (name: string, email: string) => void;
  loginDemo: () => void;
  logout: () => void;
  upgradePremium: () => void;

  selectedTherapistId: string | null;
  selectTherapist: (id: string) => void;

  selectedTestIdx: number;
  selectTest: (idx: number) => void;

  selectedWellnessId: string | null;
  selectWellness: (id: string) => void;

  appointments: Appointment[];
  addAppointment: (appt: Appointment) => void;

  moodEntries: MoodEntry[];
  addMood: (entry: MoodEntry) => void;

  testResults: TestResult[];
  addTestResult: (result: TestResult) => void;

  favoriteIds: string[];
  toggleFavorite: (id: string) => void;

  activeTab: string;
  setActiveTab: (tab: string) => void;

  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<Screen>('splash');
  const [history, setHistory] = useState<Screen[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [selectedTherapistId, setSelectedTherapistId] = useState<string | null>(null);
  const [selectedTestIdx, setSelectedTestIdx] = useState(0);
  const [selectedWellnessId, setSelectedWellnessId] = useState<string | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppts);
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>(initialMoodEntries);
  const [testResults, setTestResults] = useState<TestResult[]>(initialTestResults as TestResult[]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['t1', 't3']);
  const [activeTab, setActiveTab] = useState('home');
  const [toast, setToast] = useState<string | null>(null);

  const navigate = useCallback((next: Screen) => {
    setScreen((prev) => {
      setHistory((h) => [...h, prev]);
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const goBack = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const prev = h[h.length - 1];
      setScreen(prev);
      return h.slice(0, -1);
    });
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const login = useCallback((email: string) => {
    setUser({ ...demoUser, email });
    setIsDemo(false);
    setHistory([]);
    setScreen('home');
    setActiveTab('home');
    showToast('Welcome back!');
  }, [showToast]);

  const register = useCallback((name: string, email: string) => {
    setUser({ ...demoUser, name, email });
    setIsDemo(false);
    setHistory([]);
    setScreen('verify');
  }, []);

  const loginDemo = useCallback(() => {
    setUser({ ...demoUser, isDemo: true, isPremium: false, name: 'Demo User', email: 'demo@labeih.care' });
    setIsDemo(true);
    setHistory([]);
    setScreen('home');
    setActiveTab('home');
    showToast('Exploring in demo mode');
  }, [showToast]);

  const logout = useCallback(() => {
    setUser(null);
    setIsDemo(false);
    setHistory([]);
    setScreen('auth');
  }, []);

  const upgradePremium = useCallback(() => {
    setUser((u) => (u ? { ...u, isPremium: true, isDemo: false } : u));
    showToast('Premium activated — enjoy full access!');
  }, [showToast]);

  const selectTherapist = useCallback((id: string) => {
    setSelectedTherapistId(id);
    navigate('therapistProfile');
  }, [navigate]);

  const selectTest = useCallback((idx: number) => {
    setSelectedTestIdx(idx);
    navigate('testRun');
  }, [navigate]);

  const selectWellness = useCallback((id: string) => {
    setSelectedWellnessId(id);
    navigate('wellnessDetail');
  }, [navigate]);

  const addAppointment = useCallback((appt: Appointment) => {
    setAppointments((a) => [appt, ...a]);
  }, []);

  const addMood = useCallback((entry: MoodEntry) => {
    setMoodEntries((m) => [entry, ...m]);
  }, []);

  const addTestResult = useCallback((result: TestResult) => {
    setTestResults((t) => [result, ...t]);
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }, []);

  return (
    <AppContext.Provider
      value={{
        screen,
        navigate,
        goBack,
        canGoBack: history.length > 0,
        user,
        isAuthed: !!user,
        isDemo,
        login,
        register,
        loginDemo,
        logout,
        upgradePremium,
        selectedTherapistId,
        selectTherapist,
        selectedTestIdx,
        selectTest,
        selectedWellnessId,
        selectWellness,
        appointments,
        addAppointment,
        moodEntries,
        addMood,
        testResults,
        addTestResult,
        favoriteIds,
        toggleFavorite,
        activeTab,
        setActiveTab,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function getTherapist(id: string | null, all: Therapist[]): Therapist | undefined {
  return all.find((t) => t.id === id);
}
