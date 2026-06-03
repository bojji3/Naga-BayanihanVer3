import React, { useState } from 'react';
import { ArrowLeft, User, Mail, Phone, Home, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Screen } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface EditProfilePageProps {
  onNavigate: (screen: Screen) => void;
}

// Mock current user data - in a real app this would come from authentication state
const currentUserData = {
  fullName: 'John Doe',
  email: 'john.doe@email.com',
  phone: '+1 (555) 123-4567',
  offerShelter: 'yes',
  shelterType: 'single-room',
  shelterCapacity: '1-2',
  shelterDescription: 'Comfortable single room with private bathroom, Wi-Fi, and kitchen access. Pet-friendly.',
  shelterAddress: '123 Main Street, Springfield, IL 62701'
};

export function EditProfilePage({ onNavigate }: EditProfilePageProps) {
  const [formData, setFormData] = useState(currentUserData);
  const [pendingChanges, setPendingChanges] = useState<string[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Identify what fields have changed
    const changes: string[] = [];
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== currentUserData[key as keyof typeof currentUserData]) {
        changes.push(key);
      }
    });

    setPendingChanges(changes);
    setHasSubmitted(true);
    
    // In a real app, this would send the changes to a backend for approval
    console.log('Profile changes submitted for approval:', formData);
  };

  const getFieldLabel = (fieldName: string) => {
    const labels: Record<string, string> = {
      fullName: 'Full Name',
      email: 'Email Address',
      phone: 'Phone Number',
      offerShelter: 'Shelter Offering',
      shelterType: 'Shelter Type',
      shelterCapacity: 'Shelter Capacity',
      shelterDescription: 'Shelter Description',
      shelterAddress: 'Shelter Address'
    };
    return labels[fieldName] || fieldName;
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-4 flex items-center space-x-3">
        <button 
          onClick={() => onNavigate('profile')}
          className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} className="text-slate-600" />
        </button>
        <h1 className="text-lg font-medium text-slate-800">Edit Profile</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Approval Status Alert */}
        {hasSubmitted && pendingChanges.length > 0 && (
          <Alert className="border-orange-200 bg-orange-50">
            <Clock className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <strong>Changes submitted for approval:</strong>
              <ul className="mt-1 ml-4 list-disc">
                {pendingChanges.map((field) => (
                  <li key={field}>{getFieldLabel(field)}</li>
                ))}
              </ul>
              <p className="mt-2 text-sm">Your changes will be reviewed within 24 hours. You'll receive a notification once approved.</p>
            </AlertDescription>
          </Alert>
        )}

        {/* Profile Photo Section */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="font-medium text-slate-800 mb-4">Profile Photo</h3>
          <div className="flex items-center space-x-4">
            <Avatar className="w-20 h-20">
              <AvatarImage src="/placeholder-avatar.jpg" />
              <AvatarFallback className="bg-blue-100 text-blue-600">
                <User size={32} />
              </AvatarFallback>
            </Avatar>
            <div>
              <Button variant="outline" size="sm">
                Change Photo
              </Button>
              <p className="text-xs text-slate-500 mt-1">Photo changes require approval</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-medium text-slate-800 mb-4">Basic Information</h3>
            
            <div className="space-y-4">
              <div>
                <Label className="block text-sm font-medium text-slate-700 mb-2">Full Name</Label>
                <div className="relative">
                  <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <Input
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="block text-sm font-medium text-slate-700 mb-2">Email Address</Label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <Label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</Label>
                <div className="relative">
                  <Phone size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Shelter Information */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <div className="flex items-center space-x-2 mb-4">
              <Home size={18} className="text-green-600" />
              <h3 className="font-medium text-slate-800">Emergency Shelter</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium text-slate-700 mb-3 block">
                  Can you offer emergency shelter?
                </Label>
                <RadioGroup 
                  value={formData.offerShelter} 
                  onValueChange={(value) => setFormData({ 
                    ...formData, 
                    offerShelter: value,
                    // Reset shelter details if choosing not to offer
                    ...(value === 'no' && {
                      shelterType: '',
                      shelterCapacity: '',
                      shelterDescription: '',
                      shelterAddress: ''
                    })
                  })}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="edit-shelter-yes" />
                    <Label htmlFor="edit-shelter-yes" className="text-sm">Yes, I can offer shelter</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="later" id="edit-shelter-later" />
                    <Label htmlFor="edit-shelter-later" className="text-sm">Maybe later</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="edit-shelter-no" />
                    <Label htmlFor="edit-shelter-no" className="text-sm">No, I cannot offer shelter</Label>
                  </div>
                </RadioGroup>
              </div>

              {formData.offerShelter === 'yes' && (
                <>
                  <div>
                    <Label className="block text-sm font-medium text-slate-700 mb-2">Type of Shelter</Label>
                    <Select 
                      value={formData.shelterType} 
                      onValueChange={(value) => setFormData({ ...formData, shelterType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="What can you offer?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single-room">Single Room</SelectItem>
                        <SelectItem value="multiple-rooms">Multiple Rooms</SelectItem>
                        <SelectItem value="whole-floor">Whole Floor</SelectItem>
                        <SelectItem value="entire-house">Entire House/Apartment</SelectItem>
                        <SelectItem value="basement">Basement Area</SelectItem>
                        <SelectItem value="garage">Garage/Storage Area</SelectItem>
                        <SelectItem value="outdoor-space">Outdoor Space (tents/RV)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-700 mb-2">Capacity</Label>
                    <Select 
                      value={formData.shelterCapacity} 
                      onValueChange={(value) => setFormData({ ...formData, shelterCapacity: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="How many people?" />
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
                    <Label className="block text-sm font-medium text-slate-700 mb-2">Shelter Address</Label>
                    <Input
                      value={formData.shelterAddress}
                      onChange={(e) => setFormData({ ...formData, shelterAddress: e.target.value })}
                      placeholder="Address where shelter is offered"
                    />
                  </div>

                  <div>
                    <Label className="block text-sm font-medium text-slate-700 mb-2">Description & Amenities</Label>
                    <Textarea
                      value={formData.shelterDescription}
                      onChange={(e) => setFormData({ ...formData, shelterDescription: e.target.value })}
                      placeholder="Describe available amenities: Wi-Fi, kitchen access, parking, pet-friendly, etc."
                      className="h-20"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Approval Notice */}
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-start space-x-2">
              <AlertCircle size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Changes Require Approval</p>
                <p>All profile changes are reviewed by our team for security and accuracy. This helps maintain trust and safety in our community. You'll be notified once your changes are approved.</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onNavigate('profile')}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              className="flex-1 bg-blue-600 hover:bg-blue-700"
              disabled={hasSubmitted && pendingChanges.length > 0}
            >
              {hasSubmitted && pendingChanges.length > 0 ? 'Changes Submitted' : 'Submit Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}