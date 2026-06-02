"use client";

import { useState, useMemo, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { ArrowUpDown, SearchX, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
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
    'recommended': 'Recommended',
    'price-asc': 'Price: Low to High',
    'price-desc': 'Price: High to Low',
    'newest': 'Newest Arrivals'
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar onSearch={handleSearch} />
      
      <main className="pt-24 max-w-7xl mx-auto px-6 flex gap-10">
        <aside className="hidden lg:block w-72 shrink-0 sticky top-24 h-[calc(100vh-120px)] py-6">
          <FilterSidebar onFilterChange={handleFilterChange} />
        </aside>

        <div className="flex-1 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">
                Available Properties
              </h1>
              <p className="text-xs text-muted-foreground font-medium mt-1">
                Showing {filteredAndSortedListings.length} verified listings
              </p>
            </div>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="rounded-xl h-10 px-4 text-xs font-bold uppercase tracking-widest gap-2">
                  <ArrowUpDown className="w-4 h-4" />
                  Sort: {sortLabels[sortBy]}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="rounded-xl border-slate-100 shadow-xl p-1 min-w-[200px]">
                {(['recommended', 'price-asc', 'price-desc', 'newest'] as SortOption[]).map((option) => (
                  <DropdownMenuItem 
                    key={option}
                    onClick={() => setSortBy(option)}
                    className="rounded-lg h-10 px-4 text-xs font-bold transition-colors flex justify-between items-center"
                  >
                    {sortLabels[option]}
                    {sortBy === option && <Check className="w-3.5 h-3.5 text-secondary" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredAndSortedListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {filteredAndSortedListings.length === 0 && (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6">
                <SearchX className="w-10 h-10 text-slate-200" />
              </div>
              <h3 className="text-xl font-bold text-primary">No properties found</h3>
              <p className="text-muted-foreground text-sm mt-2 max-w-xs">
                Try adjusting your filters or search query to find more options.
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
                }}
                className="mt-8 rounded-xl px-8 h-11 font-bold text-xs uppercase tracking-widest bg-primary text-white"
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </main>

      <MobileNav />
    </div>
  );
}