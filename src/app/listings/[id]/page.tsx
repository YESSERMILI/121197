import { LISTINGS, BUILDINGS } from '@/app/lib/mock-data';
import { Navbar } from '@/components/layout/Navbar';
import Image from 'next/image';
import { Bed, Bath, Maximize, Building2, MapPin, Shield, Star, User, Mail, MessageSquare, Phone, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function ListingDetails({ params }: { params: { id: string } }) {
  const listing = LISTINGS.find(l => l.id === params.id);
  if (!listing) return <div>Listing not found</div>;
  
  const building = BUILDINGS.find(b => b.id === listing.buildingId);

  return (
    <div className="min-h-screen bg-white pb-24 lg:pb-0">
      <Navbar />
      
      {/* Breadcrumbs / Back */}
      <div className="pt-24 max-w-7xl mx-auto px-4 md:px-6">
        <Link href="/" className="inline-flex items-center text-sm font-bold text-muted-foreground hover:text-primary transition-colors gap-1 mb-6">
          <ChevronLeft className="w-4 h-4" />
          Back to Search
        </Link>
      </div>

      {/* Gallery Section - Full Width */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-6 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px] md:h-[600px]">
          <div className="md:col-span-3 relative rounded-2xl overflow-hidden group">
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              priority
            />
          </div>
          <div className="hidden md:flex flex-col gap-4">
            <div className="relative flex-1 rounded-2xl overflow-hidden group">
              <Image src={listing.images[1] || listing.images[0]} alt="Gallery 2" fill className="object-cover group-hover:scale-105 transition-transform" />
            </div>
            <div className="relative flex-1 rounded-2xl overflow-hidden group">
              <Image src={listing.images[0]} alt="Gallery 3" fill className="object-cover group-hover:scale-105 transition-transform" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-bold">+12 Photos</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-3 gap-12 pb-20">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-secondary text-white uppercase tracking-widest text-[10px] font-bold px-3 py-1">
                {listing.type === 'rent' ? 'For Rent' : 'For Sale'}
              </Badge>
              <Badge variant="outline" className="text-muted-foreground border-border uppercase tracking-widest text-[10px] font-bold px-3 py-1">
                {listing.status}
              </Badge>
            </div>
            <h1 className="text-3xl md:text-5xl font-headline font-bold text-primary mb-6 leading-tight">
              {listing.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-5 h-5 text-secondary" />
                <span className="font-medium">{building?.name}, {building?.area}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-primary font-bold">4.9</span>
                <span className="text-muted-foreground text-sm font-medium">(12 Reviews)</span>
              </div>
            </div>
          </section>

          {/* Quick Stats Grid */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Bedrooms', val: listing.bedrooms, icon: Bed },
              { label: 'Bathrooms', val: listing.bathrooms, icon: Bath },
              { label: 'Surface', val: `${listing.surface} m²`, icon: Maximize },
              { label: 'Floor', val: listing.floor, icon: Building2 },
            ].map((item, i) => (
              <div key={i} className="bg-accent/50 p-6 rounded-2xl flex flex-col items-center text-center border border-border/50">
                <item.icon className="w-6 h-6 text-secondary mb-3" />
                <span className="text-xl font-bold text-primary">{item.val}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold mt-1">{item.label}</span>
              </div>
            ))}
          </section>

          <section>
            <h3 className="text-2xl font-headline font-bold text-primary mb-6">About This Property</h3>
            <p className="text-muted-foreground text-lg leading-relaxed whitespace-pre-wrap">
              {listing.description}
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-headline font-bold text-primary mb-6">Building Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {building?.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-accent/30 rounded-2xl border border-border/40">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    <Shield className="w-5 h-5 text-secondary" />
                  </div>
                  <span className="font-bold text-sm text-primary">{amenity}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Contact Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white border border-border p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)]">
            <div className="mb-8">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Total Price</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-headline font-bold text-primary">${listing.price.toLocaleString()}</span>
                {listing.type === 'rent' && <span className="text-muted-foreground font-medium">/ month</span>}
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-primary uppercase tracking-tight">Your Full Name</label>
                <Input placeholder="John Doe" className="bg-accent/50 border-none h-12 rounded-xl focus-visible:ring-1 focus-visible:ring-secondary/20" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-primary uppercase tracking-tight">Email Address</label>
                <Input placeholder="john@example.com" className="bg-accent/50 border-none h-12 rounded-xl focus-visible:ring-1 focus-visible:ring-secondary/20" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-primary uppercase tracking-tight">Your Message</label>
                <Textarea 
                  placeholder="I am interested in this property..." 
                  className="bg-accent/50 border-none rounded-xl h-32 focus-visible:ring-1 focus-visible:ring-secondary/20"
                />
              </div>
              <Button className="w-full h-14 rounded-xl bg-primary text-white font-bold text-base gap-2 hover:opacity-90 transition-opacity mt-4">
                <Mail className="w-5 h-5" />
                Contact Owner
              </Button>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <Button variant="outline" className="h-12 rounded-xl border-border text-primary font-bold gap-2">
                  <MessageSquare className="w-4 h-4 text-secondary" />
                  WhatsApp
                </Button>
                <Button variant="outline" className="h-12 rounded-xl border-border text-primary font-bold gap-2">
                  <Phone className="w-4 h-4 text-secondary" />
                  Call
                </Button>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-muted-foreground overflow-hidden relative">
                <Image src="https://picsum.photos/seed/agent/100/100" alt="Agent" fill className="object-cover" />
              </div>
              <div>
                <p className="text-primary font-bold">Palm Group Realty</p>
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Premium Partner</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4 flex items-center gap-4 z-50">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Price</p>
          <p className="text-xl font-bold text-primary">${listing.price.toLocaleString()}</p>
        </div>
        <Button className="flex-1 h-12 rounded-xl bg-primary text-white font-bold">
          Contact Agent
        </Button>
      </div>
    </div>
  );
}