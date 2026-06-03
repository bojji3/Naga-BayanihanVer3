import React from 'react';
import { Bell, Shield } from 'lucide-react';
import { Screen } from '../App';

interface TopNavigationProps {
  onNavigate: (screen: Screen) => void;
  showBackButton?: boolean;
  onBack?: () => void;
  title?: string;
}

export function TopNavigation({ onNavigate, showBackButton, onBack, title }: TopNavigationProps) {
  return (
    <div className="bg-white border-b border-slate-200 p-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          {showBackButton && onBack ? (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Go back"
            >
              ←
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <Shield className="text-blue-600" size={24} aria-hidden="true" />
              <span className="text-lg font-medium text-slate-800">NagaBayanihan</span>
            </div>
          )}
        </div>
        
        {title && (
          <h1 className="text-lg font-medium text-slate-800">{title}</h1>
        )}
        
        <button 
          onClick={() => onNavigate('alerts')}
          className="hover:bg-slate-100 rounded-lg relative p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="View alerts (1 new alert)"
        >
          <Bell size={20} className="text-slate-600" />
          <div className="absolute top-1 right-1 w-3 h-3 bg-red-500 rounded-full" aria-hidden="true"></div>
        </button>
      </div>
    </div>
  );
}