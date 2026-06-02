
"use client";

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { useState, useEffect, useRef } from 'react';
import { Filter, RotateCcw, Home, Building2, MapPin, Sparkles } from 'lucide-react';

interface FilterSidebarProps {
  onFilterChange: (filters: { type: string; priceMax: number; bedrooms: string; buildingId: string }) => void;
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [priceMax, setPriceMax] = useState(10000000);
  const [activeType, setActiveType] = useState('all');
  const [bedrooms, setBedrooms] = useState('Any');
  const [selectedBuildingId, setSelectedBuildingId] = useState('all');

  const onFilterChangeRef = useRef(onFilterChange);
  useEffect(() => {
    onFilterChangeRef.current = onFilterChange;
  }, [onFilterChange]);

  useEffect(() => {
    onFilterChangeRef.current({ 
      type: activeType, 
      priceMax, 
      bedrooms, 
      buildingId: selectedBuildingId 
    });
  }, [activeType, priceMax, bedrooms, selectedBuildingId]);

  const resetFilters = () => {
    setActiveType('all');
    setPriceMax(10000000);
    setBedrooms('Any');
    setSelectedBuildingId('all');
  };

  const HUBS = [
    { id: 'b1', name: 'Azure Heights', count: 14, icon: Building2 },
    { id: 'b2', name: 'Palm Residence', count: 8, icon: MapPin },
    { id: 'b3', name: 'Skyline Plaza', count: 12, icon: Sparkles },
  ];

  return (
    <div className="space-y-12 pb-20 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-headline font-black text-primary flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-md">
            <Filter className="w-4 h-4" />
          </div>
          Refine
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
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60">Transaction</h3>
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
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60">Budget Max</h3>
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
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60">Bedrooms</h3>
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
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-primary/60">Building Hubs</h3>
        <div className="space-y-3">
          {HUBS.map((loc) => (
            <button 
              key={loc.id} 
              onClick={() => setSelectedBuildingId(selectedBuildingId === loc.id ? 'all' : loc.id)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 group ${
                selectedBuildingId === loc.id 
                  ? 'bg-secondary/5 border-secondary text-secondary shadow-md' 
                  : 'bg-white border-border/50 hover:border-secondary/20 hover:bg-secondary/[0.02] text-primary/80'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-sm ${
                  selectedBuildingId === loc.id ? 'bg-secondary text-white' : 'bg-accent/50 group-hover:bg-secondary group-hover:text-white'
                }`}>
                  <loc.icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-black transition-colors">{loc.name}</p>
              </div>
              <span className={`text-[10px] font-black transition-colors ${
                selectedBuildingId === loc.id ? 'text-secondary' : 'text-primary/20 group-hover:text-secondary'
              }`}>{loc.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
