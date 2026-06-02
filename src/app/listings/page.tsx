
"use client";

import { useState, useMemo, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { SlidersHorizontal, ArrowUpDown, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ListingsFeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    priceMax: 10000000,
    bedrooms: 'Any',
    buildingId: 'all'
  });

  const handleFilterChange = useCallback((newFilters: typeof filters) => {
    setFilters(newFilters);
  }, []);

  const handleSearch = useCallback((q: string) => {
    setSearchQuery(q);
  }, []);

  const filteredListings = useMemo(() => {
    return LISTINGS.filter((listing) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        listing.title.toLowerCase().includes(q) ||
        listing.description.toLowerCase().includes(q) ||
        listing.type.toLowerCase().includes(q);
      
      const matchesType = filters.type === 'all' || listing.type === filters.type;
      const matchesPrice = listing.price <= filters.priceMax;
      const matchesBedrooms = 
        filters.bedrooms === 'Any' || 
        (filters.bedrooms === '3+' ? listing.bedrooms >= 3 : listing.bedrooms.toString() === filters.bedrooms);
      const matchesBuilding = filters.buildingId === 'all' || listing.buildingId === filters.buildingId;

      return matchesSearch && matchesType && matchesPrice && matchesBedrooms && matchesBuilding;
    });
  }, [searchQuery, filters]);

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar onSearch={handleSearch} />
      
      <main className="pt-[72px] max-w-[1440px] mx-auto px-4 md:px-6 flex gap-10">
        <aside className="hidden lg:block w-[320px] sticky top-[72px] h-[calc(100vh-72px)] py-10 overflow-y-auto border-r border-border/40 pr-8 scrollbar-hide">
          <FilterSidebar onFilterChange={handleFilterChange} />
        </aside>

        <div className="flex-1 py-10 pb-24 lg:pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-secondary mb-2">Marketplace Discovery</p>
              <h1 className="text-3xl md:text-5xl font-headline font-black text-primary tracking-tighter">
                Available Units
                <span className="text-muted-foreground/30 font-light ml-3">/ {filteredListings.length} properties</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" className="rounded-xl border-border h-11 px-4 gap-2 text-sm font-bold md:hidden hover:bg-accent">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
              <div className="flex items-center gap-2 px-4 h-11 bg-accent/60 rounded-xl text-[10px] font-black text-primary/60 cursor-pointer hover:bg-accent hover:text-primary transition-all uppercase tracking-widest border border-transparent hover:border-border/60">
                <ArrowUpDown className="w-4 h-4 text-secondary" />
                SORT: RECOMMENDED
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-4 scrollbar-hide">
            {['All Hubs', 'Downtown Core', 'Beachside Front', 'Financial District', 'Uptown Village'].map((area, i) => (
              <Badge key={i} className={`cursor-pointer px-5 h-9 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                i === 0 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/10' 
                  : 'bg-white text-primary/40 border-border/60 hover:border-secondary hover:text-secondary'
              }`}>
                {area}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {filteredListings.length === 0 && (
            <div className="flex flex-col items-center justify-center py-40 text-center animate-in fade-in zoom-in-95 duration-700">
              <div className="w-24 h-24 bg-accent/40 rounded-[2.5rem] flex items-center justify-center mb-8 border border-border/40">
                <SearchX className="w-10 h-10 text-primary/20" />
              </div>
              <h3 className="text-2xl font-headline font-black text-primary tracking-tight">Zero matches found</h3>
              <p className="text-muted-foreground font-medium mt-2 max-w-sm text-base leading-relaxed">
                Adjust your filters or area selection to find available premium units.
              </p>
              <Button 
                onClick={() => {
                  setFilters({ type: 'all', priceMax: 10000000, bedrooms: 'Any', buildingId: 'all' });
                  setSearchQuery('');
                }}
                className="mt-10 rounded-2xl px-10 h-14 font-black text-xs uppercase tracking-widest bg-primary text-white shadow-xl shadow-primary/10 hover:scale-105 active:scale-95 transition-all"
              >
                Reset Marketplace
              </Button>
            </div>
          )}
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
