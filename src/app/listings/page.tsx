
"use client";

import { Navbar } from '@/components/layout/Navbar';
import { ListingCard } from '@/components/listings/ListingCard';
import { LISTINGS } from '@/app/lib/mock-data';
import { FilterSidebar } from '@/components/search/FilterSidebar';
import { MobileNav } from '@/components/layout/MobileNav';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ListingsFeed() {
  return (
    <div className="min-h-screen bg-[#FDFDFD]">
      <Navbar />
      
      <main className="pt-[72px] max-w-[1440px] mx-auto px-4 md:px-6 flex gap-10">
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block w-[320px] sticky top-[72px] h-[calc(100vh-72px)] py-10 overflow-y-auto border-r border-accent/50 pr-8 scrollbar-hide">
          <FilterSidebar />
        </aside>

        {/* Listings Feed */}
        <div className="flex-1 py-10 pb-24 lg:pb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-secondary mb-2">Discovery</p>
              <h1 className="text-3xl md:text-4xl font-headline font-black text-primary tracking-tighter">
                Available Properties
                <span className="text-muted-foreground/30 font-light ml-3">/ {LISTINGS.length} units</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="outline" className="rounded-xl border-accent h-11 px-4 gap-2 text-sm font-bold md:hidden">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </Button>
              <div className="flex items-center gap-2 px-4 h-11 bg-accent/50 rounded-xl text-xs font-black text-primary cursor-pointer hover:bg-accent transition-colors">
                <ArrowUpDown className="w-4 h-4 text-secondary" />
                SORT: NEWEST FIRST
              </div>
            </div>
          </div>

          {/* Listings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {LISTINGS.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>

          {/* Empty State */}
          {LISTINGS.length === 0 && (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">🏢</span>
              </div>
              <h3 className="text-2xl font-headline font-black text-primary">No matching properties</h3>
              <p className="text-muted-foreground font-medium mt-2">Try broadening your search criteria or adjusting filters.</p>
              <Button className="mt-8 rounded-xl px-8 h-12 font-bold bg-primary text-white">Reset All Filters</Button>
            </div>
          )}
        </div>
      </main>

      {/* Mobile Navigation */}
      <MobileNav />
    </div>
  );
}
