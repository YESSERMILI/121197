"use client";

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { SlidersHorizontal, ArrowUpDown, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function ListingsFeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    priceMax: 10000000,
    bedrooms: 'Any'
  });

  const filteredListings = useMemo(() => {
    return LISTINGS.filter((listing) => {
      const matchesSearch = 
        listing.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = filters.type === 'all' || listing.type === filters.type;
      
      const matchesPrice = listing.price <= filters.priceMax;
      
      const matchesBedrooms = 
        filters.bedrooms === 'Any' || 
        (filters.bedrooms === '3+' ? listing.bedrooms >= 3 : listing.bedrooms.toString() === filters.bedrooms);

      return matchesSearch && matchesType && matchesPrice && matchesBedrooms;
    });
  }, [searchQuery, filters]);

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar onSearch={(q) => setSearchQuery(q)} />
      
      <main className="pt-[88px] max-w-[1440px] mx-auto px-4 md:px-6 flex gap-12">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block w-[320px] sticky top-[88px] h-[calc(100vh-88px)] py-6 overflow-y-auto border-r border-border/40 pr-8 scrollbar-hide">
          <FilterSidebar onFilterChange={(f) => setFilters(f)} />
        </aside>

        {/* Listings Feed */}
        <div className="flex-1 py-6 pb-24 lg:pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-3">
                <div className="w-1 h-1 rounded-full bg-secondary animate-pulse" />
                Discovery
              </div>
              <h1 className="text-4xl md:text-5xl font-headline font-black text-primary tracking-tighter flex items-baseline gap-4">
                Available Units
                <span className="text-muted-foreground/30 font-medium text-lg tracking-normal">/ {filteredListings.length} properties</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="outline" className="rounded-[1.25rem] border-border/60 h-12 px-6 gap-2 text-sm font-black uppercase tracking-widest md:hidden hover:bg-accent">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
              <div className="flex items-center gap-3 px-6 h-12 bg-accent/40 rounded-[1.25rem] text-[10px] font-black text-primary cursor-pointer hover:bg-accent transition-all border border-transparent hover:border-border/60 uppercase tracking-widest shadow-sm">
                <ArrowUpDown className="w-4 h-4 text-secondary" />
                Sort: Newest
              </div>
            </div>
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {/* Empty State */}
          {filteredListings.length === 0 && (
            <div className="flex flex-col items-center justify-center py-40 text-center animate-in fade-in duration-700">
              <div className="w-32 h-32 bg-accent/30 rounded-[3rem] flex items-center justify-center mb-10 border border-border/20">
                <SearchX className="w-12 h-12 text-muted-foreground/40" />
              </div>
              <h3 className="text-3xl font-headline font-black text-primary tracking-tight">No properties found</h3>
              <p className="text-muted-foreground font-medium mt-3 max-w-sm text-lg">We couldn't find any listings matching your current filters. Try resetting or adjusting them.</p>
              <Button 
                onClick={() => {
                  setFilters({ type: 'all', priceMax: 10000000, bedrooms: 'Any' });
                  setSearchQuery('');
                }}
                className="mt-10 rounded-[1.5rem] px-12 h-14 font-black text-xs uppercase tracking-widest bg-primary text-white shadow-xl shadow-primary/10 hover:scale-105 active:scale-95 transition-all"
              >
                Reset All Filters
              </Button>
            </div>
          )}
        </div>
      </main>

      <MobileNav />
    </div>
  );
}