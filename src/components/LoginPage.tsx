import image_9d8ca905e25727fbb460978087115bfa2a949f5d from 'figma:asset/9d8ca905e25727fbb460978087115bfa2a949f5d.png';
import React, { useState } from 'react';
import { Shield, Eye, EyeOff, Mail, Lock, User, Phone, Home } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    offerShelter: '',
    shelterType: '',
    shelterCapacity: '',
    shelterDescription: '',
    shelterAddress: ''
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Login:', loginData);
    onLogin();
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields when offering shelter
    if (signupData.offerShelter === 'yes') {
      if (!signupData.shelterType || !signupData.shelterCapacity || !signupData.shelterAddress) {
        alert('Please fill in all shelter details to proceed.');
        return;
      }
    }
    
    // Validate password match
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match.');
      return;
    }
    
    // Handle signup logic here
    console.log('Signup with shelter preferences:', {
      ...signupData,
      shelterStatus: signupData.offerShelter === 'later' ? 'open' : signupData.offerShelter
    });
    
    // Reset form data
    setSignupData({
      fullName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      offerShelter: '',
      shelterType: '',
      shelterCapacity: '',
      shelterDescription: '',
      shelterAddress: ''
    });
    
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex flex-col">
      {/* Header */}
      <div className="p-6 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Shield className="text-blue-600" size={32} />
          <span className="text-2xl font-semibold text-slate-800">NagaBayanihan</span>
        </div>
        <p className="text-slate-600">Community Support in Times of Need</p>
      </div>

      {/* Hero Image */}
      <div className="px-6 mb-6">
        <ImageWithFallback
          src={image_9d8ca905e25727fbb460978087115bfa2a949f5d}
          alt="Community helping hands"
          className="w-40 h-40 rounded-full mx-auto object-cover shadow-lg"
        />
      </div>

      {/* Auth Forms */}
      <div className="flex-1 px-6">
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="login">Log In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800 mb-6 text-center">Welcome Back</h2>
              
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      type="email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={loginData.password}
                      onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                      placeholder="Enter your password"
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <div className="text-right">
                  <button type="button" className="text-sm text-blue-600 hover:text-blue-700">
                    Forgot password?
                  </button>
                </div>
                
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                  Log In
                </Button>
              </form>
            </div>
          </TabsContent>
          
          <TabsContent value="signup">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <h2 className="text-xl font-semibold text-slate-800 mb-6 text-center">Join Our Community</h2>
              
              <form onSubmit={handleSignup} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                  <div className="relative">
                    <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      type="text"
                      value={signupData.fullName}
                      onChange={(e) => setSignupData({ ...signupData, fullName: e.target.value })}
                      placeholder="Enter your full name"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      type="email"
                      value={signupData.email}
                      onChange={(e) => setSignupData({ ...signupData, email: e.target.value })}
                      placeholder="Enter your email"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      type="tel"
                      value={signupData.phone}
                      onChange={(e) => setSignupData({ ...signupData, phone: e.target.value })}
                      placeholder="Enter your phone number"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={signupData.password}
                      onChange={(e) => setSignupData({ ...signupData, password: e.target.value })}
                      placeholder="Create a password"
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Confirm Password</label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      value={signupData.confirmPassword}
                      onChange={(e) => setSignupData({ ...signupData, confirmPassword: e.target.value })}
                      placeholder="Confirm your password"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                {/* Emergency Shelter Offering Section */}
                <div className="border-t border-slate-200 pt-4">
                  <div className="flex items-center space-x-2 mb-3">
                    <Home size={18} className="text-green-600" />
                    <h4 className="font-medium text-slate-800">Emergency Shelter</h4>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-slate-700 mb-3 block">
                        Would you like to offer emergency shelter to community members?
                      </Label>
                      <RadioGroup 
                        value={signupData.offerShelter} 
                        onValueChange={(value) => setSignupData({ 
                          ...signupData, 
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
                          <RadioGroupItem value="yes" id="shelter-yes" />
                          <Label htmlFor="shelter-yes" className="text-sm">Yes, I can offer shelter now</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="later" id="shelter-later" />
                          <Label htmlFor="shelter-later" className="text-sm">Maybe later (I can update this in my profile)</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="shelter-no" />
                          <Label htmlFor="shelter-no" className="text-sm">No, I cannot offer shelter</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    {signupData.offerShelter === 'yes' && (
                      <>
                        <div>
                          <Label className="block text-sm font-medium text-slate-700 mb-2">Type of Shelter</Label>
                          <Select 
                            value={signupData.shelterType} 
                            onValueChange={(value) => setSignupData({ ...signupData, shelterType: value })}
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
                            value={signupData.shelterCapacity} 
                            onValueChange={(value) => setSignupData({ ...signupData, shelterCapacity: value })}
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
                          <Label className="block text-sm font-medium text-slate-700 mb-2">Shelter Address</Label>
                          <Input
                            value={signupData.shelterAddress}
                            onChange={(e) => setSignupData({ ...signupData, shelterAddress: e.target.value })}
                            placeholder="Address where shelter is offered"
                          />
                        </div>

                        <div>
                          <Label className="block text-sm font-medium text-slate-700 mb-2">Description & Amenities</Label>
                          <Textarea
                            value={signupData.shelterDescription}
                            onChange={(e) => setSignupData({ ...signupData, shelterDescription: e.target.value })}
                            placeholder="Describe available amenities: Wi-Fi, kitchen access, parking, pet-friendly, etc."
                            className="h-20"
                          />
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-sm text-blue-800">
                    <strong>Privacy & Safety:</strong> Your shelter information will be reviewed by our team before being listed. 
                    We verify all offerings to ensure community safety. You can update these preferences anytime in your profile.
                  </p>
                </div>
                
                <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" size="lg">
                  Create Account
                </Button>
              </form>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Trust Indicators */}
      <div className="p-6">
        <div className="bg-white rounded-xl p-4 border border-slate-200">
          <h3 className="font-medium text-slate-800 mb-3 text-center">Trusted by Communities</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-blue-600">1,247</div>
              <div className="text-xs text-slate-600">Active Users</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-green-600">5,892</div>
              <div className="text-xs text-slate-600">Items Shared</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-orange-600">342</div>
              <div className="text-xs text-slate-600">Lives Helped</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}