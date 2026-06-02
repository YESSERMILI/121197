
"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronRight, ChevronLeft, Upload, Check, Sparkles, Loader2 } from 'lucide-react';
import { aiGeneratedListingDescription } from '@/ai/flows/ai-generated-listing-description';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function CreateListingWizard() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    type: 'sale',
    price: '',
    building: '',
    bedrooms: '',
    bathrooms: '',
    surface: '',
    floor: '',
    description: '',
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleGenerateDescription = async () => {
    if (!formData.title || !formData.bedrooms || !formData.surface) {
      toast({
        variant: "destructive",
        title: "Missing info",
        description: "Please fill in title, bedrooms, and surface area first.",
      });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await aiGeneratedListingDescription({
        title: formData.title,
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms || '1'),
        surface: parseInt(formData.surface),
        floor: parseInt(formData.floor || '1'),
        buildingName: formData.building || 'Modern Residence',
        buildingAmenities: ['Parking', 'Security', 'Elevator'],
      });
      setFormData(prev => ({ ...prev, description: result.description }));
      toast({ title: "AI Magic Complete", description: "Listing description has been optimized." });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Generation Failed" });
    } finally {
      setIsGenerating(false);
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-headline font-bold text-white mb-8">Basic Information</h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-white">Listing Title</Label>
                <Input 
                  placeholder="e.g. Luxury 3BR Penthouse" 
                  className="bg-white/5 border-white/10"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-white">Listing Type</Label>
                  <Select onValueChange={v => setFormData({...formData, type: v as any})} defaultValue={formData.type}>
                    <SelectTrigger className="bg-white/5 border-white/10">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sale">For Sale</SelectItem>
                      <SelectItem value="rent">For Rent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-white">Price ($)</Label>
                  <Input 
                    type="number" 
                    placeholder="2,500,000" 
                    className="bg-white/5 border-white/10"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-headline font-bold text-white mb-8">Property Details</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-white">Bedrooms</Label>
                <Input type="number" className="bg-white/5 border-white/10" value={formData.bedrooms} onChange={e => setFormData({...formData, bedrooms: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label className="text-white">Bathrooms</Label>
                <Input type="number" className="bg-white/5 border-white/10" value={formData.bathrooms} onChange={e => setFormData({...formData, bathrooms: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label className="text-white">Surface Area (m²)</Label>
                <Input type="number" className="bg-white/5 border-white/10" value={formData.surface} onChange={e => setFormData({...formData, surface: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label className="text-white">Floor Number</Label>
                <Input type="number" className="bg-white/5 border-white/10" value={formData.floor} onChange={e => setFormData({...formData, floor: e.target.value})} />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-headline font-bold text-white mb-8">Marketing Description</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <Label className="text-white">Description</Label>
                <Button 
                  type="button"
                  onClick={handleGenerateDescription} 
                  disabled={isGenerating}
                  variant="outline" 
                  size="sm" 
                  className="rounded-full border-accent/20 text-accent hover:bg-accent/10"
                >
                  {isGenerating ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2" />}
                  Generate with AI
                </Button>
              </div>
              <Textarea 
                placeholder="Write a compelling description or use AI..." 
                className="bg-white/5 border-white/10 h-64"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4">
        {/* Progress Tracker */}
        <div className="flex justify-between items-center mb-12">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${step >= num ? 'bg-primary text-white' : 'bg-white/5 text-muted-foreground'}`}>
                {step > num ? <Check className="w-5 h-5" /> : num}
              </div>
              {num < 3 && <div className={`h-1 w-24 mx-2 rounded-full ${step > num ? 'bg-primary' : 'bg-white/5'}`} />}
            </div>
          ))}
        </div>

        <div className="glass-card p-10 rounded-[32px] border-white/10 shadow-2xl relative overflow-hidden">
          {renderStep()}
          
          <div className="mt-12 flex justify-between items-center">
            {step > 1 ? (
              <Button onClick={prevStep} variant="ghost" className="text-muted-foreground hover:text-white px-8 h-12">
                <ChevronLeft className="w-5 h-5 mr-2" /> Back
              </Button>
            ) : <div />}
            
            {step < 3 ? (
              <Button onClick={nextStep} className="rounded-full bg-primary hover:bg-primary/90 text-white px-10 h-12 font-bold">
                Next <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <Button onClick={() => {
                toast({ title: "Listing Created", description: "Your property has been submitted for approval." });
                router.push('/dashboard');
              }} className="rounded-full bg-accent hover:bg-accent/80 text-background px-10 h-12 font-bold">
                Publish Listing
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
