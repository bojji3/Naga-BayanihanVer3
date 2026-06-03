import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { AlertsPage } from './components/AlertsPage';
import { SharingPage } from './components/SharingPage';
import { ShelterPage } from './components/ShelterPage';
import { ApplicationStatusPage } from './components/ApplicationStatusPage';
import { RouteFindingPage } from './components/RouteFindingPage';
import { ProfilePage } from './components/ProfilePage';
import { EditProfilePage } from './components/EditProfilePage';
import { LoginPage } from './components/LoginPage';

import { ErrorBoundary } from './components/ErrorBoundary';

export type Screen = 'home' | 'alerts' | 'sharing' | 'shelter' | 'profile' | 'edit-profile' | 'application-status' | 'route-finding' | 'login';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [applicationStatus, setApplicationStatus] = useState<'pending' | 'approved' | 'rejected' | null>(null);
  const [selectedShelter, setSelectedShelter] = useState<any>(null);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('login');
  };

  const renderScreen = () => {
    if (!isAuthenticated) {
      return <LoginPage onLogin={handleLogin} />;
    }

    switch (currentScreen) {
      case 'home':
        return <HomePage onNavigate={setCurrentScreen} />;
      case 'alerts':
        return <AlertsPage onNavigate={setCurrentScreen} />;
      case 'sharing':
        return <SharingPage onNavigate={setCurrentScreen} />;
      case 'shelter':
        return <ShelterPage 
          onNavigate={setCurrentScreen} 
          onApplicationSubmit={(shelter) => {
            setSelectedShelter(shelter);
            setApplicationStatus('pending');
            setCurrentScreen('application-status');
          }}
          applicationStatus={applicationStatus}
          selectedShelter={selectedShelter}
        />;
      case 'application-status':
        return <ApplicationStatusPage 
          onNavigate={setCurrentScreen} 
          status={applicationStatus}
          shelter={selectedShelter}
          onStatusChange={setApplicationStatus}
        />;
      case 'route-finding':
        return <RouteFindingPage 
          onNavigate={setCurrentScreen}
          shelter={selectedShelter}
        />;
      case 'profile':
        return <ProfilePage onNavigate={setCurrentScreen} onLogout={handleLogout} />;
      case 'edit-profile':
        return <EditProfilePage onNavigate={setCurrentScreen} />;
      default:
        return <HomePage onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-slate-50 flex flex-col max-w-md mx-auto">
        {renderScreen()}
      </div>
    </ErrorBoundary>
  );
}