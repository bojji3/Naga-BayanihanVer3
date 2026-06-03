import image_9d8ca905e25727fbb460978087115bfa2a949f5d from 'figma:asset/9d8ca905e25727fbb460978087115bfa2a949f5d.png';
import React, { useState } from 'react';
import { Gift, Shield, Heart, Home, Users, Clock, ChevronRight, AlertTriangle, CheckCircle, MessageSquare, ChevronDown, Bell } from 'lucide-react';
import { Screen } from '../App';
import { TopNavigation } from './TopNavigation';
import { BottomNavigation } from './BottomNavigation';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Alert, AlertDescription } from './ui/alert';

interface HomePageProps {
  onNavigate: (screen: Screen) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {





  return (
    <div className="flex flex-col h-screen">
      <TopNavigation onNavigate={onNavigate} />
      
      <div className="flex-1 overflow-y-auto">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-blue-50 to-green-50 p-6 text-center">
          <div className="mb-4">
            <ImageWithFallback
              src={image_9d8ca905e25727fbb460978087115bfa2a949f5d}
              alt="Community support"
              className="w-32 h-32 rounded-full mx-auto object-cover mb-4"
            />
          </div>
          <h1 className="text-2xl font-semibold text-slate-800 mb-2">
            Welcome to NagaBayanihan
          </h1>
          <p className="text-slate-600 text-lg">
            Community Support in Times of Need
          </p>
        </div>

        {/* Alert Notification */}
        <div className="p-6 pb-0">
          <Alert className="border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <strong>Weather Alert:</strong> Heavy rainfall expected in the next 24 hours. Stay prepared and check emergency supplies.
            </AlertDescription>
          </Alert>
        </div>

        {/* Action Cards */}
        <div className="p-6 space-y-4">
          <div
            onClick={() => onNavigate('sharing')}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-[104px]"
          >
            <div className="flex items-center space-x-4 h-full">
              <div className="bg-green-100 p-3 rounded-xl">
                <Gift className="text-green-600" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-slate-800">Share Goods</h3>
                <p className="text-slate-600">Donate or request essential items</p>
              </div>
            </div>
          </div>

          <div
            onClick={() => onNavigate('shelter')}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-[104px]"
          >
            <div className="flex items-center space-x-4 h-full">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Shield className="text-blue-600" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-slate-800">Emergency Shelter</h3>
                <p className="text-slate-600">Find or offer safe shelter during alerts</p>
              </div>
            </div>
          </div>

          <div
            onClick={() => onNavigate('alerts')}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer h-[104px]"
          >
            <div className="flex items-center space-x-4 h-full">
              <div className="bg-orange-100 p-3 rounded-xl">
                <Bell className="text-orange-600" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-slate-800">Community Updates</h3>
                <p className="text-slate-600">View recent activity and notifications</p>
              </div>
            </div>
          </div>
        </div>



        {/* Enhanced Community Impact */}
        <div className="p-6 pt-0 pb-8">
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-slate-800">Community Impact</h3>
              <Badge className="bg-green-100 text-green-800">
                24h Active
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-semibold text-green-600">247</div>
                <div className="text-sm text-slate-600">Items Shared</div>
                <div className="text-xs text-green-600 mt-1">+12 today</div>
              </div>
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-2xl font-semibold text-blue-600">89</div>
                <div className="text-sm text-slate-600">People Helped</div>
                <div className="text-xs text-blue-600 mt-1">+8 today</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <div className="text-2xl font-semibold text-orange-600">15</div>
                <div className="text-sm text-slate-600">Active Shelters</div>
                <div className="text-xs text-orange-600 mt-1">3 available</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-2xl font-semibold text-purple-600">156</div>
                <div className="text-sm text-slate-600">Active Members</div>
                <div className="text-xs text-purple-600 mt-1">online now</div>
              </div>
            </div>
            
            {/* Recent Success Story */}
            <div className="mt-4 p-3 bg-slate-50 rounded-lg border-l-4 border-green-500">
              <div className="flex items-start space-x-2">
                <CheckCircle className="text-green-600 mt-0.5" size={16} />
                <div>
                  <p className="text-sm font-medium text-slate-800">Recent Success</p>
                  <p className="text-xs text-slate-600 mt-1">
                    The Martinez family found safe shelter through our community network during last week's storm.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation currentScreen="home" onNavigate={onNavigate} />
    </div>
  );
}