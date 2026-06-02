"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, PlusCircle, LogOut, Menu, MapPin, Command, ChevronRight } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';

interface NavbarProps {
  onSearch?: (query: string) => void;
}

export function Navbar({ onSearch }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/') return null;

  const handleLogout = () => router.push('/');
  const isOwner = pathname.startsWith('/dashboard');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[80px] flex items-center bg-black/40 backdrop-blur-2xl border-b border-white/10">
      <div className="max-w-[1440px] w-full mx-auto px-4 md:px-8 flex items-center justify-between gap-10">
        {/* Logo */}
        <Link href={isOwner ? "/dashboard" : "/listings"} className="flex items-center gap-3 shrink-0 group">
          <div className="w-12 h-12 glass-panel rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-primary/20">
            <Command className="w-6 h-6 text-primary" />
          </div>
          <div className="hidden sm:block">
            <span className="text-2xl font-headline font-black text-white tracking-tighter leading-none block">NexKey</span>
            <span className="text-[8px] font-black uppercase tracking-[0.5em] text-muted-foreground/60 block mt-1">REAL ESTATE OS</span>
          </div>
        </Link>

        {/* Dynamic Search */}
        <div className="hidden lg:flex flex-1 max-w-2xl relative group">
          <div className="relative w-full h-14 flex items-center bg-white/5 border border-white/5 group-focus-within:bg-white/10 group-focus-within:border-white/20 group-focus-within:shadow-2xl group-focus-within:shadow-primary/5 rounded-[1.25rem] px-6 gap-4 transition-all duration-500">
            <Search className="w-5 h-5 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Query by building, area, or asset type..." 
              className="flex-1 bg-transparent border-none focus-visible:ring-0 text-sm font-black h-full p-0 shadow-none placeholder:text-muted-foreground/30 text-white"
              onChange={(e) => onSearch?.(e.target.value)}
            />
            <div className="h-6 w-[1px] bg-white/10" />
            <button className="flex items-center gap-3 text-[10px] font-black text-muted-foreground/60 hover:text-white transition-all uppercase tracking-[0.2em]">
              <MapPin className="w-4 h-4" />
              Areas
              <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          {isOwner && (
            <Link href="/dashboard/create" className="hidden xl:block">
              <Button variant="ghost" className="rounded-2xl gap-3 text-[10px] font-black uppercase tracking-widest h-14 px-8 border border-white/5 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all">
                <PlusCircle className="w-5 h-5 text-secondary" />
                List Asset
              </Button>
            </Link>
          )}
          
          <div className="h-8 w-[1px] bg-white/10 hidden lg:block" />
          
          <Button 
            onClick={handleLogout}
            variant="ghost"
            className="rounded-2xl h-14 px-6 text-destructive hover:text-white font-black text-[10px] uppercase tracking-widest hover:bg-destructive transition-all gap-3"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden sm:inline">Terminate Session</span>
          </Button>

          <div className="w-12 h-12 rounded-2xl glass-panel flex items-center justify-center lg:hidden">
            <Menu className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </nav>
  );
}