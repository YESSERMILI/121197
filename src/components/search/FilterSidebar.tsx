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
    <div className="flex flex-col h-full space-y-10 pr-4 animate-in fade-in slide-in-from-left-4 duration-700">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-4xl font-headline font-black text-primary tracking-tighter">Filters</h2>
        <button 
          onClick={resetFilters}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-secondary transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          RESET
        </button>
      </div>

      {/* Transaction Type */}
      <div className="space-y-4">
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Transaction</h3>
        <div className="flex p-2 bg-slate-50/80 rounded-[1.75rem] h-20 shadow-inner">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`flex-1 rounded-[1.25rem] text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 ${
                activeType === t 
                  ? 'bg-white text-primary shadow-xl scale-[1.05] z-10' 
                  : 'text-muted-foreground/30 hover:text-muted-foreground'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Max Budget</h3>
          <span className="text-2xl font-black text-secondary tracking-tighter">${priceMax.toLocaleString()}</span>
        </div>
        <Slider 
          value={[priceMax]} 
          max={10000000} 
          step={100000}
          onValueChange={(vals) => setPriceMax(vals[0])}
          className="cursor-pointer py-4"
        />
      </div>

      {/* Room Selection Grid */}
      <div className="grid grid-cols-2 gap-8">
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 flex items-center gap-2">
            <Bed className="w-4 h-4" /> Beds
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBedrooms(num)}
                className={`rounded-[1.25rem] h-14 text-[10px] font-black uppercase tracking-[0.2em] transition-all border ${
                  bedrooms === num 
                    ? 'bg-primary text-white border-primary shadow-xl' 
                    : 'bg-white text-muted-foreground/40 border-slate-100 hover:border-secondary/20'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 flex items-center gap-2">
            <Bath className="w-4 h-4" /> Baths
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBathrooms(num)}
                className={`rounded-[1.25rem] h-14 text-[10px] font-black uppercase tracking-[0.2em] transition-all border ${
                  bathrooms === num 
                    ? 'bg-primary text-white border-primary shadow-xl' 
                    : 'bg-white text-muted-foreground/40 border-slate-100 hover:border-secondary/20'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Surface Slider */}
      <div className="space-y-6">
        <div className="flex justify-between items-end">
          <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Max Area</h3>
          <span className="text-2xl font-black text-secondary tracking-tighter">{surfaceMax} m²</span>
        </div>
        <Slider 
          value={[surfaceMax]} 
          max={500} 
          step={10}
          onValueChange={(vals) => setSurfaceMax(vals[0])}
          className="cursor-pointer py-4"
        />
      </div>

      {/* Building Hubs */}
      <div className="space-y-4 pb-12">
        <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Building Hubs</h3>
        <div className="space-y-3">
          {HUBS.map((loc) => (
            <button 
              key={loc.id} 
              onClick={() => setSelectedBuildingId(selectedBuildingId === loc.id ? 'all' : loc.id)}
              className={`w-full flex items-center p-4 rounded-[1.5rem] border transition-all text-left ${
                selectedBuildingId === loc.id 
                  ? 'bg-white border-secondary shadow-xl scale-[1.02] z-10' 
                  : 'bg-white border-slate-100 hover:border-secondary/20 shadow-sm'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-5 transition-colors ${
                selectedBuildingId === loc.id ? 'bg-secondary text-white' : 'bg-slate-50 text-slate-300'
              }`}>
                <loc.icon className="w-6 h-6" />
              </div>
              <div>
                <p className={`text-[11px] font-black uppercase tracking-[0.2em] ${
                  selectedBuildingId === loc.id ? 'text-primary' : 'text-primary/40'
                }`}>{loc.name}</p>
                <p className="text-[9px] font-black text-muted-foreground/30 uppercase tracking-[0.1em] mt-1">Verified Hub</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}