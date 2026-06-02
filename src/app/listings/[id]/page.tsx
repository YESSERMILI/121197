
import { LISTINGS, BUILDINGS } from '@/app/lib/mock-data';
import { Navbar } from '@/components/layout/Navbar';
import Image from 'next/image';
import { Bed, Bath, Maximize, Building2, MapPin, Shield, Star, Waves, User, Phone, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

export default function ListingDetails({ params }: { params: { id: string } }) {
  const listing = LISTINGS.find(l => l.id === params.id);
  if (!listing) return <div>Listing not found</div>;
  
  const building = BUILDINGS.find(b => b.id === listing.buildingId);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Gallery Section */}
      <div className="pt-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[600px] max-w-[1440px] mx-auto px-4 py-4">
          <div className="md:col-span-3 relative rounded-[24px] overflow-hidden">
            <Image
              src={listing.images[0]}
              alt={listing.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="hidden md:flex flex-col gap-2">
            <div className="relative flex-1 rounded-[24px] overflow-hidden">
              <Image src={listing.images[1] || listing.images[0]} alt="Gallery 2" fill className="object-cover" />
            </div>
            <div className="relative flex-1 rounded-[24px] overflow-hidden">
              <Image src={listing.images[0]} alt="Gallery 3" fill className="object-cover" />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                <span className="text-white font-headline font-bold text-lg">+12 Photos</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-primary text-white uppercase tracking-widest text-[10px]">
                {listing.type}
              </Badge>
              <Badge variant="outline" className="text-accent border-accent uppercase tracking-widest text-[10px]">
                {listing.status}
              </Badge>
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-white mb-6 leading-tight">
              {listing.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{building?.name}, {building?.area}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-white font-medium">4.9</span>
                <span>(12 Reviews)</span>
              </div>
            </div>
          </section>

          <section className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { label: 'Bedrooms', val: listing.bedrooms, icon: Bed },
              { label: 'Bathrooms', val: listing.bathrooms, icon: Bath },
              { label: 'Surface', val: `${listing.surface} m²`, icon: Maximize },
              { label: 'Floor', val: listing.floor, icon: Building2 },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 rounded-[20px] flex flex-col items-center text-center">
                <item.icon className="w-6 h-6 text-primary mb-3" />
                <span className="text-xl font-headline font-bold text-white">{item.val}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{item.label}</span>
              </div>
            ))}
          </section>

          <section>
            <h3 className="text-2xl font-headline font-semibold text-white mb-6">About This Property</h3>
            <p className="text-muted-foreground text-lg leading-relaxed whitespace-pre-wrap">
              {listing.description}
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-headline font-semibold text-white mb-6">Building Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {building?.amenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl text-white">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium">{amenity}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Contact Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 glass-card p-8 rounded-[24px] shadow-2xl">
            <div className="mb-8">
              <span className="text-sm text-muted-foreground uppercase tracking-widest font-medium">Price</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-4xl font-headline font-bold text-accent">${listing.price.toLocaleString()}</span>
                {listing.type === 'rent' && <span className="text-muted-foreground">/ month</span>}
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Full Name</label>
                <Input placeholder="John Doe" className="bg-white/5 border-white/10 rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Email Address</label>
                <Input placeholder="john@example.com" className="bg-white/5 border-white/10 rounded-xl" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Message</label>
                <Textarea 
                  placeholder="I am interested in this property..." 
                  className="bg-white/5 border-white/10 rounded-xl h-32"
                />
              </div>
              <Button className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-lg gap-2">
                <Mail className="w-5 h-5" />
                Contact Owner
              </Button>
              <Button variant="outline" className="w-full h-14 rounded-xl border-white/10 text-white font-bold gap-2 hover:bg-white/5">
                <MessageSquare className="w-5 h-5 text-accent" />
                WhatsApp Chat
              </Button>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <User className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-white font-medium">Palm Group Realty</p>
                <p className="text-xs text-muted-foreground">Trusted Owner since 2019</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
