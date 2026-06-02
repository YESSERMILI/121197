
import { LISTINGS, BUILDINGS } from '@/app/lib/mock-data';
import { Navbar } from '@/components/layout/Navbar';
import Image from 'next/image';
import { Bed, Bath, Maximize, Building2, MapPin, Shield, Star, Mail, MessageSquare, Phone, ChevronLeft, ArrowRight, Share2, Heart, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function ListingDetails({ params }: { params: { id: string } }) {
  const listing = LISTINGS.find(l => l.id === params.id);
  if (!listing) return <div className="p-20 text-center font-bold">Listing not found</div>;
  
  const building = BUILDINGS.find(b => b.id === listing.buildingId);

  return (
    <div className="min-h-screen bg-white pb-32 lg:pb-0">
      <Navbar />
      
      {/* Sticky Header Info for Desktop */}
      <div className="pt-24 max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <Link href="/" className="inline-flex items-center text-xs font-black text-muted-foreground hover:text-primary transition-colors gap-1.5 uppercase tracking-widest mb-4">
              <ChevronLeft className="w-4 h-4" />
              Back to Marketplace
            </Link>
            <h1 className="text-3xl md:text-5xl font-headline font-black text-primary tracking-tighter leading-none">
              {listing.title}
            </h1>
            <div className="flex items-center gap-4 mt-4 text-sm font-bold text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-secondary" />
                {building?.name}, {building?.area}
              </div>
              <div className="h-4 w-[1px] bg-border" />
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                4.9 <span className="text-muted-foreground/50 font-medium">(24 reviews)</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon" className="rounded-xl h-12 w-12 border-accent">
              <Share2 className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-xl h-12 w-12 border-accent">
              <Heart className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px] md:h-[650px]">
          <div className="md:col-span-3 relative rounded-[32px] overflow-hidden group shadow-2xl shadow-primary/5">
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden md:flex flex-col gap-4">
            <div className="relative flex-1 rounded-[24px] overflow-hidden group">
              <Image src={listing.images[1] || listing.images[0]} alt="Gallery 2" fill className="object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="relative flex-1 rounded-[24px] overflow-hidden group">
              <Image src={listing.images[0]} alt="Gallery 3" fill className="object-cover hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <span className="text-white font-black text-2xl">+18</span>
                <span className="text-white/80 text-[10px] font-bold uppercase tracking-widest">More Photos</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-3 gap-16 pb-24">
        {/* Left Column: Content */}
        <div className="lg:col-span-2 space-y-16">
          {/* Attributes Bar */}
          <div className="flex flex-wrap items-center gap-10 py-8 px-10 bg-accent rounded-[32px] border border-accent">
            {[
              { label: 'Bedrooms', val: listing.bedrooms, icon: Bed },
              { label: 'Bathrooms', val: listing.bathrooms, icon: Bath },
              { label: 'Area', val: `${listing.surface} m²`, icon: Maximize },
              { label: 'Floor', val: `Level ${listing.floor}`, icon: Building2 },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <p className="text-xl font-headline font-black text-primary leading-none mb-1">{item.val}</p>
                  <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{item.label}</p>
                </div>
              </div>
            ))}
          </div>

          <section>
            <h3 className="text-3xl font-headline font-black text-primary tracking-tighter mb-8">About This Property</h3>
            <div className="prose prose-slate max-w-[800px]">
              <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap font-medium">
                {listing.description}
              </p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Badge className="bg-secondary/5 text-secondary border-secondary/10 px-4 py-2 rounded-xl text-xs font-bold">Smart Home System</Badge>
              <Badge className="bg-secondary/5 text-secondary border-secondary/10 px-4 py-2 rounded-xl text-xs font-bold">Floor to Ceiling Windows</Badge>
              <Badge className="bg-secondary/5 text-secondary border-secondary/10 px-4 py-2 rounded-xl text-xs font-bold">Private Balcony</Badge>
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-3xl font-headline font-black text-primary tracking-tighter">Building Highlights</h3>
              <Badge className="bg-accent text-primary border-none px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">Premium Residence</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {building?.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-5 p-5 bg-white border border-accent rounded-3xl hover:border-secondary/20 transition-all">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <span className="font-bold text-lg text-primary">{amenity}</span>
                    <p className="text-xs text-muted-foreground font-medium">Verified Facility</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Sticky Contact Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white border border-accent p-10 rounded-[40px] shadow-[0_40px_80px_rgba(0,0,0,0.06)]">
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[11px] text-muted-foreground uppercase tracking-widest font-black">Currently Available</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-headline font-black text-primary tracking-tighter">${listing.price.toLocaleString()}</span>
                {listing.type === 'rent' && <span className="text-lg text-muted-foreground font-bold">/mo</span>}
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Full Name</label>
                <Input placeholder="E.g. Alexander Pierce" className="bg-accent border-none h-14 rounded-2xl focus-visible:ring-1 focus-visible:ring-secondary/20 font-bold px-6" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Phone Number</label>
                <Input placeholder="+1 (555) 000-0000" className="bg-accent border-none h-14 rounded-2xl focus-visible:ring-1 focus-visible:ring-secondary/20 font-bold px-6" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">Your Message</label>
                <Textarea 
                  placeholder="I'm interested in booking a viewing for this property." 
                  className="bg-accent border-none rounded-2xl h-32 focus-visible:ring-1 focus-visible:ring-secondary/20 font-medium px-6 py-4"
                />
              </div>
              <Button className="w-full h-16 rounded-2xl bg-primary text-white font-black text-base gap-3 hover:opacity-95 transition-all mt-4 group shadow-2xl shadow-primary/10">
                Contact Agent
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Button variant="outline" className="h-14 rounded-2xl border-accent text-primary font-bold gap-2">
                  <MessageSquare className="w-4 h-4 text-secondary" />
                  WhatsApp
                </Button>
                <Button variant="outline" className="h-14 rounded-2xl border-accent text-primary font-bold gap-2">
                  <Phone className="w-4 h-4 text-secondary" />
                  Call
                </Button>
              </div>
            </div>

            <div className="mt-10 pt-10 border-t border-accent flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-accent overflow-hidden relative shadow-sm">
                <Image src="https://picsum.photos/seed/agent/120/120" alt="Agent" fill className="object-cover" />
              </div>
              <div>
                <p className="text-primary font-black text-lg leading-tight">Palm Group Realty</p>
                <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-1">Certified Partner</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-accent p-6 flex items-center gap-6 z-50">
        <div className="flex-1">
          <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest mb-1">Total Price</p>
          <p className="text-2xl font-black text-primary">${listing.price.toLocaleString()}</p>
        </div>
        <Button className="flex-[1.5] h-16 rounded-2xl bg-primary text-white font-black shadow-xl shadow-primary/10">
          Contact Agent
        </Button>
      </div>
    </div>
  );
}
