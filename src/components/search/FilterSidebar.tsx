
"use client";

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useState } from 'react';
import { ChevronDown, Filter, RotateCcw } from 'lucide-react';

export function FilterSidebar() {
  const [priceRange, setPriceRange] = useState([0, 5000000]);
  const [activeType, setActiveType] = useState('all');

  return (
    <div className="space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-headline font-black text-primary flex items-center gap-2">
          <Filter className="w-5 h-5 text-secondary" />
          Filters
        </h2>
        <Button variant="ghost" size="sm" className="h-8 px-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary">
          <RotateCcw className="w-3 h-3 mr-1" />
          Reset
        </Button>
      </div>

      <div>
        <h3 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-4">Transaction</h3>
        <div className="grid grid-cols-3 gap-2 p-1 bg-accent rounded-xl">
          {['all', 'rent', 'sale'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`py-2 px-3 rounded-lg text-xs font-bold capitalize transition-all ${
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

      <Separator className="bg-accent" />

      <div>
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">Price Range</h3>
          <span className="text-xs font-black text-secondary">${priceRange[1].toLocaleString()}</span>
        </div>
        <Slider 
          defaultValue={[5000000]} 
          max={10000000} 
          step={50000}
          onValueChange={(vals) => setPriceRange([0, vals[0]])}
          className="mb-4"
        />
        <div className="flex justify-between text-[9px] font-black text-muted-foreground uppercase tracking-widest">
          <span>Min $0</span>
          <span>Max $10M+</span>
        </div>
      </div>

      <Separator className="bg-accent" />

      <div>
        <h3 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-4">Bedrooms</h3>
        <div className="grid grid-cols-4 gap-2">
          {['Any', '1', '2', '3+'].map((num) => (
            <Button 
              key={num} 
              variant={num === 'Any' ? 'default' : 'outline'} 
              size="sm"
              className={`rounded-xl h-10 font-bold ${num === 'Any' ? 'bg-primary' : 'border-accent bg-transparent hover:bg-accent text-primary'}`}
            >
              {num}
            </Button>
          ))}
        </div>
      </div>

      <Separator className="bg-accent" />

      <div>
        <h3 className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-4">Property Amenities</h3>
        <div className="space-y-3">
          {[
            { id: 'parking', label: 'Dedicated Parking' },
            { id: 'pool', label: 'Infinity Pool' },
            { id: 'gym', label: 'Fitness Center' },
            { id: 'security', label: '24/7 Concierge' },
            { id: 'balcony', label: 'Private Balcony' },
          ].map((item) => (
            <div key={item.id} className="flex items-center space-x-3 group">
              <Checkbox id={item.id} className="rounded-md border-accent h-5 w-5 data-[state=checked]:bg-secondary data-[state=checked]:border-secondary" />
              <Label htmlFor={item.id} className="text-sm font-semibold text-primary/80 group-hover:text-primary cursor-pointer transition-colors leading-none">{item.label}</Label>
            </div>
          ))}
        </div>
      </div>

      <Button className="w-full h-14 rounded-2xl bg-primary text-white font-black text-sm shadow-xl shadow-primary/10 hover:opacity-95 transition-all mt-4">
        Apply Results
      </Button>
    </div>
  );
}
