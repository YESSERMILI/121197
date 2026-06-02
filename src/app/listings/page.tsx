"use client";

import { useState, useMemo, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { ArrowUpDown, SearchX, Check } from 'lucide-react';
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
      
      <main className="pt-[160px] max-w-[1440px] mx-auto px-4 md:px-12 flex gap-16">
        <aside className="hidden lg:block w-[340px] shrink-0 sticky top-[160px] h-[calc(100vh-200px)] py-10 pr-12 border-r border-slate-100 overflow-hidden">
          <FilterSidebar onFilterChange={handleFilterChange} />
        </aside>

        <div className="flex-1 py-10 pb-32 lg:pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-10">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.5em] text-secondary mb-4 opacity-70">Inventory Overview</p>
              <h1 className="text-5xl md:text-6xl font-headline font-black text-primary tracking-tighter leading-none">
                Available Units
                <span className="text-muted-foreground/20 font-light ml-6">/ {filteredAndSortedListings.length}</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-6">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex items-center gap-4 px-10 h-20 bg-slate-50 hover:bg-slate-100 rounded-[1.75rem] text-[11px] font-black text-primary/70 cursor-pointer transition-all uppercase tracking-[0.2em] border border-slate-100/50 shadow-sm">
                    <ArrowUpDown className="w-5 h-5 text-secondary" />
                    SORT: {sortLabels[sortBy]}
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="rounded-[1.75rem] border-slate-100 shadow-2xl p-3 min-w-[260px] bg-white/95 backdrop-blur-xl">
                  {(['recommended', 'price-asc', 'price-desc', 'newest'] as SortOption[]).map((option) => (
                    <DropdownMenuItem 
                      key={option}
                      onClick={() => setSortBy(option)}
                      className="rounded-2xl h-14 px-6 text-[10px] font-black uppercase tracking-[0.2em] cursor-pointer hover:bg-slate-50 transition-colors flex justify-between items-center mb-1 last:mb-0"
                    >
                      {sortLabels[option]}
                      {sortBy === option && <Check className="w-4 h-4 text-secondary" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-16 overflow-x-auto pb-4 scrollbar-hide">
            {['All Hubs', 'Downtown Core', 'Beachside Front', 'Financial District', 'Uptown Village'].map((area, i) => (
              <Badge key={i} className={`cursor-pointer px-10 h-14 rounded-[1.5rem] text-[10px] font-black uppercase tracking-[0.2em] border transition-all duration-500 shadow-sm ${
                i === 0 
                  ? 'bg-primary text-white border-primary shadow-xl shadow-primary/10 scale-105' 
                  : 'bg-white text-primary/30 border-slate-100 hover:border-secondary hover:text-secondary hover:bg-secondary/5'
              }`}>
                {area}
              </Badge>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
            {filteredAndSortedListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {filteredAndSortedListings.length === 0 && (
            <div className="flex flex-col items-center justify-center py-48 text-center animate-in fade-in zoom-in-95 duration-1000">
              <div className="w-32 h-32 bg-slate-50 rounded-[3.5rem] flex items-center justify-center mb-10 border border-slate-100 shadow-inner">
                <SearchX className="w-14 h-14 text-slate-200" />
              </div>
              <h3 className="text-4xl font-headline font-black text-primary tracking-tight">Zero Matches</h3>
              <p className="text-muted-foreground font-medium mt-4 max-w-sm text-xl leading-relaxed opacity-60">
                Refine your selection parameters to locate premium units.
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
                className="mt-12 rounded-[2rem] px-16 h-20 font-black text-[11px] uppercase tracking-[0.3em] bg-primary text-white shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
              >
                Reset Parameters
              </Button>
            </div>
          )}
        </div>
      </main>

      <MobileNav />
    </div>
  );
}