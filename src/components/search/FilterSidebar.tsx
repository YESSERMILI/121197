"use client";

import { Slider } from '@/components/ui/slider';
import { useState, useEffect, useRef } from 'react';
import { RotateCcw, Building2, MapPin, Sparkles, Bed, Bath } from 'lucide-react';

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
    <div className="flex flex-col h-full space-y-6 pr-2">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-headline font-black text-primary tracking-tight">Filters</h2>
        <button 
          onClick={resetFilters}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-secondary transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          RESET
        </button>
      </div>

      {/* Transaction Type */}
      <div className="space-y-3">
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Transaction</h3>
        <div className="flex p-1 bg-accent/40 rounded-xl h-14">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`flex-1 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all duration-300 ${
                activeType === t 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-muted-foreground/40 hover:text-muted-foreground'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Max Budget</h3>
          <span className="text-lg font-black text-secondary tracking-tight">${priceMax.toLocaleString()}</span>
        </div>
        <Slider 
          value={[priceMax]} 
          max={10000000} 
          step={100000}
          onValueChange={(vals) => setPriceMax(vals[0])}
          className="cursor-pointer"
        />
      </div>

      {/* Surface Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Max Surface</h3>
          <span className="text-lg font-black text-secondary tracking-tight">{surfaceMax} m²</span>
        </div>
        <Slider 
          value={[surfaceMax]} 
          max={500} 
          step={10}
          onValueChange={(vals) => setSurfaceMax(vals[0])}
          className="cursor-pointer"
        />
      </div>

      {/* Room Selection Grid - 2 Columns to save space */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-2">
            <Bed className="w-3.5 h-3.5" /> Beds
          </h3>
          <div className="grid grid-cols-2 gap-1.5">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBedrooms(num)}
                className={`rounded-lg h-10 text-[10px] font-black transition-all border ${
                  bedrooms === num 
                    ? 'bg-primary text-white border-primary shadow-sm' 
                    : 'bg-white text-muted-foreground border-accent hover:border-secondary/30'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-2">
            <Bath className="w-3.5 h-3.5" /> Baths
          </h3>
          <div className="grid grid-cols-2 gap-1.5">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBathrooms(num)}
                className={`rounded-lg h-10 text-[10px] font-black transition-all border ${
                  bathrooms === num 
                    ? 'bg-primary text-white border-primary shadow-sm' 
                    : 'bg-white text-muted-foreground border-accent hover:border-secondary/30'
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
        <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Building Hubs</h3>
        <div className="space-y-2">
          {HUBS.map((loc) => (
            <button 
              key={loc.id} 
              onClick={() => setSelectedBuildingId(selectedBuildingId === loc.id ? 'all' : loc.id)}
              className={`w-full flex items-center p-3.5 rounded-xl border transition-all text-left ${
                selectedBuildingId === loc.id 
                  ? 'bg-white border-secondary shadow-sm' 
                  : 'bg-white border-accent hover:border-secondary/20 hover:shadow-xs'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3.5 ${
                selectedBuildingId === loc.id ? 'bg-secondary/10 text-secondary' : 'bg-accent/40 text-muted-foreground/30'
              }`}>
                <loc.icon className="w-4 h-4" />
              </div>
              <p className={`text-xs font-black tracking-tight ${
                selectedBuildingId === loc.id ? 'text-primary' : 'text-primary/70'
              }`}>{loc.name}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
