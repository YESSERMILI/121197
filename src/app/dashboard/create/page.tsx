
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
      toast({ variant: "destructive", title: "Missing Information", description: "Headline and Price are required." });
      return;
    }
    if (step === 2 && !formData.apartmentId) {
      toast({ variant: "destructive", title: "Asset Selection Required", description: "Please link a verified ERP unit." });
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
      toast({ title: "AI Copy Ready", description: "The description has been optimized for high conversion." });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Service Temporarily Unavailable" });
    } finally {
      setIsGenerating(false);
    }
  };

  const steps = [
    { id: 1, name: 'Basic Info', icon: Info },
    { id: 2, name: 'ERP Asset', icon: Layers },
    { id: 3, name: 'Media Portfolio', icon: ImageIcon },
    { id: 4, name: 'Narrative', icon: FileText },
    { id: 5, name: 'Verification', icon: Send },
  ];

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-4xl font-headline font-black text-primary tracking-tighter mb-4">Core Attributes</h2>
              <p className="text-muted-foreground font-medium text-lg">Define the primary market position of your listing.</p>
            </div>
            <div className="space-y-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Market Headline</Label>
                <Input 
                  placeholder="e.g. Ultra-Modern Penthouse with Panoramic Skyline Views" 
                  className="bg-accent/50 border-none h-16 rounded-2xl px-8 font-bold text-lg shadow-sm focus-visible:ring-secondary/20"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Transaction Category</Label>
                  <Select onValueChange={v => setFormData({...formData, type: v as any})} defaultValue={formData.type}>
                    <SelectTrigger className="bg-accent/50 border-none h-16 rounded-2xl px-8 font-bold text-lg focus:ring-secondary/20">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl border-accent shadow-xl">
                      <SelectItem value="sale" className="font-bold">For Sale</SelectItem>
                      <SelectItem value="rent" className="font-bold">For Rent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Asking Price (USD)</Label>
                  <Input 
                    type="number" 
                    placeholder="0.00" 
                    className="bg-accent/50 border-none h-16 rounded-2xl px-8 font-bold text-lg focus-visible:ring-secondary/20"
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
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-4xl font-headline font-black text-primary tracking-tighter mb-4">Portfolio Link</h2>
              <p className="text-muted-foreground font-medium text-lg">Connect this listing to a verified unit from your ERP synchronization.</p>
            </div>
            <div className="grid grid-cols-1 gap-10">
              <div className="space-y-3">
                <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Select Building Property</Label>
                <Select onValueChange={v => setFormData({...formData, buildingId: v, apartmentId: ''})} defaultValue={formData.buildingId}>
                  <SelectTrigger className="bg-accent/50 border-none h-16 rounded-2xl px-8 font-bold text-lg">
                    <SelectValue placeholder="Choose a building..." />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl border-accent shadow-xl">
                    {BUILDINGS.map(b => (
                      <SelectItem key={b.id} value={b.id} className="font-bold">{b.name} ({b.area})</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {formData.buildingId && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Verified ERP Units</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {availableApartments.map(apt => (
                      <button
                        key={apt.id}
                        onClick={() => handleApartmentSelect(apt.id)}
                        className={`p-6 rounded-3xl border-2 transition-all text-center group ${
                          formData.apartmentId === apt.id 
                          ? 'border-secondary bg-secondary/5 text-secondary shadow-lg shadow-secondary/10' 
                          : 'border-accent bg-accent/20 text-muted-foreground hover:border-primary/20 hover:bg-white'
                        }`}
                      >
                        <p className="text-lg font-black group-hover:scale-110 transition-transform">#{apt.unitNumber}</p>
                        <p className="text-[10px] uppercase font-bold tracking-widest mt-1">{apt.surface}m² • {apt.bedrooms}BR</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {formData.apartmentId && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 p-10 bg-white rounded-[40px] border border-accent shadow-sm animate-in zoom-in-95 duration-500">
                  <div className="space-y-1 text-center md:text-left">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Config</p>
                    <p className="font-black text-primary text-xl">{formData.bedrooms} BR, {formData.bathrooms} BA</p>
                  </div>
                  <div className="space-y-1 text-center md:text-left">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Internal Size</p>
                    <p className="font-black text-primary text-xl">{formData.surface} m²</p>
                  </div>
                  <div className="space-y-1 text-center md:text-left">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Floor Position</p>
                    <p className="font-black text-primary text-xl">Level {formData.floor}</p>
                  </div>
                  <div className="space-y-1 text-center md:text-left">
                    <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Validation</p>
                    <Badge className="bg-green-100 text-green-600 border-none font-black text-[10px] h-6">VERIFIED</Badge>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-4xl font-headline font-black text-primary tracking-tighter mb-4">Media Assets</h2>
              <p className="text-muted-foreground font-medium text-lg">Upload high-resolution photography and floor plans.</p>
            </div>
            <div className="border-4 border-dashed border-accent rounded-[60px] p-24 flex flex-col items-center justify-center bg-accent/20 group hover:bg-accent/30 hover:border-secondary/20 transition-all cursor-pointer">
              <div className="w-24 h-24 rounded-[32px] bg-white shadow-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Upload className="w-10 h-10 text-secondary" />
              </div>
              <h3 className="text-2xl font-headline font-black text-primary mb-3">Drop Professional Media Here</h3>
              <p className="text-muted-foreground font-bold text-sm tracking-widest uppercase text-center">Drag files or click to browse. JPG, PNG, WEBP (Max 25MB)</p>
              <Button className="mt-10 rounded-2xl h-14 px-12 bg-primary text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/10">Launch Library</Button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <h2 className="text-4xl font-headline font-black text-primary tracking-tighter mb-4">Market Copy</h2>
                <p className="text-muted-foreground font-medium text-lg">Craft a narrative that highlights lifestyle and key features.</p>
              </div>
              <Button 
                type="button"
                onClick={handleGenerateDescription} 
                disabled={isGenerating}
                className="rounded-2xl bg-secondary text-white font-black h-16 px-10 shadow-2xl shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-all gap-4"
              >
                {isGenerating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
                AI Engine
              </Button>
            </div>
            <div className="relative">
              <Textarea 
                placeholder="Start typing or use the AI Engine to generate a draft..." 
                className="bg-white border border-accent min-h-[400px] rounded-[48px] px-12 py-12 font-medium text-xl leading-relaxed focus-visible:ring-1 focus-visible:ring-secondary/20 shadow-sm"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
              <div className="absolute bottom-8 right-12 text-[10px] font-black uppercase tracking-widest text-muted-foreground/30">
                {formData.description.length} CHARACTERS
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-4xl font-headline font-black text-primary tracking-tighter mb-4">Final Verification</h2>
              <p className="text-muted-foreground font-medium text-lg">Review the marketplace view before sending for approval.</p>
            </div>
            <div className="bg-white p-12 rounded-[60px] border border-accent shadow-2xl shadow-primary/5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="space-y-10">
                  <div className="space-y-2">
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Market Title</p>
                    <h4 className="text-3xl font-headline font-black text-primary leading-tight">{formData.title || 'Untitled Draft'}</h4>
                  </div>
                  <div className="flex gap-16">
                    <div className="space-y-2">
                      <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Listing Price</p>
                      <p className="text-3xl font-black text-primary tracking-tighter">${Number(formData.price).toLocaleString()}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Type</p>
                      <Badge className="bg-primary text-white uppercase font-black tracking-widest text-[9px] px-3 py-1 h-7 flex items-center">{formData.type}</Badge>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-8 bg-accent/20 p-10 rounded-[40px]">
                  <div className="space-y-2">
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Configuration</p>
                    <p className="text-lg font-black text-primary">{formData.bedrooms} BR, {formData.bathrooms} BA</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground">Unit Size</p>
                    <p className="text-lg font-black text-primary">{formData.surface} m²</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-6 p-8 bg-orange-50/50 rounded-[40px] border border-orange-100 shadow-sm">
              <div className="w-14 h-14 rounded-3xl bg-orange-200 flex items-center justify-center shrink-0 shadow-sm">
                <Clock className="w-7 h-7 text-orange-600" />
              </div>
              <div>
                <p className="text-lg font-black text-orange-900">Governance Review Required</p>
                <p className="text-sm font-medium text-orange-800/70 leading-relaxed mt-2 max-w-2xl">
                  As a quality measure, all listings are reviewed by the administration for data accuracy before going live. This typically takes 2-4 business hours.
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
      <div className="pt-32 pb-40 max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center mb-24 relative px-10">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-accent -translate-y-1/2 z-0" />
          {steps.map((s) => {
            const Icon = s.icon;
            const isCompleted = step > s.id;
            const isActive = step === s.id;
            return (
              <div key={s.id} className="relative z-10 flex flex-col items-center group">
                <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center transition-all duration-700 shadow-sm ${
                  isCompleted ? 'bg-secondary text-white rotate-[360deg]' : 
                  isActive ? 'bg-primary text-white scale-125 shadow-2xl shadow-primary/20' : 
                  'bg-white text-muted-foreground border-2 border-accent hover:border-primary/20'
                }`}>
                  {isCompleted ? <Check className="w-7 h-7" /> : <Icon className="w-7 h-7" />}
                </div>
                <span className={`text-[10px] font-black uppercase tracking-[0.2em] mt-6 transition-colors duration-500 whitespace-nowrap ${
                  isActive ? 'text-primary' : 'text-muted-foreground/40'
                }`}>
                  {s.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="bg-white p-10 md:p-20 rounded-[80px] border border-accent shadow-[0_50px_100px_rgba(15,23,42,0.05)] min-h-[600px] flex flex-col">
          <div className="flex-1">
            {renderStep()}
          </div>
          
          <div className="mt-24 flex justify-between items-center pt-12 border-t border-accent">
            {step > 1 ? (
              <Button onClick={prevStep} variant="ghost" className="text-muted-foreground hover:text-primary font-black uppercase tracking-widest text-xs h-16 px-10 rounded-2xl gap-3">
                <ChevronLeft className="w-6 h-6" /> Back
              </Button>
            ) : <div />}
            
            {step < 5 ? (
              <Button onClick={nextStep} className="rounded-3xl bg-primary hover:bg-primary/95 text-white px-16 h-20 font-black text-xl gap-4 shadow-2xl shadow-primary/10 hover:translate-x-1 transition-all">
                Next <ChevronRight className="w-6 h-6" />
              </Button>
            ) : (
              <Button onClick={() => {
                toast({ title: "Submission Received", description: "Your property has entered the verification queue." });
                router.push('/dashboard');
              }} className="rounded-[40px] bg-secondary hover:bg-secondary/90 text-white px-24 h-24 font-black text-2xl gap-4 shadow-[0_30px_60px_rgba(37,99,235,0.3)] hover:scale-105 active:scale-95 transition-all">
                Launch Market
                <Send className="w-7 h-7" />
              </Button>
            )}
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
