"use client";

import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { useState } from 'react';

export function FilterSidebar() {
  const [priceRange, setPriceRange] = useState([0, 5000000]);

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Type</h3>
        <RadioGroup defaultValue="all" className="space-y-3">
          <div className="flex items-center space-x-2 cursor-pointer group">
            <RadioGroupItem value="all" id="all" />
            <Label htmlFor="all" className="font-medium group-hover:text-primary transition-colors cursor-pointer">All Properties</Label>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer group">
            <RadioGroupItem value="rent" id="rent" />
            <Label htmlFor="rent" className="font-medium group-hover:text-primary transition-colors cursor-pointer">For Rent</Label>
          </div>
          <div className="flex items-center space-x-2 cursor-pointer group">
            <RadioGroupItem value="sale" id="sale" />
            <Label htmlFor="sale" className="font-medium group-hover:text-primary transition-colors cursor-pointer">For Sale</Label>
          </div>
        </RadioGroup>
      </div>

      <Separator />

      <div>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Price Range</h3>
          <span className="text-xs font-bold text-secondary">${priceRange[1].toLocaleString()}</span>
        </div>
        <Slider 
          defaultValue={[5000000]} 
          max={10000000} 
          step={50000}
          onValueChange={(vals) => setPriceRange([0, vals[0]])}
          className="mb-4"
        />
        <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
          <span>Min $0</span>
          <span>Max $10M+</span>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Bedrooms</h3>
        <div className="grid grid-cols-4 gap-2">
          {['Any', '1', '2', '3+'].map((num) => (
            <Button 
              key={num} 
              variant={num === 'Any' ? 'default' : 'outline'} 
              size="sm"
              className="rounded-lg h-10 font-bold"
            >
              {num}
            </Button>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Amenities</h3>
        <div className="space-y-3">
          {[
            { id: 'parking', label: 'Parking' },
            { id: 'pool', label: 'Swimming Pool' },
            { id: 'gym', label: 'Gym / Fitness' },
            { id: 'security', label: '24/7 Security' },
            { id: 'balcony', label: 'Balcony' },
          ].map((item) => (
            <div key={item.id} className="flex items-center space-x-2">
              <Checkbox id={item.id} className="rounded" />
              <Label htmlFor={item.id} className="text-sm font-medium cursor-pointer">{item.label}</Label>
            </div>
          ))}
        </div>
      </div>

      <Button className="w-full h-12 rounded-xl bg-primary text-white font-bold text-sm shadow-sm hover:opacity-90 transition-opacity">
        Apply Filters
      </Button>
      <Button variant="ghost" className="w-full text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary">
        Reset All
      </Button>
    </div>
  );
}