import React from 'react';
import { Clock, CheckCircle, XCircle, MapPin, Navigation } from 'lucide-react';
import { Screen } from '../App';
import { TopNavigation } from './TopNavigation';
import { BottomNavigation } from './BottomNavigation';
import { Button } from './ui/button';

interface ApplicationStatusPageProps {
  onNavigate: (screen: Screen) => void;
  status: 'pending' | 'approved' | 'rejected' | null;
  shelter: any;
  onStatusChange: (status: 'pending' | 'approved' | 'rejected' | null) => void;
}

export function ApplicationStatusPage({ onNavigate, status, shelter, onStatusChange }: ApplicationStatusPageProps) {
  const getStatusInfo = () => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          color: 'text-orange-600',
          bgColor: 'bg-orange-50',
          title: 'Application Under Review',
          message: 'Your shelter application is being reviewed by our team. You will be notified once a decision is made.'
        };
      case 'approved':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          title: 'Application Approved',
          message: 'Great news! Your shelter application has been approved. Please arrive at the designated time.'
        };
      case 'rejected':
        return {
          icon: XCircle,
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          title: 'Application Not Approved',
          message: 'Unfortunately, this shelter is at capacity. We are reviewing other available options for you.'
        };
      default:
        return null;
    }
  };

  const statusInfo = getStatusInfo();
  
  if (!statusInfo || !shelter) {
    return (
      <div className="flex flex-col h-screen">
        <TopNavigation onNavigate={onNavigate} />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-slate-600">No application found</p>
        </div>
        <BottomNavigation currentScreen="shelter" onNavigate={onNavigate} />
      </div>
    );
  }

  const StatusIcon = statusInfo.icon;

  const handleFindAnother = () => {
    onStatusChange(null);
    onNavigate('shelter');
  };

  return (
    <div className="flex flex-col h-screen">
      <TopNavigation 
        onNavigate={onNavigate} 
        showBackButton 
        onBack={() => onNavigate('shelter')}
        title="Application Status"
      />
      
      <div className="flex-1 overflow-y-auto p-4">
        {/* Status Indicator */}
        <div className={`${statusInfo.bgColor} rounded-2xl p-6 mb-6`}>
          <div className="flex items-center justify-center mb-4">
            <div className={`p-4 rounded-full bg-white`}>
              <StatusIcon size={32} className={statusInfo.color} />
            </div>
          </div>
          <h1 className="text-xl font-semibold text-center text-slate-800 mb-2">
            {statusInfo.title}
          </h1>
          <p className="text-center text-slate-600">
            {statusInfo.message}
          </p>
        </div>

        {/* Shelter Details */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-6">
          <h2 className="text-lg font-medium text-slate-800 mb-4">Shelter Details</h2>
          <div className="space-y-3">
            <div>
              <p className="font-medium text-slate-800">{shelter.name}</p>
              <div className="flex items-center space-x-1 text-slate-600 mt-1">
                <MapPin size={14} />
                <span className="text-sm">{shelter.address}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-100">
              <p className="text-sm text-slate-600">Expected Stay Duration</p>
              <p className="font-medium text-slate-800">Up to 7 days</p>
            </div>
          </div>
        </div>

        {/* Closed Status Message */}
        {status === 'pending' && (
          <div className="bg-slate-100 rounded-2xl p-4 mb-6">
            <p className="text-center text-slate-600">
              <strong>This post is now closed for further applications.</strong>
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          {status === 'approved' && (
            <>
              <Button 
                onClick={() => onNavigate('route-finding')}
                className="w-full bg-blue-600 hover:bg-blue-700"
                size="lg"
              >
                <Navigation size={20} className="mr-2" />
                View Directions
              </Button>
              <Button 
                variant="outline"
                className="w-full border-green-600 text-green-600 hover:bg-green-50"
                size="lg"
              >
                <CheckCircle size={20} className="mr-2" />
                Confirm Your Spot
              </Button>
            </>
          )}
          
          {status === 'rejected' && (
            <Button 
              onClick={handleFindAnother}
              className="w-full bg-blue-600 hover:bg-blue-700"
              size="lg"
            >
              Find Another Shelter
            </Button>
          )}
          
          {status === 'pending' && (
            <div className="bg-blue-50 rounded-xl p-4">
              <p className="text-sm text-blue-800 text-center">
                We'll send you a notification as soon as we have an update on your application.
              </p>
            </div>
          )}
        </div>

        {/* Emergency Contact */}
        <div className="mt-8 bg-slate-50 rounded-xl p-4">
          <h3 className="font-medium text-slate-800 mb-2">Need Immediate Help?</h3>
          <p className="text-sm text-slate-600 mb-3">
            If this is an emergency, please contact emergency services immediately.
          </p>
          <Button variant="outline" size="sm" className="text-red-600 border-red-600">
            Call 911
          </Button>
        </div>
      </div>

      <BottomNavigation currentScreen="shelter" onNavigate={onNavigate} />
    </div>
  );
}