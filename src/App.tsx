import { AppProvider, useApp } from '@/store';
import { BottomNav } from '@/components/BottomNav';
import { Toast } from '@/components/ui';
import { SplashScreen } from '@/components/SplashScreen';
import { Onboarding } from '@/components/Onboarding';
import { AuthScreen } from '@/components/AuthScreen';
import { VerifyScreen } from '@/components/VerifyScreen';
import { HomeScreen } from '@/components/HomeScreen';
import { TherapistsScreen } from '@/components/TherapistsScreen';
import { TherapistProfileScreen } from '@/components/TherapistProfileScreen';
import { ConsultScreen, ChatScreen } from '@/components/ConsultScreen';
import { AIAssistantScreen } from '@/components/AIAssistantScreen';
import { TestsScreen, TestRunScreen, TestResultsScreen } from '@/components/TestsScreen';
import { WellnessScreen, WellnessDetailScreen, BreathingScreen } from '@/components/WellnessScreen';
import { SubscriptionScreen } from '@/components/SubscriptionScreen';
import {
  ProfileScreen, AppointmentsScreen, FavoritesScreen, ProgressScreen, SettingsScreen,
} from '@/components/ProfileScreen';
import { AdminScreen } from '@/components/AdminScreen';

function ScreenRouter() {
  const { screen, isAuthed } = useApp();

  // Fullscreen flows that don't show bottom nav
  const fullscreen: Record<string, boolean> = {
    splash: true,
    onboarding: true,
    auth: true,
    verify: true,
    consult: true,
    testRun: true,
    breathing: true,
    aiAssistant: true,
    chat: true,
  };

  const content = (() => {
    switch (screen) {
      case 'splash': return <SplashScreen />;
      case 'onboarding': return <Onboarding />;
      case 'auth': return <AuthScreen />;
      case 'verify': return <VerifyScreen />;
      case 'home': return <HomeScreen />;
      case 'therapists': return <TherapistsScreen />;
      case 'therapistProfile': return <TherapistProfileScreen />;
      case 'consult': return <ConsultScreen />;
      case 'chat': return <ChatScreen />;
      case 'aiAssistant': return <AIAssistantScreen />;
      case 'tests': return <TestsScreen />;
      case 'testRun': return <TestRunScreen />;
      case 'testResults': return <TestResultsScreen />;
      case 'wellness': return <WellnessScreen />;
      case 'wellnessDetail': return <WellnessDetailScreen />;
      case 'breathing': return <BreathingScreen />;
      case 'subscription': return <SubscriptionScreen />;
      case 'profile': return <ProfileScreen />;
      case 'appointments': return <AppointmentsScreen />;
      case 'favorites': return <FavoritesScreen />;
      case 'progress': return <ProgressScreen />;
      case 'settings': return <SettingsScreen />;
      case 'admin': return <AdminScreen />;
      default: return <HomeScreen />;
    }
  })();

  const isFull = fullscreen[screen];

  return (
    <div className="app-shell">
      <div key={screen} className="page-enter min-h-[100dvh] flex flex-col">
        {content}
        {!isFull && isAuthed && <div className="flex-1" />}
        {!isFull && isAuthed && <BottomNav />}
      </div>
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}
