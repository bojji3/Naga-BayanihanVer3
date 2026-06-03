import React, { useState } from 'react';
import { Navigation, MapPin, Clock, Route } from 'lucide-react';
import { Screen } from '../App';
import { TopNavigation } from './TopNavigation';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RouteFindingPageProps {
  onNavigate: (screen: Screen) => void;
  shelter: any;
}

export function RouteFindingPage({ onNavigate, shelter }: RouteFindingPageProps) {
  const [selectedMode, setSelectedMode] = useState<'walking' | 'driving' | 'transit'>('walking');
  
  const travelModes = {
    walking: { 
      icon: '🚶', 
      time: '15 min', 
      distance: '1.2 km',
      steps: [
        'Head northeast on Main St toward Oak Ave',
        'Turn right on Oak Ave',
        'Continue for 0.8 km',
        'Turn left on Community Dr',
        'Destination will be on your left'
      ]
    },
    driving: { 
      icon: '🚗', 
      time: '5 min', 
      distance: '1.2 km',
      steps: [
        'Head northeast on Main St',
        'Turn right on Oak Ave',
        'Turn left on Community Dr',
        'Destination will be on your left'
      ]
    },
    transit: { 
      icon: '🚌', 
      time: '22 min', 
      distance: '1.2 km',
      steps: [
        'Walk to Main St Bus Stop (2 min)',
        'Take Bus Route 15 toward Downtown',
        'Get off at Community Center Stop',
        'Walk 100m to destination'
      ]
    }
  };

  const currentMode = travelModes[selectedMode];

  if (!shelter) {
    return (
      <div className="flex flex-col h-screen">
        <TopNavigation onNavigate={onNavigate} />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-slate-600">No shelter selected</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <TopNavigation 
        onNavigate={onNavigate} 
        showBackButton 
        onBack={() => onNavigate('application-status')}
        title="Directions"
      />
      
      <div className="flex-1 relative">
        {/* Map Area */}
        <div className="h-1/2 bg-slate-200 relative">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1717054507397-156d50aab097?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjBzaGVsdGVyJTIwc2FmZSUyMGhvdXNlfGVufDF8fHx8MTc1NzczMjQwOHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Route map"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-900 bg-opacity-30"></div>
          
          {/* Current Location (Blue Dot) */}
          <div className="absolute bottom-20 left-8 bg-blue-500 rounded-full w-4 h-4 shadow-lg border-2 border-white"></div>
          
          {/* Destination (Red Pin) */}
          <div className="absolute top-16 right-12 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-medium shadow-lg">
            <MapPin size={16} />
          </div>
          
          {/* Route Line Representation */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M 15 80 Q 30 60 50 40 Q 70 25 85 20"
              stroke="#3B82F6"
              strokeWidth="0.5"
              fill="none"
              strokeDasharray="2,1"
            />
          </svg>

          {/* Travel Metrics */}
          <div className="absolute top-4 left-4 bg-white rounded-xl p-3 shadow-lg">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-lg font-semibold text-slate-800">{currentMode.time}</div>
                <div className="text-xs text-slate-600">ETA</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-slate-800">{currentMode.distance}</div>
                <div className="text-xs text-slate-600">Distance</div>
              </div>
              <div className="text-2xl">{currentMode.icon}</div>
            </div>
          </div>
        </div>

        {/* Directions Card */}
        <div className="h-1/2 bg-white">
          <div className="p-4 border-b border-slate-200">
            <div className="flex items-center space-x-3 mb-3">
              <Navigation className="text-blue-600" size={20} />
              <h2 className="text-lg font-medium text-slate-800">Step-by-step directions</h2>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-600">
              <Route size={16} />
              <span>to {shelter.name}</span>
            </div>
          </div>
          
          <div className="p-4 flex-1 overflow-y-auto">
            <div className="space-y-4">
              {currentMode.steps.map((step, index) => (
                <div key={index} className="flex space-x-3">
                  <div className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <p className="text-slate-700 flex-1">{step}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Travel Mode Selection */}
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <div className="flex space-x-2">
              {(Object.keys(travelModes) as Array<keyof typeof travelModes>).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setSelectedMode(mode)}
                  className={`flex-1 flex flex-col items-center p-3 rounded-lg transition-colors ${
                    selectedMode === mode 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-xl mb-1">{travelModes[mode].icon}</span>
                  <span className="text-xs font-medium capitalize">{mode}</span>
                  <span className="text-xs opacity-75">{travelModes[mode].time}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}