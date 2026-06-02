
import { Navbar } from '@/components/layout/Navbar';
import { AISearch } from '@/components/search/AISearch';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { Button } from '@/components/ui/button';
import { ChevronRight, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/nexkey-hero/1920/1080"
            alt="Luxury Penthouse"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-white mb-6 leading-tight">
            Find Your <span className="text-gradient">Nocturnal</span> Prestige
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover a curated collection of ultra-luxury apartments and estates. AI-powered search for the modern connoisseur.
          </p>
          
          <AISearch />
        </div>
      </section>

      {/* Stats/Features Banner */}
      <section className="py-20 bg-secondary/30 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Properties Managed', val: '2,500+' },
              { label: 'Premium Buildings', val: '120+' },
              { label: 'Verified Owners', val: '800+' },
              { label: 'Happy Families', val: '1,400+' },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-3xl font-headline font-bold text-white mb-1">{stat.val}</span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl font-headline font-bold text-white mb-4">New Arrivals</h2>
            <p className="text-muted-foreground">The latest luxury additions to the NexKey portfolio.</p>
          </div>
          <Button variant="link" className="text-accent hover:text-accent/80 gap-2 p-0 h-auto">
            View All Properties <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {LISTINGS.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-headline font-bold">N</span>
                </div>
                <span className="text-xl font-headline font-bold text-white tracking-tight">NexKey</span>
              </div>
              <p className="text-muted-foreground max-w-sm">
                Redefining high-end property search with AI precision and elite service. Your gateway to the world's most prestigious living spaces.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-headline font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-muted-foreground text-sm">
                <li><a href="#" className="hover:text-accent transition-colors">Properties</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Buildings</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Owner Dashboard</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Create Listing</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-headline font-semibold mb-6">Support</h4>
              <ul className="space-y-4 text-muted-foreground text-sm">
                <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Help Center</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
            <span>© 2026 NexKey Technologies. All rights reserved.</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">X (Twitter)</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
