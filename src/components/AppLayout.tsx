import React from 'react';
import { useAppStore } from '@/lib/store';
import { Header } from './layout/Header';
import { Footer } from './layout/Footer';
import { AuthModal } from './auth/AuthModal';
import { HomePage } from './HomePage';
import { OnboardingFlow } from './onboarding/OnboardingFlow';
import { EducationHub } from './education/EducationHub';
import { CommunityHub } from './community/CommunityHub';
import { CoachingHub } from './coaching/CoachingHub';
import { MatchmakingHub } from './matchmaking/MatchmakingHub';
import { ProfilePage } from './profile/ProfilePage';
import { AdminDashboard } from './admin/AdminDashboard';

const AppLayout: React.FC = () => {
  const { currentView, showAuthModal, setShowAuthModal, user, isAuthenticated } = useAppStore();

  // Render onboarding flow without header/footer
  if (currentView === 'onboarding' && isAuthenticated && !user?.onboardingCompleted) {
    return <OnboardingFlow />;
  }

  const renderContent = () => {
    // If not authenticated, show home page for most views
    if (!isAuthenticated && currentView !== 'home') {
      return <HomePage />;
    }

    switch (currentView) {
      case 'home':
        return <HomePage />;
      case 'education':
        return <EducationHub />;
      case 'community':
        return <CommunityHub />;
      case 'coaching':
        return <CoachingHub />;
      case 'matchmaking':
        return <MatchmakingHub />;
      case 'profile':
        return <ProfilePage />;
      case 'admin':
        return user?.role === 'admin' ? <AdminDashboard /> : <HomePage />;
      case 'settings':
        return <ProfilePage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1">
        {renderContent()}
      </main>

      {currentView === 'home' && <Footer />}

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  );
};

export default AppLayout;
