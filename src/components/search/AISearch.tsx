
"use client";

import { useState } from 'react';
import { Search, Sparkles, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { naturalLanguagePropertyScout } from '@/ai/flows/natural-language-property-scout';
import { toast } from '@/hooks/use-toast';

export function AISearch() {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const result = await naturalLanguagePropertyScout({ query });
      console.log('AI Search Parameters:', result);
      // In a real app, we would apply these filters to the listing grid
      toast({
        title: "AI Scout Analysis",
        description: `Looking for ${result.propertyType || 'properties'} with ${result.minBedrooms || 'any'} bedrooms in ${result.location || 'all areas'}.`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Search failed",
        description: "Something went wrong with the AI scout. Please try again.",
      });
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
        <div className="relative flex flex-col md:flex-row gap-4 p-3 glass-card rounded-[24px] shadow-2xl">
          <div className="flex-1 flex items-center px-4">
            <Sparkles className="w-5 h-5 text-accent mr-3 animate-pulse" />
            <Input
              type="text"
              placeholder="e.g. '3-bedroom apartment in Downtown under $1.5M with a pool'"
              className="bg-transparent border-none focus-visible:ring-0 text-white placeholder:text-muted-foreground text-lg"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <Button 
            type="submit" 
            disabled={isSearching}
            className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 h-14 font-semibold text-lg gap-2"
          >
            {isSearching ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Search className="w-5 h-5" />
            )}
            AI Scout
          </Button>
        </div>
      </form>
      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Try:</span>
        {["Luxury villa with garden", "Pet-friendly loft", "Rent under $5000", "Penthouse in Downtown"].map(suggestion => (
          <button
            key={suggestion}
            onClick={() => setQuery(suggestion)}
            className="text-xs bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white px-3 py-1 rounded-full transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
