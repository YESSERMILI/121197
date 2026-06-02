
"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronRight, ChevronLeft, Upload, Check, Sparkles, Loader2, Home, Building2, Image as ImageIcon, FileText, Send } from 'lucide-react';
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
        title: "Information Required",
        description: "Fill in title, bedrooms, and surface area to enable AI magic.",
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
        buildingName: formData.building || 'Modern Skyline Residence',
        buildingAmenities: ['Infinity Pool', '24/7 Concierge', 'Valet Parking', 'Smart Elevator'],
      });
      setFormData(prev => ({ ...prev, description: result.description }));
      toast({ title: "AI Generation Complete", description: "Your marketing description has been optimized for conversion." });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Service Unavailable" });
    } finally {
      setIsGenerating(false);
    }
  };

  const steps = [
    { id: 1, name: 'Basic Info', icon: Home },
    { id: 2, name: 'Details', icon: Building2 },
    { id: 3, name: 'Media', icon: ImageIcon },
    { id: 4, name: 'Description', icon: FileText },
    { id: 5, name: 'Review', icon: Send },
  ];

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Basic Information</h2>
              <p className="text-muted-foreground font-medium">Start with the fundamental details of your listing.</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Listing Title</Label>
                <Input 
                  placeholder="e.g. Elegant 3BR Penthouse with Panoramic Views" 
                  className="bg-accent border-none h-14 rounded-2xl px-6 font-bold"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Transaction Type</Label>
                  <Select onValueChange={v => setFormData({...formData, type: v as any})} defaultValue={formData.type}>
                    <SelectTrigger className="bg-accent border-none h-14 rounded-2xl px-6 font-bold">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-accent">
                      <SelectItem value="sale">For Sale</SelectItem>
                      <SelectItem value="rent">For Rent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Price (USD)</Label>
                  <Input 
                    type="number" 
                    placeholder="0.00" 
                    className="bg-accent border-none h-14 rounded-2xl px-6 font-bold"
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
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Property Specifications</h2>
              <p className="text-muted-foreground font-medium">Define the physical attributes of the apartment.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Bedrooms</Label>
                <Input type="number" className="bg-accent border-none h-14 rounded-2xl px-6 font-bold" value={formData.bedrooms} onChange={e => setFormData({...formData, bedrooms: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Bathrooms</Label>
                <Input type="number" className="bg-accent border-none h-14 rounded-2xl px-6 font-bold" value={formData.bathrooms} onChange={e => setFormData({...formData, bathrooms: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Surface Area (m²)</Label>
                <Input type="number" className="bg-accent border-none h-14 rounded-2xl px-6 font-bold" value={formData.surface} onChange={e => setFormData({...formData, surface: e.target.value})} />
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Floor Level</Label>
                <Input type="number" className="bg-accent border-none h-14 rounded-2xl px-6 font-bold" value={formData.floor} onChange={e => setFormData({...formData, floor: e.target.value})} />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Media Assets</h2>
              <p className="text-muted-foreground font-medium">Upload high-quality images to attract leads.</p>
            </div>
            <div className="border-4 border-dashed border-accent rounded-[40px] p-20 flex flex-col items-center justify-center bg-accent/20 group hover:bg-accent/30 transition-all cursor-pointer">
              <div className="w-20 h-20 rounded-3xl bg-white shadow-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-headline font-black text-primary mb-2">Drag & Drop Property Photos</h3>
              <p className="text-muted-foreground font-bold text-sm">Supported: JPG, PNG, WEBP (Max 10MB per image)</p>
              <Button className="mt-8 rounded-2xl h-12 px-10 bg-primary text-white font-black">Browse Files</Button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Marketing Content</h2>
                <p className="text-muted-foreground font-medium">Write a compelling story about this property.</p>
              </div>
              <Button 
                type="button"
                onClick={handleGenerateDescription} 
                disabled={isGenerating}
                className="rounded-2xl bg-secondary text-white font-black h-14 px-8 shadow-xl shadow-secondary/10 hover:opacity-90 gap-3"
              >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                Optimize with GenAI
              </Button>
            </div>
            <div className="space-y-4">
              <Textarea 
                placeholder="Describe the lifestyle, views, and unique features..." 
                className="bg-accent border-none h-80 rounded-[32px] px-10 py-8 font-medium text-lg leading-relaxed focus-visible:ring-1 focus-visible:ring-secondary/20"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Final Review</h2>
              <p className="text-muted-foreground font-medium">Verify your listing information before publishing to the marketplace.</p>
            </div>
            <div className="bg-accent p-10 rounded-[40px] border border-accent">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Preview Title</p>
                    <h4 className="text-2xl font-headline font-black text-primary leading-tight">{formData.title || 'Untitled Listing'}</h4>
                  </div>
                  <div className="flex gap-10">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Price</p>
                      <p className="text-xl font-black text-primary">${Number(formData.price).toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Type</p>
                      <Badge className="bg-primary text-white uppercase font-black tracking-widest text-[9px] px-3 py-1">{formData.type}</Badge>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6 bg-white/50 p-8 rounded-3xl">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Specs</p>
                    <p className="text-sm font-bold text-primary">{formData.bedrooms} Beds, {formData.bathrooms} Baths</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Surface</p>
                    <p className="text-sm font-bold text-primary">{formData.surface} m²</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-secondary/5 rounded-3xl border border-secondary/10">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5 text-secondary" />
              </div>
              <p className="text-sm font-medium text-secondary/80 leading-relaxed">
                By publishing, you agree to our Terms of Service and Marketplace Integrity Guidelines. Your listing will be visible to thousands of potential leads instantly.
              </p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar />
      <div className="pt-32 pb-32 max-w-5xl mx-auto px-4 md:px-6">
        {/* Progress Tracker */}
        <div className="flex justify-between items-center mb-16 relative">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-accent -translate-y-1/2 z-0" />
          {steps.map((s) => {
            const Icon = s.icon;
            const isCompleted = step > s.id;
            const isActive = step === s.id;
            return (
              <div key={s.id} className="relative z-10 flex flex-col items-center group">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-sm ${
                  isCompleted ? 'bg-secondary text-white' : 
                  isActive ? 'bg-primary text-white scale-110 shadow-xl shadow-primary/10' : 
                  'bg-white text-muted-foreground border-2 border-accent'
                }`}>
                  {isCompleted ? <Check className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest mt-4 transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground/60'
                }`}>
                  {s.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="bg-white p-12 md:p-16 rounded-[48px] border border-accent shadow-2xl shadow-primary/5 min-h-[600px] flex flex-col">
          <div className="flex-1">
            {renderStep()}
          </div>
          
          <div className="mt-16 flex justify-between items-center pt-10 border-t border-accent">
            {step > 1 ? (
              <Button onClick={prevStep} variant="ghost" className="text-muted-foreground hover:text-primary font-black uppercase tracking-widest text-xs h-14 px-8 rounded-2xl">
                <ChevronLeft className="w-5 h-5 mr-2" /> Previous Step
              </Button>
            ) : <div />}
            
            {step < 5 ? (
              <Button onClick={nextStep} className="rounded-2xl bg-primary hover:bg-primary/95 text-white px-12 h-16 font-black text-lg gap-2 shadow-xl shadow-primary/10">
                Continue <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            ) : (
              <Button onClick={() => {
                toast({ title: "Listing Submitted", description: "Your property is now pending administrative approval." });
                router.push('/dashboard');
              }} className="rounded-2xl bg-secondary hover:bg-secondary/90 text-white px-16 h-16 font-black text-lg gap-3 shadow-2xl shadow-secondary/20">
                Publish Listing
                <Send className="w-5 h-5" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
