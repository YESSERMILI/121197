
"use client";

import { useState } from 'react';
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
  MessageSquare, 
  Phone, 
  ChevronLeft, 
  ArrowRight, 
  Share2, 
  Heart, 
  CheckCircle2,
  Calendar,
  ShieldCheck,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import Link from 'next/link';

export default function ListingDetails({ params }: { params: { id: string } }) {
  const listing = LISTINGS.find(l => l.id === params.id);
  const [isFavorite, setIsFavorite] = useState(false);
  const [inquiryType, setInquiryType] = useState<'contact' | 'visit'>('contact');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!listing) return <div className="p-20 text-center font-black">Property not found</div>;
  
  const building = BUILDINGS.find(b => b.id === listing.buildingId);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: inquiryType === 'contact' ? "Message Sent" : "Visit Requested",
        description: "The owner will contact you shortly.",
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white pb-32">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <Link href="/" className="inline-flex items-center text-xs font-black text-muted-foreground hover:text-primary transition-colors gap-1.5 uppercase tracking-widest mb-4">
              <ChevronLeft className="w-4 h-4" />
              Back to Marketplace
            </Link>
            <h1 className="text-3xl md:text-5xl font-headline font-black text-primary tracking-tighter leading-tight">
              {listing.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm font-bold text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-secondary" />
                {building?.name}, {building?.area}
              </div>
              <div className="hidden sm:block h-4 w-[1px] bg-border" />
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                4.9 <span className="text-muted-foreground/50 font-medium">(24 verified leads)</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="rounded-xl h-12 w-12 border-accent">
              <Share2 className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={() => setIsFavorite(!isFavorite)}
              className={`rounded-xl h-12 w-12 border-accent transition-all ${isFavorite ? 'bg-red-50 text-red-500 border-red-200' : ''}`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </Button>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px] md:h-[600px]">
          <div className="md:col-span-3 relative rounded-[40px] overflow-hidden shadow-2xl shadow-primary/5">
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden md:flex flex-col gap-4">
            <div className="relative flex-1 rounded-[24px] overflow-hidden">
              <Image src={listing.images[1] || listing.images[0]} alt="G2" fill className="object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="relative flex-1 rounded-[24px] overflow-hidden group">
              <Image src={listing.images[0]} alt="G3" fill className="object-cover hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <span className="text-white font-black text-2xl">+12</span>
                <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest">More Photos</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-3 gap-16">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 px-10 bg-[#F8FAFC] rounded-[40px] border border-accent">
            {[
              { label: 'Bedrooms', val: listing.bedrooms, icon: Bed },
              { label: 'Bathrooms', val: listing.bathrooms, icon: Bath },
              { label: 'Surface', val: `${listing.surface} m²`, icon: Maximize },
              { label: 'Floor', val: `Level ${listing.floor}`, icon: Building2 },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center md:items-start">
                <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-secondary" />
                </div>
                <p className="text-xl font-headline font-black text-primary leading-none mb-1">{item.val}</p>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{item.label}</p>
              </div>
            ))}
          </div>

          <section>
            <h3 className="text-3xl font-headline font-black text-primary tracking-tighter mb-8">Property Narrative</h3>
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap font-medium">
                {listing.description}
              </p>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-headline font-black text-primary tracking-tighter">Building Facilities</h3>
              <Badge className="bg-accent text-primary border-none px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">Premium Residence</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {building?.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-5 p-6 bg-white border border-accent rounded-[24px] hover:border-secondary/20 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <span className="font-bold text-lg text-primary">{amenity}</span>
                    <p className="text-xs text-muted-foreground font-medium">Verified by NexKey</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Contact Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white border border-accent p-10 rounded-[40px] shadow-[0_40px_80px_rgba(0,0,0,0.06)]">
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[11px] text-muted-foreground uppercase tracking-widest font-black">Market Status: Available</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-headline font-black text-primary tracking-tighter">${listing.price.toLocaleString()}</span>
                {listing.type === 'rent' && <span className="text-lg text-muted-foreground font-bold">/mo</span>}
              </div>
            </div>

            <div className="flex p-1 bg-accent rounded-2xl mb-8">
              <button 
                onClick={() => setInquiryType('contact')}
                className={`flex-1 h-12 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${inquiryType === 'contact' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground'}`}
              >Message</button>
              <button 
                onClick={() => setInquiryType('visit')}
                className={`flex-1 h-12 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${inquiryType === 'visit' ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground'}`}
              >Request Visit</button>
            </div>

            <form onSubmit={handleInquiry} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Full Name</label>
                <Input placeholder="Alexander Pierce" required className="bg-accent border-none h-14 rounded-2xl px-6 font-bold" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Phone Number</label>
                <Input type="tel" placeholder="+1 (555) 000-0000" required className="bg-accent border-none h-14 rounded-2xl px-6 font-bold" />
              </div>
              {inquiryType === 'visit' && (
                 <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                   <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Preferred Date</label>
                   <Input type="date" required className="bg-accent border-none h-14 rounded-2xl px-6 font-bold" />
                 </div>
              )}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Message</label>
                <Textarea 
                  placeholder={inquiryType === 'contact' ? "I'm interested in this property..." : "I'd like to schedule a viewing..."} 
                  className="bg-accent border-none rounded-2xl h-32 px-6 py-4 font-medium"
                />
              </div>
              <Button disabled={isSubmitting} className="w-full h-16 rounded-2xl bg-primary text-white font-black text-base gap-3 hover:opacity-95 shadow-2xl shadow-primary/10">
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    {inquiryType === 'contact' ? 'Contact Agent' : 'Request Viewing'}
                    <Send className="w-5 h-5" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-10 pt-10 border-t border-accent flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-accent overflow-hidden relative shadow-sm border border-accent">
                <Image src="https://picsum.photos/seed/palm/100/100" alt="Owner" fill className="object-cover" />
              </div>
              <div>
                <p className="text-primary font-black text-lg leading-tight">Palm Group Realty</p>
                <div className="flex items-center gap-1 mt-1">
                  <ShieldCheck className="w-3 h-3 text-secondary" />
                  <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Certified Partner</span>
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

function Loader2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="animate-spin"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}
