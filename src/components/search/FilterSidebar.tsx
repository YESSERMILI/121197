
"use client";

import { Slider } from '@/components/ui/slider';
import { useState, useEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';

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

  return (
    <div className="flex flex-col h-full space-y-7 pr-2 overflow-visible">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-headline font-bold text-primary">Filters</h2>
        <button 
          onClick={resetFilters}
          className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-secondary flex items-center gap-1.5"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      <div className="space-y-2.5">
        <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Property Type</label>
        <div className="flex p-1 bg-slate-100 rounded-xl h-12">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`flex-1 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                activeType === t 
                  ? 'bg-white text-primary shadow-sm' 
                  : 'text-muted-foreground hover:text-primary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Max Budget</label>
          <span className="text-sm font-bold text-primary">${priceMax.toLocaleString()}</span>
        </div>
        <div className="px-1">
          <Slider 
            value={[priceMax]} 
            max={10000000} 
            step={100000}
            onValueChange={(vals) => setPriceMax(vals[0])}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2.5">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Bedrooms</label>
          <div className="grid grid-cols-2 gap-1.5">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBedrooms(num)}
                className={`rounded-lg h-9 text-[10px] font-bold uppercase border transition-all ${
                  bedrooms === num 
                    ? 'bg-primary text-white border-primary shadow-sm' 
                    : 'bg-white text-muted-foreground border-slate-100 hover:border-slate-200'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-2.5">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Bathrooms</label>
          <div className="grid grid-cols-2 gap-1.5">
            {['Any', '1', '2', '3+'].map((num) => (
              <button 
                key={num} 
                onClick={() => setBathrooms(num)}
                className={`rounded-lg h-9 text-[10px] font-bold uppercase border transition-all ${
                  bathrooms === num 
                    ? 'bg-primary text-white border-primary shadow-sm' 
                    : 'bg-white text-muted-foreground border-slate-100 hover:border-slate-200'
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between">
          <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">Max Area</label>
          <span className="text-sm font-bold text-primary">{surfaceMax} m²</span>
        </div>
        <div className="px-1">
          <Slider 
            value={[surfaceMax]} 
            max={500} 
            step={10}
            onValueChange={(vals) => setSurfaceMax(vals[0])}
          />
        </div>
      </div>
    </div>
  );
}
