"use client";

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useState, useEffect, useRef } from 'react';
import { Filter, RotateCcw, Building2, MapPin, Sparkles, Bed, Bath, Maximize } from 'lucide-react';

interface FilterSidebarProps {
  onFilterChange: (filters: { 
    type: string; 
    priceMax: number; 
    bedrooms: string; 
    bathrooms: string;
    surfaceMax: number;
    buildingId: string 
  }) => void;
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [priceMax, setPriceMax] = useState(10000000);
  const [activeType, setActiveType] = useState('all');
  const [bedrooms, setBedrooms] = useState('Any');
  const [bathrooms, setBathrooms] = useState('Any');
  const [surfaceMax, setSurfaceMax] = useState(500);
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
      bathrooms,
      surfaceMax,
      buildingId: selectedBuildingId 
    });
  }, [activeType, priceMax, bedrooms, bathrooms, surfaceMax, selectedBuildingId]);

  const resetFilters = () => {
    setActiveType('all');
    setPriceMax(10000000);
    setBedrooms('Any');
    setBathrooms('Any');
    setSurfaceMax(500);
    setSelectedBuildingId('all');
  };

  const HUBS = [
    { id: 'b1', name: 'Azure Heights', icon: Building2 },
    { id: 'b2', name: 'Palm Residence', icon: MapPin },
    { id: 'b3', name: 'Skyline Plaza', icon: Sparkles },
  ];

  return (
    <div className="flex flex-col h-full space-y-6 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-headline font-black text-primary tracking-tighter">Filters</h2>
        <Button 
          variant="ghost" 
          onClick={resetFilters}
          className="h-8 px-2 text-[9px] font-black uppercase tracking-widest text-muted-foreground hover:text-secondary"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
          Reset
        </Button>
      </div>

      {/* Transaction Type */}
      <div className="space-y-3">
        <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Transaction</h3>
        <div className="flex p-1 bg-accent/40 rounded-xl border border-transparent">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all duration-300 ${
                activeType === t 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-muted-foreground/40 hover:text-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-end">
          <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Max Budget</h3>
          <span className="text-sm font-black text-secondary tracking-tight">${priceMax.toLocaleString()}</span>
        </div>
        <Slider 
          value={[priceMax]} 
          max={10000000} 
          step={50000}
          onValueChange={(vals) => setPriceMax(vals[0])}
          className="cursor-pointer"
        />
      </div>

      {/* Surface Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-end">
          <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Max Surface</h3>
          <span className="text-sm font-black text-secondary tracking-tight">{surfaceMax} m²</span>
        </div>
        <Slider 
          value={[surfaceMax]} 
          max={500} 
          step={10}
          onValueChange={(vals) => setSurfaceMax(vals[0])}
          className="cursor-pointer"
        />
      </div>

      {/* Room Selection Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-1.5">
            <Bed className="w-3 h-3" /> Bedrooms
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBedrooms(num)}
                className={`rounded-xl h-10 text-[10px] font-black transition-all border ${
                  bedrooms === num 
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/10' 
                    : 'bg-white text-primary/40 border-accent hover:border-secondary/30'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-1.5">
            <Bath className="w-3 h-3" /> Bathrooms
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBathrooms(num)}
                className={`rounded-xl h-10 text-[10px] font-black transition-all border ${
                  bathrooms === num 
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/10' 
                    : 'bg-white text-primary/40 border-accent hover:border-secondary/30'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Building Hubs */}
      <div className="space-y-3">
        <h3 className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Building Hubs</h3>
        <div className="space-y-2">
          {HUBS.map((loc) => (
            <button 
              key={loc.id} 
              onClick={() => setSelectedBuildingId(selectedBuildingId === loc.id ? 'all' : loc.id)}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all group ${
                selectedBuildingId === loc.id 
                  ? 'bg-white border-secondary shadow-md ring-1 ring-secondary/10' 
                  : 'bg-white border-accent hover:border-secondary/20'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                  selectedBuildingId === loc.id ? 'bg-secondary/10 text-secondary' : 'bg-accent/50 text-muted-foreground/30'
                }`}>
                  <loc.icon className="w-4 h-4" />
                </div>
                <p className="text-[11px] font-black text-primary tracking-tight">{loc.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
