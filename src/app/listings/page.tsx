"use client";

import { useState, useMemo, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { SlidersHorizontal, ArrowUpDown, SearchX, MapPin, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ListingsFeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    priceMax: 10000000,
    bedrooms: 'Any'
  });

  // Stable callback to prevent infinite re-render loops with FilterSidebar's useEffect
  const handleFilterChange = useCallback((newFilters: typeof filters) => {
    setFilters(newFilters);
  }, []);

  const handleSearch = useCallback((q: string) => {
    setSearchQuery(q);
  }, []);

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
      <Navbar onSearch={handleSearch} />
      
      <main className="pt-[72px] max-w-[1440px] mx-auto px-4 md:px-6 flex gap-10">
        {/* Desktop Filter Sidebar - High-End Minimalist Design */}
        <aside className="hidden lg:block w-[300px] sticky top-[72px] h-[calc(100vh-72px)] py-10 overflow-y-auto border-r border-accent/50 pr-8 scrollbar-hide">
          <FilterSidebar onFilterChange={handleFilterChange} />
        </aside>

        {/* Listings Feed */}
        <div className="flex-1 py-10 pb-24 lg:pb-12">
          {/* Marketplace Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-4">
                <Sparkles className="w-3 h-3" />
                Curated Selection
              </div>
              <h1 className="text-4xl md:text-5xl font-headline font-black text-primary tracking-tighter flex items-baseline gap-4">
                Available Units
                <span className="text-muted-foreground/30 font-medium text-lg tracking-normal">/ {filteredListings.length} properties found</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="outline" className="rounded-2xl border-accent h-12 px-6 gap-2 text-xs font-black uppercase tracking-widest lg:hidden hover:bg-accent">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
              <div className="flex items-center gap-3 px-6 h-12 bg-accent/30 rounded-2xl text-[10px] font-black text-primary cursor-pointer hover:bg-white hover:shadow-xl hover:shadow-primary/5 transition-all border border-transparent hover:border-accent uppercase tracking-widest">
                <ArrowUpDown className="w-4 h-4 text-secondary" />
                Sort: Recommended
              </div>
            </div>
          </div>

          {/* Quick Area Tags */}
          <div className="flex items-center gap-3 mb-12 overflow-x-auto pb-4 scrollbar-hide">
            {['All Areas', 'Downtown', 'Beachside', 'Financial District', 'Uptown', 'Suburban'].map((area, i) => (
              <Badge key={i} variant={i === 0 ? "default" : "outline"} className="cursor-pointer px-6 h-10 rounded-xl text-[10px] font-black uppercase tracking-widest border-accent hover:border-secondary transition-colors shrink-0">
                {area}
              </Badge>
            ))}
          </div>

          {/* Listings Grid - Balanced Visual Weight */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {/* Empty State */}
          {filteredListings.length === 0 && (
            <div className="flex flex-col items-center justify-center py-40 text-center animate-in fade-in zoom-in-95 duration-700">
              <div className="w-32 h-32 bg-accent/30 rounded-[3rem] flex items-center justify-center mb-10 border border-accent/20">
                <SearchX className="w-12 h-12 text-muted-foreground/30" />
              </div>
              <h3 className="text-3xl font-headline font-black text-primary tracking-tight">No results found</h3>
              <p className="text-muted-foreground font-medium mt-3 max-w-sm text-lg leading-relaxed">
                Try adjusting your filters or location to find more luxury properties in our portfolio.
              </p>
              <Button 
                onClick={() => {
                  setFilters({ type: 'all', priceMax: 10000000, bedrooms: 'Any' });
                  setSearchQuery('');
                }}
                className="mt-12 rounded-[2rem] px-16 h-16 font-black text-xs uppercase tracking-widest bg-primary text-white shadow-2xl shadow-primary/10 hover:scale-105 active:scale-95 transition-all"
              >
                Reset All Parameters
              </Button>
            </div>
          )}
        </div>
      </main>

      <MobileNav />
    </div>
  );
}