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
    <div className="space-y-12 pb-24 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-headline font-black text-primary flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/10">
            <Filter className="w-5 h-5" />
          </div>
          Refine
        </h2>
        <Button 
          variant="ghost" 
          onClick={resetFilters}
          className="h-10 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-secondary rounded-xl hover:bg-secondary/5 transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-2" />
          Reset
        </Button>
      </div>

      <div className="space-y-6">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary/40 ml-1">TRANSACTION</h3>
        <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-accent/40 rounded-[1.25rem] border border-accent/30">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`py-3.5 px-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                activeType === t 
                  ? 'bg-white text-primary shadow-xl shadow-black/5 border border-white scale-[1.02]' 
                  : 'text-primary/40 hover:text-primary hover:bg-white/40'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-accent/60" />

      <div className="space-y-8">
        <div className="flex justify-between items-end px-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary/40">BUDGET MAX</h3>
          <span className="text-2xl font-black text-secondary tracking-tighter">${priceMax.toLocaleString()}</span>
        </div>
        <div className="px-2">
          <Slider 
            value={[priceMax]} 
            max={10000000} 
            step={50000}
            onValueChange={(vals) => setPriceMax(vals[0])}
            className="py-4"
          />
        </div>
        <div className="flex justify-between px-1 text-[9px] font-black text-primary/20 uppercase tracking-widest">
          <span>Min $0</span>
          <span>Max $10M+</span>
        </div>
      </div>

      <Separator className="bg-accent/60" />

      <div className="space-y-6">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary/40 ml-1">BEDROOMS</h3>
        <div className="grid grid-cols-4 gap-3 px-1">
          {['Any', '1', '2', '3+'].map((num) => (
            <button 
              key={num} 
              onClick={() => setBedrooms(num)}
              className={`rounded-xl h-16 text-xs font-black transition-all duration-300 border ${
                bedrooms === num 
                  ? 'bg-primary text-white border-primary shadow-2xl shadow-primary/20 scale-110 z-10' 
                  : 'bg-white text-primary/40 border-accent hover:border-secondary/40 hover:text-secondary hover:bg-secondary/5'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <Separator className="bg-accent/60" />

      <div className="space-y-8">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-primary/40 ml-1">BUILDING HUBS</h3>
        <div className="space-y-3.5">
          {HUBS.map((loc) => (
            <button 
              key={loc.id} 
              onClick={() => setSelectedBuildingId(selectedBuildingId === loc.id ? 'all' : loc.id)}
              className={`w-full flex items-center justify-between p-4.5 rounded-[1.5rem] border transition-all duration-500 group ${
                selectedBuildingId === loc.id 
                  ? 'bg-secondary/5 border-secondary text-secondary shadow-xl shadow-secondary/5 scale-[1.02]' 
                  : 'bg-white border-accent hover:border-secondary/30 hover:bg-secondary/[0.02] text-primary/80'
              }`}
            >
              <div className="flex items-center gap-5">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 shadow-sm ${
                  selectedBuildingId === loc.id ? 'bg-secondary text-white' : 'bg-accent/50 group-hover:bg-secondary group-hover:text-white'
                }`}>
                  <loc.icon className="w-5.5 h-5.5" />
                </div>
                <p className="text-base font-black transition-colors">{loc.name}</p>
              </div>
              <span className={`text-[10px] font-black transition-colors px-3 ${
                selectedBuildingId === loc.id ? 'text-secondary' : 'text-primary/20 group-hover:text-secondary'
              }`}>{loc.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
