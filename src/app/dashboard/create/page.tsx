
"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronRight, 
  ChevronLeft, 
  Upload, 
  Check, 
  Sparkles, 
  Loader2, 
  Home, 
  Building2, 
  Image as ImageIcon, 
  FileText, 
  Send,
  Info,
  Layers,
  Clock
} from 'lucide-react';
import { aiGeneratedListingDescription } from '@/ai/flows/ai-generated-listing-description';
import { toast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { BUILDINGS, APARTMENTS } from '@/app/lib/mock-data';

export default function CreateListingWizard() {
  const [step, setStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState({
    title: '',
    type: 'sale',
    price: '',
    buildingId: '',
    apartmentId: '',
    bedrooms: '',
    bathrooms: '',
    surface: '',
    floor: '',
    description: '',
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  // Filter apartments based on selected building
  const availableApartments = APARTMENTS.filter(a => a.buildingId === formData.buildingId);

  const handleApartmentSelect = (aptId: string) => {
    const apt = APARTMENTS.find(a => a.id === aptId);
    if (apt) {
      setFormData(prev => ({
        ...prev,
        apartmentId: aptId,
        bedrooms: apt.bedrooms.toString(),
        bathrooms: apt.bathrooms.toString(),
        surface: apt.surface.toString(),
        floor: apt.floor.toString(),
      }));
    }
  };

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
      const bld = BUILDINGS.find(b => b.id === formData.buildingId);
      const result = await aiGeneratedListingDescription({
        title: formData.title,
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms || '1'),
        surface: parseInt(formData.surface),
        floor: parseInt(formData.floor || '1'),
        buildingName: bld?.name || 'Modern Residence',
        buildingAmenities: bld?.amenities || ['Luxury Amenities'],
      });
      setFormData(prev => ({ ...prev, description: result.description }));
      toast({ title: "AI Generation Complete", description: "Marketing copy optimized." });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Service Unavailable" });
    } finally {
      setIsGenerating(false);
    }
  };

  const steps = [
    { id: 1, name: 'Core Info', icon: Info },
    { id: 2, name: 'Unit Selection', icon: Layers },
    { id: 3, name: 'Media', icon: ImageIcon },
    { id: 4, name: 'Description', icon: FileText },
    { id: 5, name: 'Publish', icon: Send },
  ];

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Basic Information</h2>
              <p className="text-muted-foreground font-medium">Start with the listing type and headline.</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Listing Title</Label>
                <Input 
                  placeholder="e.g. Modern Penthouse with Panoramic Views" 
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
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">ERP Asset Selection</h2>
              <p className="text-muted-foreground font-medium">Link this listing to your registered property.</p>
            </div>
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-2">
                <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Select Building</Label>
                <Select onValueChange={v => setFormData({...formData, buildingId: v, apartmentId: ''})} defaultValue={formData.buildingId}>
                  <SelectTrigger className="bg-accent border-none h-14 rounded-2xl px-6 font-bold">
                    <SelectValue placeholder="Choose building" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-accent">
                    {BUILDINGS.map(b => (
                      <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {formData.buildingId && (
                <div className="space-y-2 animate-in slide-in-from-top-4 duration-300">
                  <Label className="text-[11px] font-black uppercase tracking-widest text-primary ml-1">Available Units</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {availableApartments.map(apt => (
                      <button
                        key={apt.id}
                        onClick={() => handleApartmentSelect(apt.id)}
                        className={`p-4 rounded-2xl border-2 transition-all text-center ${
                          formData.apartmentId === apt.id 
                          ? 'border-secondary bg-secondary/5 text-secondary' 
                          : 'border-accent bg-accent/20 text-muted-foreground hover:border-accent-foreground/20'
                        }`}
                      >
                        <p className="text-sm font-black">Unit {apt.unitNumber}</p>
                        <p className="text-[10px] uppercase font-bold tracking-widest">{apt.surface}m²</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {formData.apartmentId && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 bg-accent/30 rounded-3xl border border-accent animate-in fade-in duration-500">
                  <div className="space-y-1">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Bedrooms</p>
                    <p className="font-bold text-primary">{formData.bedrooms}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Bathrooms</p>
                    <p className="font-bold text-primary">{formData.bathrooms}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Surface</p>
                    <p className="font-bold text-primary">{formData.surface}m²</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Floor</p>
                    <p className="font-bold text-primary">Level {formData.floor}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Media Assets</h2>
              <p className="text-muted-foreground font-medium">Upload photos to showcase the property.</p>
            </div>
            <div className="border-4 border-dashed border-accent rounded-[40px] p-20 flex flex-col items-center justify-center bg-accent/20 group hover:bg-accent/30 transition-all cursor-pointer">
              <div className="w-20 h-20 rounded-3xl bg-white shadow-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-headline font-black text-primary mb-2">Drag & Drop Property Photos</h3>
              <p className="text-muted-foreground font-bold text-sm">Supported: JPG, PNG, WEBP (Max 10MB)</p>
              <Button className="mt-8 rounded-2xl h-12 px-10 bg-primary text-white font-black">Browse Files</Button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Property Narrative</h2>
                <p className="text-muted-foreground font-medium">Engage buyers with a compelling story.</p>
              </div>
              <Button 
                type="button"
                onClick={handleGenerateDescription} 
                disabled={isGenerating}
                className="rounded-2xl bg-secondary text-white font-black h-14 px-8 shadow-xl shadow-secondary/10 hover:opacity-90 gap-3"
              >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                AI Content Optimizer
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
          <div className="space-y-8 animate-in fade-in duration-500">
            <div>
              <h2 className="text-3xl font-headline font-black text-primary tracking-tighter mb-2">Final Review</h2>
              <p className="text-muted-foreground font-medium">Review your listing before submitting for approval.</p>
            </div>
            <div className="bg-white p-10 rounded-[40px] border border-accent shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Listing Title</p>
                    <h4 className="text-2xl font-headline font-black text-primary leading-tight">{formData.title || 'Untitled'}</h4>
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
                <div className="grid grid-cols-2 gap-6 bg-accent/20 p-8 rounded-3xl">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Structure</p>
                    <p className="text-sm font-bold text-primary">{formData.bedrooms} Beds, {formData.bathrooms} Baths</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Surface</p>
                    <p className="text-sm font-bold text-primary">{formData.surface} m²</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-orange-50 rounded-3xl border border-orange-100">
              <div className="w-10 h-10 rounded-full bg-orange-200 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-bold text-orange-800">Pending Approval Workflow</p>
                <p className="text-xs font-medium text-orange-700/80 leading-relaxed mt-1">
                  Once submitted, an administrator will review your listing. You will be notified via SMS/Dashboard once it's published to the marketplace.
                </p>
              </div>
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
      <div className="pt-24 pb-32 max-w-5xl mx-auto px-4 md:px-6">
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

        <div className="bg-white p-8 md:p-16 rounded-[48px] border border-accent shadow-2xl shadow-primary/5 min-h-[500px] flex flex-col">
          <div className="flex-1">
            {renderStep()}
          </div>
          
          <div className="mt-16 flex justify-between items-center pt-10 border-t border-accent">
            {step > 1 ? (
              <Button onClick={prevStep} variant="ghost" className="text-muted-foreground hover:text-primary font-black uppercase tracking-widest text-xs h-14 px-8 rounded-2xl">
                <ChevronLeft className="w-5 h-5 mr-2" /> Back
              </Button>
            ) : <div />}
            
            {step < 5 ? (
              <Button onClick={nextStep} className="rounded-2xl bg-primary hover:bg-primary/95 text-white px-12 h-16 font-black text-lg gap-2 shadow-xl shadow-primary/10">
                Next <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            ) : (
              <Button onClick={() => {
                toast({ title: "Listing Submitted", description: "Your property is now pending administrative approval." });
                router.push('/dashboard');
              }} className="rounded-2xl bg-secondary hover:bg-secondary/90 text-white px-16 h-16 font-black text-lg gap-3 shadow-2xl shadow-secondary/20">
                Submit for Approval
                <Send className="w-5 h-5" />
              </Button>
            )}
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
