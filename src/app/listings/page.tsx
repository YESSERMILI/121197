"use client";

import { useState, useMemo, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { SlidersHorizontal, ArrowUpDown, SearchX, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'newest';

export default function ListingsFeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [filters, setFilters] = useState({
    type: 'all',
    priceMax: 10000000,
    bedrooms: 'Any',
    bathrooms: 'Any',
    surfaceMax: 500,
    buildingId: 'all'
  });

  const handleFilterChange = useCallback((newFilters: typeof filters) => {
    setFilters(newFilters);
  }, []);

  const handleSearch = useCallback((q: string) => {
    setSearchQuery(q);
  }, []);

  const filteredAndSortedListings = useMemo(() => {
    let result = LISTINGS.filter((listing) => {
      const q = searchQuery.toLowerCase();
      const matchesSearch = 
        listing.title.toLowerCase().includes(q) ||
        listing.description.toLowerCase().includes(q) ||
        listing.type.toLowerCase().includes(q);
      
      const matchesType = filters.type === 'all' || listing.type === filters.type;
      const matchesPrice = listing.price <= filters.priceMax;
      const matchesSurface = listing.surface <= filters.surfaceMax;
      
      const matchesBedrooms = 
        filters.bedrooms === 'Any' || 
        (filters.bedrooms === '3+' ? listing.bedrooms >= 3 : listing.bedrooms.toString() === filters.bedrooms);
      
      const matchesBathrooms = 
        filters.bathrooms === 'Any' || 
        (filters.bathrooms === '3+' ? listing.bathrooms >= 3 : Math.floor(listing.bathrooms).toString() === filters.bathrooms);
        
      const matchesBuilding = filters.buildingId === 'all' || listing.buildingId === filters.buildingId;

      return matchesSearch && matchesType && matchesPrice && matchesSurface && matchesBedrooms && matchesBathrooms && matchesBuilding;
    });

    // Apply sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      default:
        // 'recommended' - use default order
        break;
    }

    return result;
  }, [searchQuery, filters, sortBy]);

  const sortLabels: Record<SortOption, string> = {
    'recommended': 'RECOMMENDED',
    'price-asc': 'PRICE: LOW TO HIGH',
    'price-desc': 'PRICE: HIGH TO LOW',
    'newest': 'NEWEST ARRIVALS'
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar onSearch={handleSearch} />
      
      <main className="pt-[80px] max-w-[1440px] mx-auto px-4 md:px-8 flex gap-12">
        <aside className="hidden lg:block w-[320px] shrink-0 sticky top-[80px] h-[calc(100vh-80px)] py-10 pr-10 border-r border-accent/50 overflow-hidden">
          <FilterSidebar onFilterChange={handleFilterChange} />
        </aside>

        <div className="flex-1 py-10 pb-32 lg:pb-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-8">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.3em] text-secondary mb-3">Marketplace Discovery</p>
              <h1 className="text-4xl md:text-5xl font-headline font-black text-primary tracking-tighter">
                Available Units
                <span className="text-muted-foreground/30 font-light ml-4">/ {filteredAndSortedListings.length} properties</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="outline" className="rounded-xl border-accent h-12 px-5 gap-2 text-sm font-bold md:hidden hover:bg-accent transition-all">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex items-center gap-3 px-6 h-14 bg-accent/40 rounded-2xl text-[10px] font-black text-primary/70 cursor-pointer hover:bg-accent hover:text-primary transition-all uppercase tracking-[0.2em] border border-transparent hover:border-accent">
                    <ArrowUpDown className="w-4 h-4 text-secondary" />
                    SORT: {sortLabels[sortBy]}
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-2xl border-accent shadow-xl p-2 min-w-[220px]">
                  {(['recommended', 'price-asc', 'price-desc', 'newest'] as SortOption[]).map((option) => (
                    <DropdownMenuItem 
                      key={option}
                      onClick={() => setSortBy(option)}
                      className="rounded-xl h-12 px-5 text-[10px] font-black uppercase tracking-widest cursor-pointer hover:bg-accent transition-colors flex justify-between items-center"
                    >
                      {sortLabels[option]}
                      {sortBy === option && <Check className="w-3 h-3 text-secondary" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-10 overflow-x-auto pb-4 scrollbar-hide">
            {['All Hubs', 'Downtown Core', 'Beachside Front', 'Financial District', 'Uptown Village'].map((area, i) => (
              <Badge key={i} className={`cursor-pointer px-8 h-12 rounded-2xl text-[10px] font-black uppercase tracking-widest border transition-all duration-300 ${
                i === 0 
                  ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/10' 
                  : 'bg-white text-primary/40 border-accent hover:border-secondary hover:text-secondary hover:bg-secondary/5'
              }`}>
                {area}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
            {filteredAndSortedListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {filteredAndSortedListings.length === 0 && (
            <div className="flex flex-col items-center justify-center py-40 text-center animate-in fade-in zoom-in-95 duration-700">
              <div className="w-24 h-24 bg-accent/40 rounded-[2.5rem] flex items-center justify-center mb-8 border border-accent">
                <SearchX className="w-10 h-10 text-primary/20" />
              </div>
              <h3 className="text-3xl font-headline font-black text-primary tracking-tight">Zero matches found</h3>
              <p className="text-muted-foreground font-medium mt-3 max-w-sm text-lg leading-relaxed">
                Adjust your filters or area selection to find available premium units.
              </p>
              <Button 
                onClick={() => {
                  setFilters({ 
                    type: 'all', 
                    priceMax: 10000000, 
                    bedrooms: 'Any', 
                    bathrooms: 'Any',
                    surfaceMax: 500,
                    buildingId: 'all' 
                  });
                  setSearchQuery('');
                  setSortBy('recommended');
                }}
                className="mt-10 rounded-2xl px-12 h-16 font-black text-xs uppercase tracking-widest bg-primary text-white shadow-2xl shadow-primary/10 hover:scale-105 active:scale-95 transition-all"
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
