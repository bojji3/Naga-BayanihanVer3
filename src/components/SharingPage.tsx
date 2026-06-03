import React, { useState } from 'react';
import { Plus, User, Clock, CheckCircle } from 'lucide-react';
import { Screen } from '../App';
import { TopNavigation } from './TopNavigation';
import { BottomNavigation } from './BottomNavigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SharingPageProps {
  onNavigate: (screen: Screen) => void;
}

export function SharingPage({ onNavigate }: SharingPageProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    itemName: '',
    description: '',
    category: ''
  });

  const availableDonations = [
    {
      id: 1,
      title: "Warm Winter Blankets",
      description: "3 clean wool blankets, perfect for cold weather",
      donor: "Sarah M.",
      status: "Available",
      image: "https://images.unsplash.com/photo-1670087502693-ea2c85932098?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFua2V0JTIwd2FybSUyMGNsb3RoaW5nfGVufDF8fHx8MTc1NzczMjQxNHww&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 2,
      title: "Canned Food Variety Pack",
      description: "Assorted canned goods, soups, and vegetables",
      donor: "Mike D.",
      status: "Available",
      image: "https://images.unsplash.com/photo-1653174577821-9ab410d92d44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZG9uYXRpb24lMjBjYW5uZWQlMjBnb29kc3xlbnwxfHx8fDE3NTc3MzI0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      id: 3,
      title: "Children's Clothing",
      description: "Size 6-8 winter clothes, jackets and pants",
      donor: "Lisa K.",
      status: "Available",
      image: "https://images.unsplash.com/photo-1562709911-a355229de124?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBoZWxwaW5nJTIwaGFuZHMlMjBkb25hdGlvbnxlbnwxfHx8fDE3NTc3MzIzODd8MA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  const myActivity = {
    donations: [
      {
        id: 1,
        title: "Baby Formula",
        status: "Approved",
        statusColor: "text-green-600",
        icon: CheckCircle
      },
      {
        id: 2,
        title: "Kitchen Utensils",
        status: "Pending Review",
        statusColor: "text-orange-600",
        icon: Clock
      }
    ],
    requests: [
      {
        id: 1,
        title: "Warm Socks",
        status: "Received",
        statusColor: "text-green-600",
        icon: CheckCircle
      }
    ]
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    setIsDialogOpen(false);
    setFormData({ itemName: '', description: '', category: '' });
  };

  return (
    <div className="flex flex-col h-screen">
      <TopNavigation onNavigate={onNavigate} />
      
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          <Tabs defaultValue="available" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4">
              <TabsTrigger value="available">Available Donations</TabsTrigger>
              <TabsTrigger value="activity">My Activity</TabsTrigger>
            </TabsList>
            
            <TabsContent value="available" className="space-y-4">
              {availableDonations.map((item) => (
                <div key={item.id} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
                  <div className="flex space-x-4">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-slate-800 truncate">{item.title}</h4>
                      <p className="text-sm text-slate-600 mt-1 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center space-x-1 text-sm text-slate-500">
                          <User size={14} />
                          <span>{item.donor}</span>
                        </div>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full mt-3 bg-blue-600 hover:bg-blue-700">
                    Request Item
                  </Button>
                </div>
              ))}
            </TabsContent>
            
            <TabsContent value="activity" className="space-y-6">
              <div>
                <h3 className="font-medium text-slate-800 mb-3">My Donations</h3>
                <div className="space-y-3">
                  {myActivity.donations.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} className="bg-white rounded-xl p-4 border border-slate-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Icon size={20} className={item.statusColor} />
                            <span className="font-medium text-slate-800">{item.title}</span>
                          </div>
                          <span className={`text-sm ${item.statusColor}`}>{item.status}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-slate-800 mb-3">My Requests</h3>
                <div className="space-y-3">
                  {myActivity.requests.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.id} className="bg-white rounded-xl p-4 border border-slate-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Icon size={20} className={item.statusColor} />
                            <span className="font-medium text-slate-800">{item.title}</span>
                          </div>
                          <span className={`text-sm ${item.statusColor}`}>{item.status}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Floating Action Button */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogTrigger asChild>
          <Button
            size="lg"
            className="fixed bottom-24 right-6 rounded-full px-6 py-3 bg-green-600 hover:bg-green-700 shadow-lg"
          >
            <Plus size={20} />
            <span className="ml-2">Offer Help</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="mx-4">
          <DialogHeader>
            <DialogTitle>Offer New Item</DialogTitle>
            <DialogDescription>
              Share items with community members who need them. Your donation will be listed for others to request.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Item Name</label>
              <Input
                value={formData.itemName}
                onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                placeholder="e.g., Winter Jacket"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the item condition and details"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="clothing">Clothing</SelectItem>
                  <SelectItem value="food">Food</SelectItem>
                  <SelectItem value="household">Household Items</SelectItem>
                  <SelectItem value="baby">Baby Items</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 text-center">
              <p className="text-slate-500">Photo upload coming soon</p>
            </div>
            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
              Submit for Review
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <BottomNavigation currentScreen="sharing" onNavigate={onNavigate} />
    </div>
  );
}