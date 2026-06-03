import React, { useState } from 'react';
import { AlertTriangle, Shield, CheckCircle, Clock, Gift, Heart, Home, Users, MessageSquare, ChevronRight, Phone, Mail, MapPin, Globe, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import { Screen } from '../App';
import { TopNavigation } from './TopNavigation';
import { BottomNavigation } from './BottomNavigation';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface AlertsPageProps {
  onNavigate: (screen: Screen) => void;
}

export function AlertsPage({ onNavigate }: AlertsPageProps) {
  const [activeTab, setActiveTab] = useState<'recent' | 'shelter' | 'donations'>('recent');
  const [emergencyContactsExpanded, setEmergencyContactsExpanded] = useState(false);
  
  const notifications = [
    {
      id: 1,
      title: "Your donation was approved!",
      preview: "Your blanket donation has been matched with someone in need.",
      timestamp: "2 hours ago",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 2,
      title: "New shelter available near you",
      preview: "Community Center opened for emergency housing.",
      timestamp: "4 hours ago",
      icon: Shield,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 3,
      title: "Request update",
      preview: "Your food request is being reviewed by volunteers.",
      timestamp: "1 day ago",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];

  // Mock data for community updates
  const recentUpdates = [
    {
      id: 1,
      type: 'shelter_offer',
      user: 'Maria Santos',
      action: 'offered emergency shelter',
      detail: '3-bedroom house for families',
      time: '2 minutes ago',
      icon: Home,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      id: 2,
      type: 'donation',
      user: 'Carlos Rivera',
      action: 'donated',
      detail: '5 blankets and winter clothes',
      time: '15 minutes ago',
      icon: Gift,
      iconColor: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      id: 3,
      type: 'help_request',
      user: 'Ana Lopez',
      action: 'requested assistance',
      detail: 'Medical supplies for elderly',
      time: '1 hour ago',
      icon: Heart,
      iconColor: 'text-red-600',
      bgColor: 'bg-red-100'
    },
    {
      id: 4,
      type: 'shelter_filled',
      user: 'Community Center',
      action: 'shelter now full',
      detail: 'All 15 spaces occupied',
      time: '2 hours ago',
      icon: Users,
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  const shelterUpdates = [
    {
      id: 1,
      name: 'Rodriguez Family Home',
      location: 'Downtown Area',
      capacity: '2-4 people',
      status: 'available',
      amenities: ['Kitchen', 'Wi-Fi', 'Pet-friendly'],
      time: '10 minutes ago'
    },
    {
      id: 2,
      name: 'Community Church Hall',
      location: 'West District',
      capacity: '20+ people',
      status: 'available',
      amenities: ['Meals provided', 'Medical support'],
      time: '1 hour ago'
    },
    {
      id: 3,
      name: 'Safe House Network',
      location: 'Central Plaza',
      capacity: '5-8 people',
      status: 'full',
      amenities: ['24/7 security', 'Transportation'],
      time: '3 hours ago'
    }
  ];

  const donationUpdates = [
    {
      id: 1,
      type: 'offer',
      item: 'Winter Clothing Bundle',
      description: '10 jackets, hats, and gloves',
      user: 'Local Business Coalition',
      urgency: 'high',
      time: '5 minutes ago'
    },
    {
      id: 2,
      type: 'request',
      item: 'Baby Formula & Diapers',
      description: 'For families with infants',
      user: 'Emergency Response Team',
      urgency: 'critical',
      time: '20 minutes ago'
    },
    {
      id: 3,
      type: 'offer',
      item: 'Hot Meals Available',
      description: 'Fresh meals ready for pickup',
      user: 'Volunteer Kitchen',
      urgency: 'medium',
      time: '45 minutes ago'
    }
  ];

  return (
    <div className="flex flex-col h-screen">
      <TopNavigation onNavigate={onNavigate} />
      
      <div className="flex-1 overflow-y-auto">
        {/* Government Alert Banner */}
        <div className="bg-red-500 text-white p-4 m-4 rounded-xl shadow-lg">
          <div className="flex items-center space-x-3 mb-3">
            <AlertTriangle size={24} />
            <span className="font-semibold text-lg">GOVERNMENT ALERT</span>
          </div>
          <div className="mb-4">
            <h2 className="text-lg font-medium mb-2">Severe Weather Warning</h2>
            <p className="text-red-100">Seek shelter immediately. Strong winds and heavy rain expected in the next 2 hours.</p>
          </div>
          <Button 
            onClick={() => onNavigate('shelter')}
            className="bg-white text-red-600 hover:bg-red-50 w-full"
          >
            View Available Shelters
          </Button>
        </div>

        {/* Recent Notifications */}
        <div className="p-4">
          <h3 className="text-lg font-medium text-slate-800 mb-4">Recent Notifications</h3>
          <div className="space-y-3">
            {notifications.map((notification) => {
              const Icon = notification.icon;
              return (
                <div key={notification.id} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${notification.bgColor}`}>
                      <Icon size={20} className={notification.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-slate-800 truncate">
                        {notification.title}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1 line-clamp-2">
                        {notification.preview}
                      </p>
                      <span className="text-xs text-slate-500 mt-2 block">
                        {notification.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Community Updates Section */}
        <div className="p-4">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="p-6 pb-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-slate-800">Community Updates</h3>
                <Select value={activeTab} onValueChange={(value) => setActiveTab(value as 'recent' | 'shelter' | 'donations')}>
                  <SelectTrigger className="w-[180px] bg-slate-50 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">
                      <div className="flex items-center space-x-2">
                        <MessageSquare size={16} className="text-slate-600" />
                        <span>Recent Activity</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="shelter">
                      <div className="flex items-center space-x-2">
                        <Shield size={16} className="text-blue-600" />
                        <span>Shelter Updates</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="donations">
                      <div className="flex items-center space-x-2">
                        <Gift size={16} className="text-green-600" />
                        <span>Donations</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Content Area */}
              <div className="space-y-3">
                {activeTab === 'recent' && (
                  <>
                    {recentUpdates.map((update) => {
                      const IconComponent = update.icon;
                      return (
                        <div key={update.id} className="flex items-start space-x-3 p-3 hover:bg-slate-50 rounded-lg transition-colors">
                          <div className={`p-2 rounded-lg ${update.bgColor}`}>
                            <IconComponent className={update.iconColor} size={16} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-slate-800">
                              <span className="font-medium">{update.user}</span> {update.action}
                            </p>
                            <p className="text-sm text-slate-600 mt-1">{update.detail}</p>
                            <div className="flex items-center text-xs text-slate-500 mt-2">
                              <Clock size={12} className="mr-1" />
                              {update.time}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}

                {activeTab === 'shelter' && (
                  <>
                    {shelterUpdates.map((shelter) => (
                      <div key={shelter.id} className="p-3 border border-slate-200 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-medium text-slate-800">{shelter.name}</h4>
                            <p className="text-sm text-slate-600">{shelter.location}</p>
                          </div>
                          <Badge 
                            variant={shelter.status === 'available' ? 'default' : 'secondary'}
                            className={shelter.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                          >
                            {shelter.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600">Capacity: {shelter.capacity}</span>
                          <div className="flex items-center text-xs text-slate-500">
                            <Clock size={12} className="mr-1" />
                            {shelter.time}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {shelter.amenities.map((amenity, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {amenity}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </>
                )}

                {activeTab === 'donations' && (
                  <>
                    {donationUpdates.map((donation) => (
                      <div key={donation.id} className="p-3 border border-slate-200 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-medium text-slate-800">{donation.item}</h4>
                              <Badge 
                                variant={donation.type === 'offer' ? 'default' : 'secondary'}
                                className={donation.type === 'offer' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                              >
                                {donation.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-slate-600">{donation.description}</p>
                            <p className="text-xs text-slate-500 mt-1">by {donation.user}</p>
                          </div>
                          <Badge 
                            variant={donation.urgency === 'critical' ? 'destructive' : 'outline'}
                            className={
                              donation.urgency === 'critical' 
                                ? 'bg-red-100 text-red-800' 
                                : donation.urgency === 'high'
                                ? 'bg-orange-100 text-orange-800'
                                : 'bg-slate-100 text-slate-600'
                            }
                          >
                            {donation.urgency}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-xs text-slate-500">
                            <Clock size={12} className="mr-1" />
                            {donation.time}
                          </div>
                          {donation.type === 'request' && (
                            <Button size="sm" variant="outline" className="h-7 text-xs">
                              Help
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* View All Button */}
              <div className="pt-4 border-t border-slate-200 mt-4">
                <Button 
                  variant="ghost" 
                  className="w-full justify-between text-slate-600 hover:text-slate-800"
                  onClick={() => {
                    if (activeTab === 'shelter') onNavigate('shelter');
                    else if (activeTab === 'donations') onNavigate('sharing');
                    else onNavigate('alerts');
                  }}
                >
                  View All {activeTab === 'recent' ? 'Updates' : activeTab === 'shelter' ? 'Shelters' : 'Donations'}
                  <ChevronRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="p-4">
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
            <div 
              className="p-4 cursor-pointer hover:bg-slate-50 transition-colors"
              onClick={() => setEmergencyContactsExpanded(!emergencyContactsExpanded)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <Phone className="text-red-600" size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-800">Emergency Contacts</h4>
                    <p className="text-sm text-slate-600">Naga City emergency services</p>
                  </div>
                </div>
                {emergencyContactsExpanded ? (
                  <ChevronUp className="text-slate-400" size={20} />
                ) : (
                  <ChevronDown className="text-slate-400" size={20} />
                )}
              </div>
            </div>

            {emergencyContactsExpanded && (
              <div className="border-t border-slate-200 p-4 space-y-6 max-h-96 overflow-y-auto">
                {/* Emergency Hotline */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <Phone size={16} className="text-red-600" />
                    <h5 className="font-medium text-red-800">Emergency Hotline</h5>
                  </div>
                  <a 
                    href="tel:911"
                    className="inline-block bg-red-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
                  >
                    📞 911
                  </a>
                </div>

                {/* Government Offices */}
                <div>
                  <h5 className="font-medium text-slate-800 mb-3">Government Offices</h5>
                  <div className="space-y-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">CITY DISASTER RISK REDUCTION MANAGEMENT OFFICE</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+6354205298030603060" className="text-blue-600 hover:underline">(54) 205-2980 local 3060</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+639476330066" className="text-blue-600 hover:underline">+63 947-633-0066</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:cdrrmo@naga.gov.ph" className="text-green-600 hover:underline">cdrrmo@naga.gov.ph</a>
                        </div>
                        <div className="flex items-start space-x-2 mt-1">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">2nd Floor Social Development Center Bldg., City Hall Complex, J. Miranda Ave., Concepción Pequeña, Naga City</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">CITY SOCIAL WELFARE AND DEVELOPMENT OFFICE</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+635420529803040" className="text-blue-600 hover:underline">(54) 205-2980 local 3040</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:cswdo@naga.gov.ph" className="text-green-600 hover:underline">cswdo@naga.gov.ph</a>
                        </div>
                        <div className="flex items-start space-x-2 mt-1">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">G/F Social Development Center Bldg., City Hall Complex, J. Miranda Avenue, Concepción Pequeña, Naga City</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">SOLID WASTE MANAGEMENT OFFICE</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+639630894310" className="text-blue-600 hover:underline">+63 963-089-4310</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+6354881899" className="text-blue-600 hover:underline">(54) 881-8990</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:swmonaga17@yahoo.com" className="text-green-600 hover:underline">swmonaga17@yahoo.com</a>
                        </div>
                        <div className="flex items-start space-x-2 mt-1">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Naga City Motorpool Compound, Roxas Ave., Concepción Pequeña, Naga City</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Police */}
                <div>
                  <h5 className="font-medium text-slate-800 mb-3">Police Stations</h5>
                  <div className="space-y-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">NAGA CITY POLICE OFFICE</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09083254787" className="text-blue-600 hover:underline">0908-325-4787</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09087374228" className="text-blue-600 hover:underline">0908-737-4228</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Barlin St. Sta. Cruz, Naga City, Phil. 4400</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">CITY MOBILE FORCE COMPANY</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09083254787" className="text-blue-600 hover:underline">0908-325-4787</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09087374228" className="text-blue-600 hover:underline">0908-737-4228</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Zone 5 Km 7, Pacol, Naga City</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">POLICE STATION 1</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09985986083" className="text-blue-600 hover:underline">0998-598-6083</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">General Luna St., Zone 1, Brgy. Sta. Cruz, Naga City</span>
                        </div>
                        <p className="text-slate-600 text-xs mt-1">AOR: Abella, Dinaga, Igualdad, Sta. Cruz, Sabang, San Francisco</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">POLICE STATION 2</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09985986085" className="text-blue-600 hover:underline">0998-598-6085</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Panganiban Drive cor. Roxas Ave., Zone 6, Concepción Pequena, Naga City</span>
                        </div>
                        <p className="text-slate-600 text-xs mt-1">AOR: Concepción Grande, Concepción Pequena, Tinago</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">POLICE STATION 3</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09985986087" className="text-blue-600 hover:underline">0998-598-6087</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Peñafrancia Ave., Zone 1, Brgy. Peñafrancia, Naga City</span>
                        </div>
                        <p className="text-slate-600 text-xs mt-1">AOR: Bagumbayan Norte, Bag. Sur, Calauag, Liboton, San Felipe, Peñafrancia, Queborac</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">POLICE STATION 4</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09985986089" className="text-blue-600 hover:underline">0998-598-6089</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Nursery Road (Pacol to Cararayan) Brgy., Carolina, Naga City</span>
                        </div>
                        <p className="text-slate-600 text-xs mt-1">AOR: Carolina, Pacol, Panicuason, San Isidro</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">POLICE STATION 5</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09610452023" className="text-blue-600 hover:underline">0961-0452-0223</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Ninoy and Cory Aquino Ave., Zone 3, Brgy. Triangulo, Naga City</span>
                        </div>
                        <p className="text-slate-600 text-xs mt-1">AOR: Dayandang, Lerma, Mabulo, Tabuco, Triangulo</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">POLICE STATION 6</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09214751636" className="text-blue-600 hover:underline">0921-475-1636</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Zone 2 Cararayan, Naga City</span>
                        </div>
                        <p className="text-slate-600 text-xs mt-1">AOR: Balatas, Cararayan, Del Rosario</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fire Protection */}
                <div>
                  <h5 className="font-medium text-slate-800 mb-3">Fire Protection</h5>
                  <div className="space-y-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">BUREAU OF FIRE PROTECTION (NAGA CITY)</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09230839429" className="text-blue-600 hover:underline">09230839429</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09209861476" className="text-blue-600 hover:underline">09209861476</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">J. Miranda Ave., Zone 5, Brgy. Concepción Pequeña, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://web.facebook.com/profile.php?id=61574094959343" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Facebook</a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">CHIN PO TONG VOLUNTEER FIRE BRIGADE</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09102968888" className="text-blue-600 hover:underline">0910-2968-888</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09568112000" className="text-blue-600 hover:underline">095-6811-2000</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Carnation St., Zone 4, Brgy. Triangulo, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://www.facebook.com/CPTVFB/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Facebook</a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">NAGA WHITE (NAGA CITY FILIPINO-CHINESE VOLUNTEER FIREFIGHTERS INC.)</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09173081800" className="text-blue-600 hover:underline">09173081800</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Mayflower St cor. San Leandro St., Zone 5, Brgy. Concepción Pequeña, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://www.facebook.com/Naga-White-Naga-City-Filipino-Chinese-Volunteer-Firefighters-inc-139901936392/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Facebook</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hospitals */}
                <div>
                  <h5 className="font-medium text-slate-800 mb-3">Hospitals & Medical Centers</h5>
                  <div className="space-y-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">NAGA CITY GENERAL HOSPITAL</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:ncgh@naga.gov.ph" className="text-green-600 hover:underline">ncgh@naga.gov.ph</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Leon SA Aureus St., Batalas, Naga City</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">OUR LADY OF LOURDES INFIRMARY</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Km. 12, Brgy. Carolina, Naga City</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">BICOL MEDICAL CENTER</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:054472612531" className="text-blue-600 hover:underline">EMERGENCY HOTLINE (054) 472 6125 to 31</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:bmc.nagacity@gmail.com" className="text-green-600 hover:underline">bmc.nagacity@gmail.com</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Panganiban Drive cor. J. Miranda Ave., Zone 5, Concepción Pequena, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://bmc.doh.gov.ph/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Website</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://www.facebook.com/BicolMedicalCenter/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Facebook</a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">BICOL ACCESS HEALTH CENTRUM</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09399833522" className="text-blue-600 hover:underline">0939-983-3522</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:comms@accesshealth.com.ph" className="text-green-600 hover:underline">comms@accesshealth.com.ph</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Central Business District II, Zone 4, Brgy. Triangulo, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="http://accesshealth.com.ph/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Website</a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">NICC HOSPITAL</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+635447500000" className="text-blue-600 hover:underline">(+63 54) 475 00 00</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+639178941647" className="text-blue-600 hover:underline">(+63) 917 894 16 47</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Roxas Avenue, (Diversion Road), Zone 3, Brgy. Triangulo, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="http://www.niccdoctorshospital.com/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Website</a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">DR. NILO O. ROA MEMORIAL FOUNDATION HOSPITAL</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+635447229998" className="text-blue-600 hover:underline">(54) 472-29-98</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Dimasalang St., Zone 3, Brgy. San Francisco, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://www.facebook.com/NiloRoaHospital/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Facebook</a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">ST. JOHN HOSPITAL, INC.</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+635447224521" className="text-blue-600 hover:underline">(054) 472 4521</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Panganiban Drive, Zone 7, Brgy. Tinago, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://www.facebook.com/St-John-Hospital-Naga-City-121528031850133/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Facebook</a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">USI MOTHER SETON HOSPITAL</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Roxas Avenue (Diversion Road), Zone 3, Brgy. Triangulo, Naga City</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">PHILIPPINE RED CROSS CAMARINES SUR</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09516524563" className="text-blue-600 hover:underline">0951 652 4563</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:camarines.sur@redcross.org.ph" className="text-green-600 hover:underline">camarines.sur@redcross.org.ph</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Panganiban Dr, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="redcross.org.ph" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Website</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Weather */}
                <div>
                  <h5 className="font-medium text-slate-800 mb-3">Weather Information</h5>
                  <div className="space-y-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">PAGASA</h6>
                      <p className="text-xs text-slate-600">Philippine Atmospheric, Geophysical and Astronomical Services Administration (PAGASA)</p>
                    </div>
                  </div>
                </div>

                {/* Utilities */}
                <div>
                  <h5 className="font-medium text-slate-800 mb-3">Utilities & Infrastructure</h5>
                  <div className="space-y-3">
                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">CAMARINES SUR ELECTRIC COOPERATIVE II (CASURECO II)</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:054205290" className="text-blue-600 hover:underline">(054)-205-2900</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:casurecoii@yahoo.com" className="text-green-600 hover:underline">casurecoii@yahoo.com</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">del Rosario, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://facebook.com/CASURECOII" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Facebook</a>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">GENERAL SERVICES OFFICE (STREETLIGHT) - CITY GOVERNMENT OF NAGA</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:054205298032003200" className="text-blue-600 hover:underline">(054) 205-2980 loc 3200</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:+639481083489" className="text-blue-600 hover:underline">+63 9481083489</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">Old LTO Building., City Hall Complex, Ma. Cristina St., Concepción Pequeña, Naga City</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 rounded-lg p-3">
                      <h6 className="font-medium text-slate-800 text-sm mb-2">METRO NAGA WATER DISTRICT</h6>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09674853675" className="text-blue-600 hover:underline">0967-485-3675 (Globe)</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:09196486365" className="text-blue-600 hover:underline">0919 648 6365 (Smart)</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone size={12} className="text-blue-600" />
                          <a href="tel:05420630440" className="text-blue-600 hover:underline">054 206 3040 Landline</a>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={12} className="text-green-600" />
                          <a href="mailto:mnwaterdistrict@mnwd.gov.ph" className="text-green-600 hover:underline">mnwaterdistrict@mnwd.gov.ph</a>
                        </div>
                        <div className="flex items-start space-x-2">
                          <MapPin size={12} className="text-slate-500 mt-0.5" />
                          <span className="text-slate-600">#40 J. Miranda Avenue, Naga City</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Globe size={12} className="text-purple-600" />
                          <a href="https://www.mnwd.gov.ph/" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline text-xs">Website</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNavigation currentScreen="alerts" onNavigate={onNavigate} />
    </div>
  );
}