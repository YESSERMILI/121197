"use client";

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { useState, useEffect, useRef } from 'react';
import { Filter, RotateCcw, Building2, MapPin, Sparkles } from 'lucide-react';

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
    <div className="space-y-10 pb-12 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-headline font-black text-primary tracking-tighter">Filters</h2>
        <Button 
          variant="ghost" 
          onClick={resetFilters}
          className="h-8 px-3 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-secondary rounded-lg transition-all"
        >
          <RotateCcw className="w-3 h-3 mr-1.5" />
          Reset
        </Button>
      </div>

      {/* Transaction Type */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 ml-0.5">TRANSACTION</h3>
        <div className="flex p-1.5 bg-accent/30 rounded-[1.5rem] border border-accent/20 relative">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`flex-1 py-3 px-4 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 relative z-10 ${
                activeType === t 
                  ? 'bg-white text-primary shadow-xl shadow-black/5' 
                  : 'text-muted-foreground/50 hover:text-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-accent/40" />

      {/* Price Slider */}
      <div className="space-y-6">
        <div className="flex justify-between items-end px-0.5">
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">BUDGET MAX</h3>
          <span className="text-2xl font-black text-secondary tracking-tighter">${priceMax.toLocaleString()}</span>
        </div>
        <div className="px-1.5 py-2">
          <Slider 
            value={[priceMax]} 
            max={10000000} 
            step={50000}
            onValueChange={(vals) => setPriceMax(vals[0])}
            className="cursor-pointer"
          />
        </div>
        <div className="flex justify-between px-0.5 text-[8px] font-bold text-muted-foreground/40 uppercase tracking-widest">
          <span>Min $0</span>
          <span>Max $10M+</span>
        </div>
      </div>

      <Separator className="bg-accent/40" />

      {/* Bedrooms */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 ml-0.5">BEDROOMS</h3>
        <div className="grid grid-cols-4 gap-2.5 px-0.5">
          {['Any', '1', '2', '3+'].map((num) => (
            <button 
              key={num} 
              onClick={() => setBedrooms(num)}
              className={`rounded-2xl h-16 text-xs font-black transition-all duration-500 border ${
                bedrooms === num 
                  ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-2xl shadow-[#0F172A]/20 scale-105' 
                  : 'bg-white text-muted-foreground/40 border-accent hover:border-secondary/30 hover:text-secondary'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-accent/40" />

      {/* Building Hubs */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 ml-0.5">BUILDING HUBS</h3>
        <div className="space-y-2.5">
          {HUBS.map((loc) => (
            <button 
              key={loc.id} 
              onClick={() => setSelectedBuildingId(selectedBuildingId === loc.id ? 'all' : loc.id)}
              className={`w-full flex items-center justify-between p-3.5 rounded-[1.25rem] border transition-all duration-300 group ${
                selectedBuildingId === loc.id 
                  ? 'bg-white border-secondary shadow-lg shadow-secondary/5' 
                  : 'bg-white border-accent hover:border-secondary/20 text-primary'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                  selectedBuildingId === loc.id ? 'bg-secondary/5 text-secondary' : 'bg-accent/40 text-primary/40 group-hover:bg-secondary/5 group-hover:text-secondary'
                }`}>
                  <loc.icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-black tracking-tight">{loc.name}</p>
              </div>
              <span className={`text-[9px] font-bold px-2 ${
                selectedBuildingId === loc.id ? 'text-secondary' : 'text-muted-foreground/30'
              }`}>{loc.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
