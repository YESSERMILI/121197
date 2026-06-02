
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
  Send, 
  Loader2,
  ChevronLeft,
  LayoutGrid,
  Info,
  TrendingUp,
  Users,
  Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function ListingDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const fromDashboard = searchParams.get('from') === 'dashboard';
  
  const listing = LISTINGS.find(l => l.id === id);
  const [isFavorite, setIsFavorite] = useState(false);
  const [inquiryType, setInquiryType] = useState<'contact' | 'visit'>('contact');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!listing) return <div className="p-40 text-center font-bold text-2xl uppercase tracking-tighter">Property Not Found</div>;
  
  const building = BUILDINGS.find(b => b.id === listing.buildingId);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: inquiryType === 'contact' ? "Message Sent" : "Visit Requested",
        description: "The property owner will contact you shortly.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="max-w-4xl">
            <Link 
              href={fromDashboard ? "/dashboard" : "/listings"} 
              className="inline-flex items-center text-[10px] font-bold text-secondary hover:text-primary transition-colors gap-2 uppercase tracking-[0.4em] mb-6"
            >
              <ChevronLeft className="w-4 h-4" />
              {fromDashboard ? "Back to My Portfolio" : "Back to Marketplace"}
            </Link>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary tracking-tight mb-4">
              {listing.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" />
                {building?.name}, {building?.area}
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                4.9 <span className="text-muted-foreground/60">(24 Reviews)</span>
              </div>
            </div>
          </div>
          {!fromDashboard && (
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="rounded-xl h-12 w-12 border-slate-200 hover:bg-slate-50 shadow-sm">
                <Share2 className="w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setIsFavorite(!isFavorite)}
                className={`rounded-xl h-12 w-12 border-slate-200 transition-all ${isFavorite ? 'bg-red-50 text-red-500 border-red-200' : 'hover:bg-slate-50'}`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
              </Button>
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[400px] md:h-[600px] mb-16 animate-in fade-in zoom-in-95 duration-1000">
          <div className="lg:col-span-8 relative rounded-[3rem] overflow-hidden shadow-sm group">
            <Image src={listing.images[0]} alt={listing.title} fill className="object-cover transition-transform duration-[3000ms] group-hover:scale-105" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
          <div className="hidden lg:grid lg:col-span-4 grid-rows-2 gap-6">
            <div className="relative rounded-[3rem] overflow-hidden shadow-sm">
              <Image src={listing.images[1] || listing.images[0]} alt="Interior" fill className="object-cover" />
            </div>
            <div className="relative rounded-[3rem] overflow-hidden shadow-sm group cursor-pointer">
              <Image src={listing.images[0]} alt="Details" fill className="object-cover" />
              <div className="absolute inset-0 bg-primary/60 backdrop-blur-sm flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <LayoutGrid className="w-8 h-8 text-white mb-2" />
                <span className="text-white font-bold text-lg">View Gallery</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 px-10 bg-white rounded-[3rem] border border-slate-50 shadow-sm">
              {[
                { label: 'Bedrooms', val: `${listing.bedrooms} BR`, icon: Bed },
                { label: 'Bathrooms', val: `${listing.bathrooms} BA`, icon: Bath },
                { label: 'Area', val: `${listing.surface} m²`, icon: Maximize },
                { label: 'Floor', val: `Lvl ${listing.floor}`, icon: Building2 },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center md:items-start">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-4 text-secondary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <p className="text-xl font-bold text-primary tracking-tight mb-1">{item.val}</p>
                  <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{item.label}</p>
                </div>
              ))}
            </div>

            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-xl flex items-center justify-center">
                  <Info className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary">Description</h3>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                {listing.description}
              </p>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary">Amenities</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {building?.amenities.map((amenity, i) => (
                  <div key={i} className="flex items-center gap-4 p-6 bg-white border border-slate-50 rounded-2xl hover:border-secondary transition-all shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    <span className="font-bold text-primary">{amenity}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-white border border-slate-50 p-10 rounded-[3rem] shadow-xl">
              {fromDashboard ? (
                <div className="space-y-10">
                  <div className="space-y-2">
                    <span className="text-[10px] text-muted-foreground uppercase tracking-[0.4em] font-bold">Property Manager</span>
                    <h3 className="text-3xl font-bold text-primary tracking-tight">Performance</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 rounded-[2rem] space-y-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                        <Eye className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-primary">{listing.views.toLocaleString()}</p>
                        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Views</p>
                      </div>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-[2rem] space-y-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                        <Users className="w-5 h-5 text-purple-500" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold text-primary">14</p>
                        <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Leads</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 bg-primary rounded-[2rem] text-white space-y-4 relative overflow-hidden">
                    <div className="relative z-10">
                      <TrendingUp className="w-8 h-8 text-secondary mb-4" />
                      <h4 className="text-xl font-bold mb-2">Market Growth</h4>
                      <p className="text-sm text-white/60 font-medium">Interest in this area has grown by 12% in the last 30 days.</p>
                    </div>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full -mr-16 -mt-16 blur-3xl" />
                  </div>

                  <div className="flex flex-col gap-4">
                    <Button className="w-full h-16 rounded-2xl bg-primary text-white font-bold text-sm uppercase tracking-widest shadow-xl shadow-primary/10">Edit Property</Button>
                    <Button variant="outline" className="w-full h-16 rounded-2xl border-slate-100 font-bold text-sm uppercase tracking-widest">Pause Listing</Button>
                  </div>
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Available Now</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-headline font-bold text-primary tracking-tight">${listing.price.toLocaleString()}</span>
                      {listing.type === 'rent' && <span className="text-lg text-muted-foreground font-bold">/mo</span>}
                    </div>
                  </div>

                  <div className="flex p-1 bg-slate-50 rounded-2xl mb-8">
                    <button 
                      onClick={() => setInquiryType('contact')}
                      className={`flex-1 h-14 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${inquiryType === 'contact' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground opacity-60'}`}
                    >Inquiry</button>
                    <button 
                      onClick={() => setInquiryType('visit')}
                      className={`flex-1 h-14 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${inquiryType === 'visit' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground opacity-60'}`}
                    >Schedule Visit</button>
                  </div>

                  <form onSubmit={handleInquiry} className="space-y-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] ml-1">Full Name</label>
                      <div className="h-20 bg-slate-50/50 rounded-2xl flex items-center px-8 border-none focus-within:bg-white focus-within:shadow-sm transition-all">
                        <Input 
                          placeholder="Your Name" 
                          required 
                          className="h-full w-full bg-transparent font-bold text-lg text-primary placeholder:text-slate-400" 
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] ml-1">Phone Number</label>
                      <div className="h-20 bg-slate-50/50 rounded-2xl flex items-center px-8 border-none focus-within:bg-white focus-within:shadow-sm transition-all">
                        <div className="flex items-center shrink-0 mr-4">
                          <span className="font-bold text-slate-400 text-lg">+216</span>
                          <div className="w-px h-6 bg-slate-200 ml-4" />
                        </div>
                        <Input 
                          type="tel" 
                          placeholder="00 000 000" 
                          required 
                          className="h-full flex-1 bg-transparent font-bold text-lg text-primary placeholder:text-slate-300" 
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-primary uppercase tracking-[0.3em] ml-1">Message</label>
                      <div className="bg-slate-50/50 rounded-2xl flex items-center px-8 py-6 border-none focus-within:bg-white focus-within:shadow-sm transition-all">
                        <Textarea 
                          placeholder={inquiryType === 'contact' ? "I'm interested in this property..." : "I'd like to schedule a viewing on..."} 
                          className="bg-transparent min-h-[160px] font-medium text-lg text-primary placeholder:text-slate-400"
                        />
                      </div>
                    </div>

                    <Button disabled={isSubmitting} className="w-full h-20 rounded-full bg-[#0F172A] text-white font-bold text-xl gap-3 hover:scale-[1.01] transition-all shadow-[0_30px_60px_rgba(15,23,42,0.15)]">
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                        <>
                          {inquiryType === 'contact' ? 'Send Inquiry' : 'Request Visit'}
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </form>

                  <div className="mt-10 pt-10 border-t border-slate-50 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 overflow-hidden relative shadow-sm">
                      <Image src="https://picsum.photos/seed/palm/100/100" alt="Agent" fill className="object-cover" />
                    </div>
                    <div>
                      <p className="text-primary font-bold text-lg leading-none">Palm Group Realty</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.4em] mt-2">Property Manager</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}
