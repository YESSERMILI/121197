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
    <div className="flex flex-col h-full space-y-8 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-3xl font-headline font-black text-[#0F172A] tracking-tighter">Filters</h2>
        <Button 
          variant="ghost" 
          onClick={resetFilters}
          className="h-7 px-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-secondary rounded-lg transition-all"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          RESET
        </Button>
      </div>

      {/* Transaction Type */}
      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 ml-0.5">TRANSACTION</h3>
        <div className="flex p-1.5 bg-[#F1F5F9] rounded-2xl border border-transparent">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                activeType === t 
                  ? 'bg-white text-[#0F172A] shadow-xl shadow-black/5' 
                  : 'text-muted-foreground/40 hover:text-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-4">
        <div className="flex justify-between items-end px-0.5">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">BUDGET MAX</h3>
          <span className="text-2xl font-black text-[#2563EB] tracking-tighter">${priceMax.toLocaleString()}</span>
        </div>
        <div className="px-1 py-2">
          <Slider 
            value={[priceMax]} 
            max={10000000} 
            step={50000}
            onValueChange={(vals) => setPriceMax(vals[0])}
            className="cursor-pointer"
          />
        </div>
      </div>

      {/* Bedrooms */}
      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 ml-0.5">BEDROOMS</h3>
        <div className="grid grid-cols-4 gap-3 px-0.5">
          {['Any', '1', '2', '3+'].map((num) => (
            <button 
              key={num} 
              onClick={() => setBedrooms(num)}
              className={`rounded-2xl h-14 text-[11px] font-black transition-all duration-300 border ${
                bedrooms === num 
                  ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-2xl shadow-[#0F172A]/40' 
                  : 'bg-white text-muted-foreground/40 border-accent hover:border-secondary/30 hover:text-secondary'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      {/* Building Hubs */}
      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 ml-0.5">BUILDING HUBS</h3>
        <div className="space-y-3">
          {HUBS.map((loc) => (
            <button 
              key={loc.id} 
              onClick={() => setSelectedBuildingId(selectedBuildingId === loc.id ? 'all' : loc.id)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 group ${
                selectedBuildingId === loc.id 
                  ? 'bg-white border-[#2563EB] shadow-md ring-1 ring-[#2563EB]' 
                  : 'bg-white border-accent hover:border-secondary/20 text-primary'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  selectedBuildingId === loc.id ? 'bg-[#2563EB]/5 text-[#2563EB]' : 'bg-[#F1F5F9] text-muted-foreground/30'
                }`}>
                  <loc.icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-black text-[#0F172A] tracking-tight">{loc.name}</p>
              </div>
              <span className={`text-[10px] font-bold px-1 ${
                selectedBuildingId === loc.id ? 'text-[#2563EB]' : 'text-muted-foreground/20'
              }`}>{loc.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
