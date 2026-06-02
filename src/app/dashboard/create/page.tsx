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
  ImageIcon, 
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

  const nextStep = () => {
    if (step === 1 && (!formData.title || !formData.price)) {
      toast({ variant: "destructive", title: "Missing Information", description: "Title and Price are required." });
      return;
    }
    if (step === 2 && !formData.apartmentId) {
      toast({ variant: "destructive", title: "Property Required", description: "Please link a verified building unit." });
      return;
    }
    setStep(s => s + 1);
  };
  const prevStep = () => setStep(s => s - 1);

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
        title: "Missing Property Info",
        description: "Fill in the title, bedrooms, and area to use AI generation.",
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
        buildingAmenities: bld?.amenities || ['Modern Amenities'],
      });
      setFormData(prev => ({ ...prev, description: result.description }));
      toast({ title: "Description Generated", description: "The listing copy has been optimized by AI." });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Service Unavailable" });
    } finally {
      setIsGenerating(false);
    }
  };

  const steps = [
    { id: 1, name: 'Basic Info', icon: Info },
    { id: 2, name: 'Property', icon: Layers },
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
              <h2 className="text-3xl font-headline font-bold text-primary tracking-tight mb-2">General Information</h2>
              <p className="text-muted-foreground text-sm">Start with the core details of your listing.</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Listing Title</Label>
                <Input 
                  placeholder="e.g. Luxury 3BR Apartment with City Views" 
                  className="bg-slate-50 border-none h-14 rounded-xl px-6 font-bold text-md focus:bg-white"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Listing Type</Label>
                  <Select onValueChange={v => setFormData({...formData, type: v as any})} defaultValue={formData.type}>
                    <SelectTrigger className="bg-slate-50 border-none h-14 rounded-xl px-6 font-bold text-md focus:bg-white">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                      <SelectItem value="sale" className="font-bold">For Sale</SelectItem>
                      <SelectItem value="rent" className="font-bold">For Rent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Price (USD)</Label>
                  <Input 
                    type="number" 
                    placeholder="0.00" 
                    className="bg-slate-50 border-none h-14 rounded-xl px-6 font-bold text-md focus:bg-white"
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
              <h2 className="text-3xl font-headline font-bold text-primary tracking-tight mb-2">Property Details</h2>
              <p className="text-muted-foreground text-sm">Select a verified building and unit from your portfolio.</p>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Select Building</Label>
                <Select onValueChange={v => setFormData({...formData, buildingId: v, apartmentId: ''})} defaultValue={formData.buildingId}>
                  <SelectTrigger className="bg-slate-50 border-none h-14 rounded-xl px-6 font-bold text-md focus:bg-white">
                    <SelectValue placeholder="Choose a building..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-slate-100 shadow-xl">
                    {BUILDINGS.map(b => (
                      <SelectItem key={b.id} value={b.id} className="font-bold">{b.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {formData.buildingId && (
                <div className="space-y-3 animate-in fade-in duration-300">
                  <Label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Select Unit</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {availableApartments.map(apt => (
                      <button
                        key={apt.id}
                        onClick={() => handleApartmentSelect(apt.id)}
                        className={`p-4 rounded-xl border-2 transition-all text-center ${
                          formData.apartmentId === apt.id 
                          ? 'border-secondary bg-secondary/5 text-secondary shadow-sm' 
                          : 'border-slate-100 bg-slate-50/50 text-muted-foreground hover:border-primary/20'
                        }`}
                      >
                        <p className="text-lg font-bold">#{apt.unitNumber}</p>
                        <p className="text-[10px] uppercase font-bold tracking-widest mt-1">{apt.surface}m² • {apt.bedrooms}BR</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {formData.apartmentId && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-white rounded-2xl border border-slate-100 shadow-sm animate-in zoom-in-95 duration-500">
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Beds/Baths</p>
                    <p className="font-bold text-primary">{formData.bedrooms} BR, {formData.bathrooms} BA</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Area</p>
                    <p className="font-bold text-primary">{formData.surface} m²</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Floor</p>
                    <p className="font-bold text-primary">Level {formData.floor}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Status</p>
                    <Badge className="bg-green-100 text-green-600 border-none font-bold text-[10px] h-6">VERIFIED</Badge>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-3xl font-headline font-bold text-primary tracking-tight mb-2">Property Media</h2>
              <p className="text-muted-foreground text-sm">Upload photos and floor plans for your property.</p>
            </div>
            <div className="border-4 border-dashed border-slate-100 rounded-3xl p-16 flex flex-col items-center justify-center bg-slate-50/50 hover:bg-slate-50 transition-all cursor-pointer group">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                <Upload className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Drop Photos Here</h3>
              <p className="text-muted-foreground font-bold text-[10px] uppercase tracking-widest text-center">Drag files or click to browse (Max 25MB per file)</p>
              <Button className="mt-8 rounded-xl h-12 px-8 bg-primary text-white font-bold text-[10px] uppercase tracking-widest">Browse Files</Button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-headline font-bold text-primary tracking-tight mb-2">Property Description</h2>
                <p className="text-muted-foreground text-sm">Write an engaging description for potential clients.</p>
              </div>
              <Button 
                type="button"
                onClick={handleGenerateDescription} 
                disabled={isGenerating}
                className="rounded-xl bg-secondary text-white font-bold h-12 px-6 shadow-md hover:scale-[1.01] transition-all gap-2"
              >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                Use AI Assistant
              </Button>
            </div>
            <div className="relative">
              <Textarea 
                placeholder="Describe the key features and lifestyle benefits..." 
                className="bg-white border border-slate-100 min-h-[350px] rounded-2xl px-8 py-8 font-medium text-lg focus-visible:ring-secondary/20 shadow-sm"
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
              <h2 className="text-3xl font-headline font-bold text-primary tracking-tight mb-2">Final Review</h2>
              <p className="text-muted-foreground text-sm">Review your listing details before publishing.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl border border-slate-100 shadow-sm">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Property Title</p>
                    <h4 className="text-2xl font-bold text-primary leading-tight">{formData.title || 'Untitled Draft'}</h4>
                  </div>
                  <div className="flex gap-12">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Price</p>
                      <p className="text-2xl font-bold text-primary">${Number(formData.price).toLocaleString()}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Type</p>
                      <Badge className="bg-primary text-white uppercase font-bold tracking-widest text-[9px] h-7">{formData.type}</Badge>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6 bg-slate-50 p-8 rounded-xl">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Rooms</p>
                    <p className="text-md font-bold text-primary">{formData.bedrooms} BR, {formData.bathrooms} BA</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Size</p>
                    <p className="text-md font-bold text-primary">{formData.surface} m²</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 bg-orange-50 rounded-xl border border-orange-100">
              <Clock className="w-6 h-6 text-orange-600 shrink-0 mt-1" />
              <div>
                <p className="text-md font-bold text-orange-900">Review Required</p>
                <p className="text-sm text-orange-800/70 mt-1">
                  All listings are reviewed by administrators for quality assurance before going live. This process usually takes 2-4 hours.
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
      <div className="pt-24 pb-32 max-w-5xl mx-auto px-6">
        <div className="flex justify-between items-center mb-16 relative px-8">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-slate-100 -translate-y-1/2 z-0" />
          {steps.map((s) => {
            const Icon = s.icon;
            const isCompleted = step > s.id;
            const isActive = step === s.id;
            return (
              <div key={s.id} className="relative z-10 flex flex-col items-center">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all shadow-sm ${
                  isCompleted ? 'bg-secondary text-white' : 
                  isActive ? 'bg-primary text-white scale-110 shadow-lg' : 
                  'bg-white text-muted-foreground border border-slate-100'
                }`}>
                  {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-widest mt-4 ${
                  isActive ? 'text-primary' : 'text-muted-foreground/40'
                }`}>
                  {s.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="bg-white p-8 md:p-16 rounded-2xl border border-slate-100 shadow-sm min-h-[500px] flex flex-col">
          <div className="flex-1">
            {renderStep()}
          </div>
          
          <div className="mt-16 flex justify-between items-center pt-10 border-t border-slate-100">
            {step > 1 ? (
              <Button onClick={prevStep} variant="ghost" className="text-muted-foreground hover:text-primary font-bold uppercase tracking-widest text-[10px] h-12 px-6 rounded-xl gap-2">
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
            ) : <div />}
            
            {step < 5 ? (
              <Button onClick={nextStep} className="rounded-xl bg-primary text-white px-10 h-14 font-bold text-md gap-3 shadow-lg shadow-primary/10">
                Continue <ChevronRight className="w-5 h-5" />
              </Button>
            ) : (
              <Button onClick={() => {
                toast({ title: "Listing Submitted", description: "Your property has been sent for review." });
                router.push('/dashboard');
              }} className="rounded-xl bg-secondary text-white px-12 h-16 font-bold text-lg gap-3 shadow-xl shadow-secondary/20">
                Submit Listing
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
