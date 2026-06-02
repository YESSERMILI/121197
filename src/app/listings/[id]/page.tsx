"use client";

import { useState, use } from 'react';
import { LISTINGS, BUILDINGS } from '@/app/lib/mock-data';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import Image from 'next/image';
import { 
  Bed, 
  Bath, 
  Maximize, 
  Building2, 
  MapPin, 
  Star, 
  Share2, 
  Heart, 
  CheckCircle2, 
  ShieldCheck, 
  Send, 
  Loader2,
  ChevronLeft,
  Command,
  LayoutGrid,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function ListingDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const listing = LISTINGS.find(l => l.id === id);
  const [isFavorite, setIsFavorite] = useState(false);
  const [inquiryType, setInquiryType] = useState<'contact' | 'visit'>('contact');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!listing) return <div className="p-40 text-center font-black text-4xl uppercase tracking-tighter">Asset Not Found</div>;
  
  const building = BUILDINGS.find(b => b.id === listing.buildingId);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: inquiryType === 'contact' ? "Transmission Received" : "Audit Requested",
        description: "A representative will contact you via secure channels.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-40">
      <Navbar />
      
      <div className="pt-40 max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="max-w-4xl">
            <Link href="/listings" className="inline-flex items-center text-[10px] font-black text-secondary hover:text-primary transition-colors gap-2.5 uppercase tracking-[0.3em] mb-8 bg-secondary/5 px-6 py-2.5 rounded-full border border-secondary/10">
              <ChevronLeft className="w-4 h-4" />
              Marketplace Exploration
            </Link>
            <h1 className="text-5xl md:text-7xl font-headline font-black text-primary tracking-tighter leading-[0.9] mb-8">
              {listing.title}
            </h1>
            <div className="flex flex-wrap items-center gap-10 text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em]">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-secondary" />
                {building?.name}, {building?.area}
              </div>
              <div className="hidden sm:block h-5 w-[1px] bg-border/40" />
              <div className="flex items-center gap-3">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                4.9 <span className="text-muted-foreground/50">(24 Verified Audits)</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-[1.25rem] h-16 w-16 border-slate-200 hover:bg-slate-50 transition-all shadow-sm">
              <Share2 className="w-6 h-6" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => setIsFavorite(!isFavorite)}
              className={`rounded-[1.25rem] h-16 w-16 border-slate-200 transition-all ${isFavorite ? 'bg-red-50 text-red-500 border-red-200 shadow-xl' : 'hover:bg-slate-50'}`}
            >
              <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 h-[500px] md:h-[750px] mb-24 animate-in fade-in zoom-in-95 duration-1000">
          <div className="lg:col-span-8 relative rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.1)] group">
            <Image src={listing.images[0]} alt={listing.title} fill className="object-cover transition-transform duration-[3000ms] group-hover:scale-105" priority data-ai-hint="property facade" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
            <Badge className="absolute bottom-10 left-10 bg-white/95 backdrop-blur-2xl text-primary font-black uppercase tracking-[0.4em] text-[10px] h-14 px-10 rounded-2xl shadow-2xl border-none">Main Facade</Badge>
          </div>
          <div className="hidden lg:grid lg:col-span-4 grid-rows-2 gap-10">
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl group">
              <Image src={listing.images[1] || listing.images[0]} alt="Interior" fill className="object-cover transition-transform duration-[2000ms] group-hover:scale-110" data-ai-hint="modern living room" />
            </div>
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl group">
              <Image src={listing.images[0]} alt="Details" fill className="object-cover transition-transform duration-[2000ms] group-hover:scale-110" data-ai-hint="luxury bedroom" />
              <div className="absolute inset-0 bg-primary/60 backdrop-blur-md flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <LayoutGrid className="w-10 h-10 text-white mb-4" />
                <span className="text-white font-black text-2xl tracking-tighter">View Portfolio</span>
                <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.3em] mt-2">18 Assets Recorded</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          <div className="lg:col-span-8 space-y-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-16 px-16 bg-white rounded-[4rem] border border-slate-100 shadow-[0_30px_60px_rgba(0,0,0,0.03)]">
              {[
                { label: 'Asset Capacity', val: `${listing.bedrooms} BR`, icon: Bed },
                { label: 'Sanitary Units', val: `${listing.bathrooms} BA`, icon: Bath },
                { label: 'Operational Size', val: `${listing.surface} m²`, icon: Maximize },
                { label: 'Structural Level', val: `Lvl ${listing.floor}`, icon: Building2 },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center md:items-start group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <item.icon className="w-7 h-7" />
                  </div>
                  <p className="text-2xl font-headline font-black text-primary tracking-tighter mb-1">{item.val}</p>
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em]">{item.label}</p>
                </div>
              ))}
            </div>

            <section className="space-y-12">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-secondary text-white rounded-2xl flex items-center justify-center shadow-xl shadow-secondary/20">
                  <Info className="w-7 h-7" />
                </div>
                <h3 className="text-4xl font-headline font-black text-primary tracking-tighter">Market Narrative</h3>
              </div>
              <div className="prose prose-slate max-w-none">
                <p className="text-2xl text-slate-600 leading-[1.6] font-medium tracking-tight">
                  {listing.description}
                </p>
              </div>
            </section>

            <section className="space-y-12">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-4xl font-headline font-black text-primary tracking-tighter">Building Protocol</h3>
                </div>
                <Badge className="bg-slate-100 text-primary border-none px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.4em] rounded-full">Grade A Asset</Badge>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {building?.amenities.map((amenity, i) => (
                  <div key={i} className="flex items-center gap-8 p-10 bg-white border border-slate-100 rounded-[3rem] hover:border-secondary transition-all group shadow-sm">
                    <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <span className="font-black text-2xl text-primary tracking-tighter">{amenity}</span>
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] mt-1">System Verified</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 relative">
            <div className="sticky top-40 bg-white border border-slate-100 p-12 rounded-[4rem] shadow-[0_60px_120px_rgba(0,0,0,0.08)]">
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)] animate-pulse" />
                  <span className="text-[11px] text-muted-foreground uppercase tracking-[0.4em] font-black">Live Availability</span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-6xl font-headline font-black text-primary tracking-tighter leading-none">${listing.price.toLocaleString()}</span>
                  {listing.type === 'rent' && <span className="text-xl text-muted-foreground font-black uppercase tracking-widest">/mo</span>}
                </div>
              </div>

              <div className="flex p-1.5 bg-slate-100 rounded-[1.5rem] mb-10">
                <button 
                  onClick={() => setInquiryType('contact')}
                  className={`flex-1 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${inquiryType === 'contact' ? 'bg-white text-primary shadow-xl scale-105' : 'text-muted-foreground opacity-40'}`}
                >Transmission</button>
                <button 
                  onClick={() => setInquiryType('visit')}
                  className={`flex-1 h-14 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${inquiryType === 'visit' ? 'bg-white text-primary shadow-xl scale-105' : 'text-muted-foreground opacity-40'}`}
                >Audit Protocol</button>
              </div>

              <form onSubmit={handleInquiry} className="space-y-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.4em] ml-2">Digital Signature</label>
                  <Input placeholder="Full Legal Name" required className="bg-slate-50 border-none h-16 rounded-[1.25rem] px-8 font-bold text-lg focus:bg-white focus:ring-secondary/10" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.4em] ml-2">Secure Channel</label>
                  <Input type="tel" placeholder="+216 -- --- ---" required className="bg-slate-50 border-none h-16 rounded-[1.25rem] px-8 font-bold text-lg focus:bg-white focus:ring-secondary/10" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-primary uppercase tracking-[0.4em] ml-2">Instructions</label>
                  <Textarea 
                    placeholder={inquiryType === 'contact' ? "Identify inquiry details..." : "Proposed audit windows..."} 
                    className="bg-slate-50 border-none rounded-[1.5rem] h-36 px-8 py-6 font-medium text-lg focus:bg-white focus:ring-secondary/10"
                  />
                </div>
                <Button disabled={isSubmitting} className="w-full h-20 rounded-[1.75rem] bg-primary text-white font-black text-lg gap-4 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-primary/20">
                  {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                    <>
                      Initiate Protocol
                      <Send className="w-6 h-6" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-12 pt-12 border-t border-slate-100 flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 overflow-hidden relative shadow-sm">
                  <Image src="https://picsum.photos/seed/palm/100/100" alt="Custodian" fill className="object-cover" />
                </div>
                <div>
                  <p className="text-primary font-black text-xl tracking-tighter leading-none">Palm Group Realty</p>
                  <div className="flex items-center gap-2 mt-2">
                    <ShieldCheck className="w-4 h-4 text-secondary" />
                    <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Master Custodian</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}