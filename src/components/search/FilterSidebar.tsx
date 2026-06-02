"use client";

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { useState, useEffect, useRef } from 'react';
import { Filter, RotateCcw, Home, Building2, MapPin, Sparkles } from 'lucide-react';

interface FilterSidebarProps {
  onFilterChange: (filters: { type: string; priceMax: number; bedrooms: string }) => void;
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [priceMax, setPriceMax] = useState(10000000);
  const [activeType, setActiveType] = useState('all');
  const [bedrooms, setBedrooms] = useState('Any');

  const onFilterChangeRef = useRef(onFilterChange);
  useEffect(() => {
    onFilterChangeRef.current = onFilterChange;
  }, [onFilterChange]);

  useEffect(() => {
    onFilterChangeRef.current({ type: activeType, priceMax, bedrooms });
  }, [activeType, priceMax, bedrooms]);

  const resetFilters = () => {
    setActiveType('all');
    setPriceMax(10000000);
    setBedrooms('Any');
  };

  return (
    <div className="space-y-12 pb-20 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-headline font-black text-primary flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-md">
            <Filter className="w-4 h-4" />
          </div>
          Filters
        </h2>
        <Button 
          variant="ghost" 
          onClick={resetFilters}
          className="h-10 px-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-secondary rounded-xl hover:bg-secondary/5 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-2" />
          Reset
        </Button>
      </div>

      <div className="space-y-6">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60 flex items-center gap-2">
          Listing Type
          <Sparkles className="w-3 h-3 text-secondary/40" />
        </h3>
        <div className="grid grid-cols-3 gap-1 p-1 bg-accent/40 rounded-2xl border border-accent/20">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                activeType === t 
                  ? 'bg-white text-primary shadow-lg shadow-black/5 border border-border/50 scale-[1.02]' 
                  : 'text-primary/40 hover:text-primary hover:bg-white/50'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-border/40" />

      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60">Budget Ceiling</h3>
          <span className="text-xl font-black text-secondary tracking-tighter">${priceMax.toLocaleString()}</span>
        </div>
        <Slider 
          value={[priceMax]} 
          max={10000000} 
          step={50000}
          onValueChange={(vals) => setPriceMax(vals[0])}
          className="py-4"
        />
        <div className="flex justify-between text-[9px] font-black text-primary/20 uppercase tracking-widest">
          <span>Min $0</span>
          <span>Max $10M+</span>
        </div>
      </div>

      <Separator className="bg-border/40" />

      <div className="space-y-6">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60">Bedroom Count</h3>
        <div className="grid grid-cols-4 gap-2">
          {['Any', '1', '2', '3+'].map((num) => (
            <button 
              key={num} 
              onClick={() => setBedrooms(num)}
              className={`rounded-xl h-14 text-xs font-black transition-all duration-300 border ${
                bedrooms === num 
                  ? 'bg-primary text-white border-primary shadow-xl shadow-primary/10 scale-105 z-10' 
                  : 'bg-white text-primary/40 border-border/60 hover:border-secondary/40 hover:text-secondary'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-border/40" />

      <div className="space-y-8">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60">Popular Hubs</h3>
        <div className="space-y-3">
          {[
            { name: 'Downtown Core', count: 14, icon: Building2 },
            { name: 'Beachside Front', count: 8, icon: MapPin },
            { name: 'Financial District', count: 12, icon: Sparkles },
          ].map((loc) => (
            <button key={loc.name} className="w-full flex items-center justify-between p-4 rounded-2xl bg-white border border-border/50 hover:border-secondary/20 hover:bg-secondary/[0.02] group transition-all duration-300">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-accent/50 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all shadow-sm">
                  <loc.icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-black text-primary/80 group-hover:text-primary transition-colors">{loc.name}</p>
              </div>
              <span className="text-[10px] font-black text-primary/20 group-hover:text-secondary transition-colors">{loc.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
