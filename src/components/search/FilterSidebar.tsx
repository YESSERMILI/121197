"use client";

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { useState, useEffect } from 'react';
import { Filter, RotateCcw, Home, Building2, MapPin } from 'lucide-react';

interface FilterSidebarProps {
  onFilterChange: (filters: { type: string; priceMax: number; bedrooms: string }) => void;
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [priceMax, setPriceMax] = useState(10000000);
  const [activeType, setActiveType] = useState('all');
  const [bedrooms, setBedrooms] = useState('Any');

  useEffect(() => {
    onFilterChange({ type: activeType, priceMax, bedrooms });
  }, [activeType, priceMax, bedrooms, onFilterChange]);

  const resetFilters = () => {
    setActiveType('all');
    setPriceMax(10000000);
    setBedrooms('Any');
  };

  return (
    <div className="space-y-10 pb-20 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-headline font-black text-primary flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-secondary/10 flex items-center justify-center">
            <Filter className="w-4 h-4 text-secondary" />
          </div>
          Refine
        </h2>
        <Button 
          variant="ghost" 
          onClick={resetFilters}
          className="h-10 px-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary rounded-xl"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-2" />
          Reset
        </Button>
      </div>

      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Transaction Type</h3>
        <div className="grid grid-cols-3 gap-2 p-1.5 bg-accent/40 rounded-2xl border border-border/40">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                activeType === t 
                  ? 'bg-white text-primary shadow-sm border border-border/20' 
                  : 'text-muted-foreground/60 hover:text-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-border/40" />

      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Budget Cap</h3>
          <span className="text-lg font-black text-secondary tracking-tighter">${priceMax.toLocaleString()}</span>
        </div>
        <Slider 
          value={[priceMax]} 
          max={10000000} 
          step={10000}
          onValueChange={(vals) => setPriceMax(vals[0])}
          className="py-4"
        />
        <div className="flex justify-between text-[9px] font-black text-muted-foreground uppercase tracking-widest opacity-50">
          <span>Min $0</span>
          <span>Max $10M+</span>
        </div>
      </div>

      <Separator className="bg-border/40" />

      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Bedrooms</h3>
        <div className="grid grid-cols-4 gap-2">
          {['Any', '1', '2', '3+'].map((num) => (
            <button 
              key={num} 
              onClick={() => setBedrooms(num)}
              className={`rounded-xl h-12 text-xs font-black transition-all border ${
                bedrooms === num 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/10' 
                  : 'bg-white text-muted-foreground border-border/60 hover:border-primary/40'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-border/40" />

      <div className="space-y-8">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Quick Locations</h3>
        <div className="space-y-3">
          {['Downtown Core', 'Beachside Front', 'Financial District', 'Suburban Heights'].map((loc) => (
            <button key={loc} className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white border border-border/40 hover:border-secondary/40 hover:bg-secondary/[0.02] group transition-all text-left">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                <MapPin className="w-4 h-4 text-muted-foreground group-hover:text-secondary" />
              </div>
              <div>
                <p className="text-sm font-black text-primary group-hover:text-secondary transition-colors">{loc}</p>
                <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">Verified Area</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}