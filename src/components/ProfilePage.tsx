import React from 'react';
import { User, Settings, HelpCircle, LogOut, ChevronRight, Shield, Bell, Heart } from 'lucide-react';
import { Screen } from '../App';
import { TopNavigation } from './TopNavigation';
import { BottomNavigation } from './BottomNavigation';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ProfilePageProps {
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

export function ProfilePage({ onNavigate, onLogout }: ProfilePageProps) {
  const accountItems = [
    {
      icon: Settings,
      label: 'Account Settings',
      description: 'Edit your personal information and preferences',
      onClick: () => onNavigate('edit-profile'),
      hasChevron: true,
      ariaLabel: 'Go to account settings page'
    },
    {
      icon: Bell,
      label: 'Notification Settings',
      description: 'Manage alerts and notification preferences',
      onClick: () => console.log('Notifications'),
      hasChevron: true,
      ariaLabel: 'Manage notification settings'
    },
    {
      icon: Shield,
      label: 'Privacy & Security',
      description: 'Control your privacy and security settings',
      onClick: () => console.log('Privacy'),
      hasChevron: true,
      ariaLabel: 'Manage privacy and security settings'
    }
  ];

  const supportItems = [
    {
      icon: HelpCircle,
      label: 'Help & Support',
      description: 'Get help and contact support',
      onClick: () => console.log('Help'),
      hasChevron: true,
      ariaLabel: 'Get help and support'
    },
    {
      icon: Heart,
      label: 'About NagaBayanihan',
      description: 'Learn more about our community mission',
      onClick: () => console.log('About'),
      hasChevron: true,
      ariaLabel: 'Learn about Good Sanarium'
    }
  ];

  const dangerItems = [
    {
      icon: LogOut,
      label: 'Log Out',
      description: 'Sign out of your account',
      onClick: onLogout,
      textColor: 'text-red-600',
      bgColor: 'hover:bg-red-50',
      ariaLabel: 'Log out of your account'
    }
  ];

  const renderMenuSection = (items: typeof accountItems, title: string, sectionId: string) => (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-4">
      <div className="px-4 py-3 border-b border-slate-100 bg-slate-50">
        <h3 className="font-medium text-slate-800">{title}</h3>
      </div>
      <div role="list" aria-labelledby={sectionId}>
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={item.onClick}
              role="listitem"
              aria-label={item.ariaLabel}
              className={`w-full flex items-center space-x-3 p-4 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset ${
                item.bgColor || 'hover:bg-slate-50'
              } ${index < items.length - 1 ? 'border-b border-slate-100' : ''}`}
            >
              <Icon size={20} className={item.textColor || 'text-slate-600'} />
              <div className="flex-1 text-left">
                <div className={`font-medium ${item.textColor || 'text-slate-800'}`}>
                  {item.label}
                </div>
                {item.description && (
                  <div className="text-sm text-slate-500 mt-1">{item.description}</div>
                )}
              </div>
              {item.hasChevron && (
                <ChevronRight size={16} className="text-slate-400" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-screen">
      <TopNavigation onNavigate={onNavigate} />
      
      <div className="flex-1 overflow-y-auto p-4">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-6">
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="w-16 h-16">
              <AvatarImage src="/placeholder-avatar.jpg" alt="Profile picture" />
              <AvatarFallback className="bg-blue-100 text-blue-600" aria-label="User avatar">
                <User size={24} />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-slate-800">John Doe</h2>
              <p className="text-slate-600">Member since January 2024</p>
              <Badge variant="secondary" className="mt-2 bg-green-100 text-green-800">
                Verified Helper
              </Badge>
            </div>
          </div>
          <Button 
            variant="outline" 
            className="w-full focus:ring-2 focus:ring-blue-500"
            onClick={() => onNavigate('edit-profile')}
            aria-label="Edit your profile information"
          >
            Edit Profile
          </Button>
        </div>

        {/* Activity Summary */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-6">
          <h3 className="text-lg font-medium text-slate-800 mb-4">Your Community Impact</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-semibold text-green-600" aria-label="5 items donated">5</div>
              <div className="text-sm text-slate-600">Items Donated</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-semibold text-blue-600" aria-label="2 people helped">2</div>
              <div className="text-sm text-slate-600">People Helped</div>
            </div>
          </div>
        </div>

        {/* Account Settings Section */}
        {renderMenuSection(accountItems, "Account", "account-section")}

        {/* Support Section */}
        {renderMenuSection(supportItems, "Support", "support-section")}

        {/* Danger Zone Section */}
        {renderMenuSection(dangerItems, "Account Actions", "danger-section")}

        {/* App Info */}
        <div className="mt-6 text-center" role="contentinfo">
          <p className="text-sm text-slate-500">NagaBayanihan v1.0.0</p>
          <p className="text-xs text-slate-400 mt-1">Building stronger communities together</p>
        </div>
      </div>

      <BottomNavigation currentScreen="profile" onNavigate={onNavigate} />
    </div>
  );
}