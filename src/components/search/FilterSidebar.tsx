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
    <div className="flex flex-col h-full space-y-8 pr-2">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-4xl font-headline font-black text-primary tracking-tight">Filters</h2>
        <button 
          onClick={resetFilters}
          className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground hover:text-secondary transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          RESET
        </button>
      </div>

      {/* Transaction Type */}
      <div className="space-y-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Transaction</h3>
        <div className="flex p-1.5 bg-[#F8F9FB] rounded-2xl border border-transparent h-16">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`flex-1 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all duration-300 ${
                activeType === t 
                  ? 'bg-white text-primary shadow-[0_4px_12px_rgba(0,0,0,0.05)]' 
                  : 'text-muted-foreground/30 hover:text-muted-foreground'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Max Budget</h3>
          <span className="text-xl font-black text-secondary tracking-tight">${priceMax.toLocaleString()}</span>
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
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Max Surface</h3>
          <span className="text-xl font-black text-secondary tracking-tight">{surfaceMax} m²</span>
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
      <div className="grid grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-2">
            <Bed className="w-4 h-4" /> Bedrooms
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBedrooms(num)}
                className={`rounded-xl h-12 text-[11px] font-black transition-all border ${
                  bedrooms === num 
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/10' 
                    : 'bg-white text-muted-foreground border-[#F1F3F7] hover:border-secondary/30'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 flex items-center gap-2">
            <Bath className="w-4 h-4" /> Bathrooms
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBathrooms(num)}
                className={`rounded-xl h-12 text-[11px] font-black transition-all border ${
                  bathrooms === num 
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/10' 
                    : 'bg-white text-muted-foreground border-[#F1F3F7] hover:border-secondary/30'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Building Hubs */}
      <div className="space-y-4 pt-4">
        <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Building Hubs</h3>
        <div className="space-y-3">
          {HUBS.map((loc) => (
            <button 
              key={loc.id} 
              onClick={() => setSelectedBuildingId(selectedBuildingId === loc.id ? 'all' : loc.id)}
              className={`w-full flex items-center p-5 rounded-2xl border transition-all text-left ${
                selectedBuildingId === loc.id 
                  ? 'bg-white border-secondary shadow-[0_10px_30px_rgba(37,99,235,0.06)]' 
                  : 'bg-white border-[#F1F3F7] hover:border-secondary/20 hover:shadow-sm'
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mr-5 ${
                selectedBuildingId === loc.id ? 'bg-secondary/10 text-secondary' : 'bg-[#F8F9FB] text-muted-foreground/30'
              }`}>
                <loc.icon className="w-5 h-5" />
              </div>
              <p className={`text-sm font-black tracking-tight ${
                selectedBuildingId === loc.id ? 'text-primary' : 'text-primary/70'
              }`}>{loc.name}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
