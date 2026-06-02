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

  // Use a ref to store the latest onFilterChange to avoid loop issues if the prop changes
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
          <div className="w-10 h-10 rounded-[1.25rem] bg-secondary/10 flex items-center justify-center shadow-sm">
            <Filter className="w-4 h-4 text-secondary" />
          </div>
          Refine Search
        </h2>
        <Button 
          variant="ghost" 
          onClick={resetFilters}
          className="h-10 px-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-secondary rounded-xl hover:bg-secondary/5"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-2" />
          Reset
        </Button>
      </div>

      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground flex items-center gap-2">
          Transaction Type
          <Sparkles className="w-2.5 h-2.5 text-secondary/30" />
        </h3>
        <div className="grid grid-cols-3 gap-2 p-1.5 bg-accent/30 rounded-2xl border border-accent/20">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                activeType === t 
                  ? 'bg-white text-primary shadow-xl shadow-primary/5 border border-accent/40' 
                  : 'text-muted-foreground/50 hover:text-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-accent/50" />

      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Price Ceiling</h3>
          <span className="text-xl font-black text-secondary tracking-tighter">${priceMax.toLocaleString()}</span>
        </div>
        <Slider 
          value={[priceMax]} 
          max={10000000} 
          step={10000}
          onValueChange={(vals) => setPriceMax(vals[0])}
          className="py-4"
        />
        <div className="flex justify-between text-[9px] font-black text-muted-foreground uppercase tracking-widest opacity-40">
          <span>Min $0</span>
          <span>Max $10M+</span>
        </div>
      </div>

      <Separator className="bg-accent/50" />

      <div className="space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Bedrooms</h3>
        <div className="grid grid-cols-4 gap-3">
          {['Any', '1', '2', '3+'].map((num) => (
            <button 
              key={num} 
              onClick={() => setBedrooms(num)}
              className={`rounded-[1.25rem] h-14 text-xs font-black transition-all duration-500 border ${
                bedrooms === num 
                  ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/10' 
                  : 'bg-white text-muted-foreground border-accent hover:border-secondary/40'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-accent/50" />

      <div className="space-y-8">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">District Focus</h3>
        <div className="space-y-4">
          {[
            { name: 'Downtown Core', count: 14, icon: Building2 },
            { name: 'Beachside Front', count: 8, icon: MapPin },
            { name: 'Financial District', count: 12, icon: Sparkles },
            { name: 'Suburban Heights', count: 6, icon: Home }
          ].map((loc) => (
            <button key={loc.name} className="w-full flex items-center justify-between p-5 rounded-[1.5rem] bg-white border border-accent hover:border-secondary/20 hover:bg-secondary/[0.02] group transition-all duration-500 text-left">
              <div className="flex items-center gap-5">
                <div className="w-11 h-11 rounded-[1.25rem] bg-accent/40 flex items-center justify-center group-hover:bg-secondary/10 transition-colors shadow-sm">
                  <loc.icon className="w-5 h-5 text-muted-foreground group-hover:text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-black text-primary group-hover:text-secondary transition-colors">{loc.name}</p>
                  <p className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-widest mt-1">Verified Hub</p>
                </div>
              </div>
              <span className="text-[10px] font-black text-muted-foreground/30 group-hover:text-secondary transition-colors">{loc.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}