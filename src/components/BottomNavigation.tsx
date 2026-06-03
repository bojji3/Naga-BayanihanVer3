import React from 'react';
import { Home, AlertTriangle, Share, Shield, User } from 'lucide-react';
import { Screen } from '../App';

interface BottomNavigationProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function BottomNavigation({ currentScreen, onNavigate }: BottomNavigationProps) {
  const navItems = [
    { id: 'home' as Screen, icon: Home, label: 'Home', ariaLabel: 'Go to home page' },
    { id: 'alerts' as Screen, icon: AlertTriangle, label: 'Alerts', ariaLabel: 'View emergency alerts' },
    { id: 'sharing' as Screen, icon: Share, label: 'Share', ariaLabel: 'Share goods and resources' },
    { id: 'shelter' as Screen, icon: Shield, label: 'Shelter', ariaLabel: 'Find emergency shelter' },
    { id: 'profile' as Screen, icon: User, label: 'Profile', ariaLabel: 'Access profile and account settings' },
  ];

  return (
    <nav className="bg-white border-t border-slate-200 p-2" role="navigation" aria-label="Main navigation">
      <div className="flex justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              aria-label={item.ariaLabel}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center p-3 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset ${
                isActive 
                  ? 'text-blue-600 bg-blue-50' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Icon size={20} aria-hidden="true" />
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}