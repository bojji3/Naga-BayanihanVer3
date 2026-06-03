import React, { useState, useMemo } from 'react';
import { MapPin, Users, Filter, Home, Plus, XCircle, Lock, ChevronDown, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Screen } from '../App';
import { TopNavigation } from './TopNavigation';
import { BottomNavigation } from './BottomNavigation';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ShelterPageProps {
  onNavigate: (screen: Screen) => void;
  onApplicationSubmit: (shelter: any) => void;
  applicationStatus?: 'pending' | 'approved' | 'rejected' | null;
  selectedShelter?: any;
}

type FilterOption = 'all' | 'available' | 'occupied' | 'closed';

export function ShelterPage({ onNavigate, onApplicationSubmit, applicationStatus, selectedShelter: appliedShelter }: ShelterPageProps) {
  const [isApplicationOpen, setIsApplicationOpen] = useState(false);
  const [isOfferShelterOpen, setIsOfferShelterOpen] = useState(false);
  const [selectedShelter, setSelectedShelter] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [filterOption, setFilterOption] = useState<FilterOption>('all');
  const [applicationData, setApplicationData] = useState({
    fullName: '',
    numberOfPeople: '',
    specialNeeds: ''
  });
  const [offerShelterData, setOfferShelterData] = useState({
    shelterName: '',
    address: '',
    capacity: '',
    description: '',
    amenities: '',
    contactInfo: ''
  });

  const shelters = [
    {
      id: 1,
      name: "Community Center",
      address: "123 Main St, Downtown",
      distance: "0.8 km",
      capacity: "15 spots available",
      status: "available",
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    {
      id: 2,
      name: "Riverside Church",
      address: "456 River Ave, Riverside",
      distance: "1.2 km", 
      capacity: "Full capacity",
      status: "occupied",
      occupiedSince: "2 hours ago",
      coordinates: { lat: 40.7589, lng: -73.9851 }
    },
    {
      id: 3,
      name: "City Hall Emergency Center",
      address: "789 Government Pl, City Center",
      distance: "2.1 km",
      capacity: "25 spots available", 
      status: "available",
      coordinates: { lat: 40.7505, lng: -73.9934 }
    },
    {
      id: 4,
      name: "School Gymnasium",
      address: "321 School Rd, Westside",
      distance: "2.8 km",
      capacity: "Temporarily closed",
      status: "closed",
      closedReason: "Under maintenance",
      coordinates: { lat: 40.7282, lng: -74.0776 }
    },
    {
      id: 5,
      name: "Safe Haven Home",
      address: "567 Elm Street, Northside",
      distance: "3.2 km",
      capacity: "At capacity - 6/6 people",
      status: "occupied",
      occupiedSince: "4 hours ago",
      coordinates: { lat: 40.7831, lng: -73.9712 }
    },
    {
      id: 6,
      name: "Emergency Youth Center",
      address: "890 Oak Ave, Eastside",
      distance: "3.5 km",
      capacity: "Closed for repairs",
      status: "closed",
      closedReason: "Storm damage repairs",
      coordinates: { lat: 40.7411, lng: -73.9897 }
    }
  ];

  const filteredShelters = useMemo(() => {
    if (filterOption === 'all') return shelters;
    return shelters.filter(shelter => shelter.status === filterOption);
  }, [filterOption]);

  const getFilterLabel = () => {
    switch (filterOption) {
      case 'available': return 'Available Only';
      case 'occupied': return 'Occupied Only';
      case 'closed': return 'Closed Only';
      default: return 'All Shelters';
    }
  };

  const getFilterCount = () => {
    if (filterOption === 'all') return shelters.length;
    return shelters.filter(shelter => shelter.status === filterOption).length;
  };

  const handleApply = (shelter: any) => {
    setSelectedShelter(shelter);
    setIsApplicationOpen(true);
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      
      // Create a timeout promise
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timed out')), 10000)
      );
      
      // Simulate async operation with timeout
      const operationPromise = new Promise(resolve => setTimeout(resolve, 1000));
      
      await Promise.race([operationPromise, timeoutPromise]);
      
      onApplicationSubmit(selectedShelter);
      setIsApplicationOpen(false);
      setApplicationData({ fullName: '', numberOfPeople: '', specialNeeds: '' });
    } catch (error) {
      console.error('Error submitting application:', error);
      // In a real app, you would show a toast notification here
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmitShelterOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsSubmitting(true);
      
      // Create a timeout promise
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timed out')), 10000)
      );
      
      // Handle shelter offer submission
      console.log('Shelter offer submitted:', offerShelterData);
      
      // Simulate async operation with timeout
      const operationPromise = new Promise(resolve => setTimeout(resolve, 1000));
      
      await Promise.race([operationPromise, timeoutPromise]);
      
      setIsOfferShelterOpen(false);
      setOfferShelterData({
        shelterName: '',
        address: '',
        capacity: '',
        description: '',
        amenities: '',
        contactInfo: ''
      });
      // You could add a toast notification here
    } catch (error) {
      console.error('Error submitting shelter offer:', error);
      // In a real app, you would show a toast notification here
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <TopNavigation onNavigate={onNavigate} />
      
      <div className="flex-1 overflow-y-auto">
        {/* Tabs Navigation */}
        <Tabs defaultValue="shelter" className="h-full flex flex-col">
          <div className="border-b border-slate-200 px-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="shelter">Emergency Shelter</TabsTrigger>
              <TabsTrigger value="activity">My Activity</TabsTrigger>
            </TabsList>
          </div>

          {/* Emergency Shelter Tab */}
          <TabsContent value="shelter" className="flex-1 overflow-y-auto m-0">
            {/* Map View */}
            <div className="h-64 bg-slate-200 relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1717054507397-156d50aab097?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbWVyZ2VuY3klMjBzaGVsdGVyJTIwc2FmZSUyMGhvdXNlfGVufDF8fHx8MTc1NzczMjQwOHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Emergency shelter"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900 bg-opacity-50"></div>
              
              {/* Map Pins */}
              {filteredShelters.map((shelter, index) => {
                const originalIndex = shelters.findIndex(s => s.id === shelter.id);
                return (
                  <div
                    key={shelter.id}
                    className={`absolute text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-medium shadow-lg ${
                      shelter.status === 'available' 
                        ? 'bg-green-500' 
                        : shelter.status === 'occupied' 
                        ? 'bg-red-500' 
                        : 'bg-gray-500'
                    }`}
                    style={{
                      left: `${20 + originalIndex * 12}%`,
                      top: `${30 + (originalIndex % 3) * 15}%`
                    }}
                  >
                    {originalIndex + 1}
                  </div>
                );
              })}
              
              {/* Current Location */}
              <div className="absolute bottom-8 left-8 bg-blue-500 rounded-full w-4 h-4 shadow-lg"></div>
              
              {/* Filter Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    size="sm"
                    className="absolute top-4 right-4 bg-white text-slate-600 hover:bg-slate-50"
                  >
                    <Filter size={16} className="mr-1" />
                    {getFilterLabel()}
                    <ChevronDown size={14} className="ml-1" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem 
                    onClick={() => setFilterOption('all')}
                    className={filterOption === 'all' ? 'bg-slate-100' : ''}
                  >
                    <span className="flex-1">All Shelters</span>
                    <span className="text-slate-500 text-sm">{shelters.length}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setFilterOption('available')}
                    className={filterOption === 'available' ? 'bg-slate-100' : ''}
                  >
                    <span className="flex-1 text-green-600">Available Only</span>
                    <span className="text-slate-500 text-sm">
                      {shelters.filter(s => s.status === 'available').length}
                    </span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setFilterOption('occupied')}
                    className={filterOption === 'occupied' ? 'bg-slate-100' : ''}
                  >
                    <span className="flex-1 text-red-600">Occupied Only</span>
                    <span className="text-slate-500 text-sm">
                      {shelters.filter(s => s.status === 'occupied').length}
                    </span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => setFilterOption('closed')}
                    className={filterOption === 'closed' ? 'bg-slate-100' : ''}
                  >
                    <span className="flex-1 text-gray-600">Closed Only</span>
                    <span className="text-slate-500 text-sm">
                      {shelters.filter(s => s.status === 'closed').length}
                    </span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Action Buttons */}
            <div className="p-4 border-b border-slate-200">
              <Button 
                onClick={() => setIsOfferShelterOpen(true)}
                className="w-full bg-green-600 hover:bg-green-700"
                size="lg"
              >
                <Home size={20} className="mr-2" />
                Offer Your Shelter
              </Button>
            </div>

            {/* Shelter List */}
            <div className="p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium text-slate-800">Available Shelters</h2>
                <div className="text-sm text-slate-600">
                  {getFilterCount()} of {shelters.length} shelters
                </div>
              </div>
              
              {filterOption !== 'all' && (
                <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-blue-800">
                      Showing: <strong>{getFilterLabel()}</strong>
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setFilterOption('all')}
                      className="text-xs h-7 text-blue-600 border-blue-200 hover:bg-blue-100"
                    >
                      Clear Filter
                    </Button>
                  </div>
                </div>
              )}
              
              {filteredShelters.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-slate-400 mb-2">
                    <Filter size={48} className="mx-auto mb-3" />
                  </div>
                  <p className="text-slate-600 mb-1">No shelters found</p>
                  <p className="text-sm text-slate-500">
                    Try adjusting your filter or check back later
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredShelters.map((shelter) => (
                  <div key={shelter.id} className={`bg-white rounded-xl p-4 border shadow-sm ${
                    shelter.status === 'available' 
                      ? 'border-slate-200' 
                      : shelter.status === 'occupied' 
                      ? 'border-red-200 bg-red-50' 
                      : 'border-gray-200 bg-gray-50'
                  }`}>
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-slate-800">{shelter.name}</h3>
                          <Badge 
                            variant={shelter.status === 'available' ? 'default' : 'secondary'}
                            className={
                              shelter.status === 'available' 
                                ? 'bg-green-100 text-green-800 hover:bg-green-100' 
                                : shelter.status === 'occupied' 
                                ? 'bg-red-100 text-red-800 hover:bg-red-100' 
                                : 'bg-gray-100 text-gray-800 hover:bg-gray-100'
                            }
                          >
                            {shelter.status === 'available' && 'Available'}
                            {shelter.status === 'occupied' && 'Occupied'}
                            {shelter.status === 'closed' && 'Closed'}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-slate-600 mt-1">
                          <MapPin size={14} />
                          <span>{shelter.address}</span>
                        </div>
                        {shelter.status === 'occupied' && shelter.occupiedSince && (
                          <div className="flex items-center space-x-1 text-xs text-red-600 mt-1">
                            <Lock size={12} />
                            <span>Occupied since {shelter.occupiedSince}</span>
                          </div>
                        )}
                        {shelter.status === 'closed' && shelter.closedReason && (
                          <div className="flex items-center space-x-1 text-xs text-gray-600 mt-1">
                            <XCircle size={12} />
                            <span>{shelter.closedReason}</span>
                          </div>
                        )}
                      </div>
                      <span className="text-sm text-slate-500">{shelter.distance}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1 text-sm">
                        <Users size={14} />
                        <span className={
                          shelter.status === 'available' 
                            ? 'text-green-600' 
                            : shelter.status === 'occupied' 
                            ? 'text-red-600' 
                            : 'text-gray-600'
                        }>
                          {shelter.capacity}
                        </span>
                      </div>
                      <Button 
                        onClick={() => handleApply(shelter)}
                        disabled={shelter.status !== 'available'}
                        className={
                          shelter.status === 'available'
                            ? 'bg-blue-600 hover:bg-blue-700'
                            : 'bg-gray-400 cursor-not-allowed'
                        }
                      >
                        {shelter.status === 'available' 
                          ? 'Apply for Shelter' 
                          : shelter.status === 'occupied' 
                          ? 'Currently Full' 
                          : 'Unavailable'
                        }
                      </Button>
                    </div>
                  </div>
                ))}
                </div>
              )}
            </div>
          </TabsContent>

          {/* My Activity Tab */}
          <TabsContent value="activity" className="flex-1 overflow-y-auto m-0 p-4">
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-slate-800 mb-3">Shelter Applications</h3>
                
                {applicationStatus && appliedShelter ? (
                  <div className={`rounded-xl p-4 border ${
                    applicationStatus === 'pending' 
                      ? 'bg-orange-50 border-orange-200' 
                      : applicationStatus === 'approved'
                      ? 'bg-green-50 border-green-200'
                      : 'bg-red-50 border-red-200'
                  }`}>
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-lg ${
                        applicationStatus === 'pending' 
                          ? 'bg-orange-100' 
                          : applicationStatus === 'approved'
                          ? 'bg-green-100'
                          : 'bg-red-100'
                      }`}>
                        {applicationStatus === 'pending' && <Clock className="text-orange-600" size={20} />}
                        {applicationStatus === 'approved' && <CheckCircle className="text-green-600" size={20} />}
                        {applicationStatus === 'rejected' && <AlertCircle className="text-red-600" size={20} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-slate-800">Shelter Application</h4>
                          <Badge 
                            variant="secondary"
                            className={
                              applicationStatus === 'pending' 
                                ? 'bg-orange-100 text-orange-800 hover:bg-orange-100' 
                                : applicationStatus === 'approved'
                                ? 'bg-green-100 text-green-800 hover:bg-green-100'
                                : 'bg-red-100 text-red-800 hover:bg-red-100'
                            }
                          >
                            {applicationStatus === 'pending' && 'Pending Review'}
                            {applicationStatus === 'approved' && 'Approved'}
                            {applicationStatus === 'rejected' && 'Declined'}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">
                          <strong>{appliedShelter.name}</strong> - {appliedShelter.address}
                        </p>
                        <p className="text-xs text-slate-500">
                          {applicationStatus === 'pending' && 'Your application is being reviewed. You will be notified once a decision is made.'}
                          {applicationStatus === 'approved' && 'Your application has been approved! You can now proceed to the shelter.'}
                          {applicationStatus === 'rejected' && 'Your application was not approved. You can apply to other available shelters.'}
                        </p>
                        {applicationStatus === 'approved' && (
                          <div className="mt-3">
                            <Button 
                              onClick={() => onNavigate('route-finding')}
                              size="sm"
                              className="bg-blue-600 hover:bg-blue-700"
                            >
                              Get Directions
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl p-6 border border-slate-200 bg-slate-50 text-center">
                    <div className="text-slate-400 mb-2">
                      <Clock size={32} className="mx-auto mb-3" />
                    </div>
                    <p className="text-slate-600 mb-1">No Active Applications</p>
                    <p className="text-sm text-slate-500">
                      Apply for shelter from the Emergency Shelter tab to track your application status here.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Application Modal */}
      <Dialog open={isApplicationOpen} onOpenChange={setIsApplicationOpen}>
        <DialogContent className="mx-4">
          <DialogHeader>
            <DialogTitle>Shelter Application</DialogTitle>
            <DialogDescription>
              Apply for emergency shelter at the selected location. Please fill out all required information.
            </DialogDescription>
          </DialogHeader>
          {selectedShelter && (
            <div className="mb-4 p-3 bg-slate-50 rounded-lg">
              <p className="font-medium text-slate-800">{selectedShelter.name}</p>
              <p className="text-sm text-slate-600">{selectedShelter.address}</p>
            </div>
          )}
          <form onSubmit={handleSubmitApplication} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <Input
                value={applicationData.fullName}
                onChange={(e) => setApplicationData({ ...applicationData, fullName: e.target.value })}
                placeholder="Enter your full name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Number of People</label>
              <Input
                type="number"
                min="1"
                value={applicationData.numberOfPeople}
                onChange={(e) => setApplicationData({ ...applicationData, numberOfPeople: e.target.value })}
                placeholder="How many people need shelter?"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Special Needs</label>
              <Textarea
                value={applicationData.specialNeeds}
                onChange={(e) => setApplicationData({ ...applicationData, specialNeeds: e.target.value })}
                placeholder="Any medical conditions, disabilities, or special requirements"
              />
            </div>
            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit for Review'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Offer Shelter Modal */}
      <Dialog open={isOfferShelterOpen} onOpenChange={setIsOfferShelterOpen}>
        <DialogContent className="mx-4 max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Offer Your Shelter</DialogTitle>
            <DialogDescription>
              Share your space with community members in need during emergencies. Your offer will be reviewed for safety.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitShelterOffer} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Shelter Name</label>
              <Input
                value={offerShelterData.shelterName}
                onChange={(e) => setOfferShelterData({ ...offerShelterData, shelterName: e.target.value })}
                placeholder="e.g., My Home, Community Space"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
              <Input
                value={offerShelterData.address}
                onChange={(e) => setOfferShelterData({ ...offerShelterData, address: e.target.value })}
                placeholder="Full address where shelter is offered"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Capacity</label>
              <Select 
                value={offerShelterData.capacity} 
                onValueChange={(value) => setOfferShelterData({ ...offerShelterData, capacity: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="How many people can you accommodate?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-2">1-2 people</SelectItem>
                  <SelectItem value="3-5">3-5 people</SelectItem>
                  <SelectItem value="6-10">6-10 people</SelectItem>
                  <SelectItem value="10+">10+ people</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <Textarea
                value={offerShelterData.description}
                onChange={(e) => setOfferShelterData({ ...offerShelterData, description: e.target.value })}
                placeholder="Describe your shelter space, accessibility, safety features"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Available Amenities</label>
              <Textarea
                value={offerShelterData.amenities}
                onChange={(e) => setOfferShelterData({ ...offerShelterData, amenities: e.target.value })}
                placeholder="e.g., Kitchen access, Wi-Fi, Parking, Pet-friendly"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Contact Information</label>
              <Input
                value={offerShelterData.contactInfo}
                onChange={(e) => setOfferShelterData({ ...offerShelterData, contactInfo: e.target.value })}
                placeholder="Phone number or preferred contact method"
                required
              />
            </div>
            <div className="bg-blue-50 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                <strong>Safety Note:</strong> Your offer will be reviewed by our team before being listed. 
                We'll verify your identity and conduct a safety check.
              </p>
            </div>
            <Button 
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Submitting...' : 'Submit Shelter Offer'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <BottomNavigation currentScreen="shelter" onNavigate={onNavigate} />
    </div>
  );
}