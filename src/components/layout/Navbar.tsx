"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, LogOut, Menu, Command, UserCircle } from 'lucide-react';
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
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl h-[88px] flex items-center bg-white/70 backdrop-blur-3xl border border-white/20 shadow-[0_40px_80px_rgba(0,0,0,0.06)] rounded-[2.5rem] px-10 transition-all duration-500">
      <div className="w-full flex items-center justify-between gap-12">
        <Link href={isOwner ? "/dashboard" : "/listings"} className="flex items-center gap-4 shrink-0 group">
          <div className="w-14 h-14 bg-primary text-white rounded-[1.25rem] flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700 shadow-xl shadow-primary/20">
            <Command className="w-7 h-7" />
          </div>
          <div className="hidden lg:block">
            <span className="text-2xl font-headline font-black text-primary tracking-tighter block leading-none">NexKey</span>
            <span className="text-[9px] font-black uppercase tracking-[0.5em] text-muted-foreground mt-1.5 block opacity-50">Global OS</span>
          </div>
        </Link>

        {!isOwner && (
          <div className="hidden md:flex flex-1 max-w-2xl relative group">
            <div className="absolute inset-0 bg-primary/5 blur-2xl rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <div className="relative w-full h-16 flex items-center bg-slate-100/50 hover:bg-slate-100 transition-colors rounded-[1.5rem] px-8 gap-5 border border-transparent focus-within:border-primary/10">
              <Search className="w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Search location, building, or transaction type..." 
                className="flex-1 bg-transparent border-none focus-visible:ring-0 text-base font-bold shadow-none p-0 h-full placeholder:text-muted-foreground/50"
                onChange={(e) => onSearch?.(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Verified Account</span>
            <span className="text-sm font-black text-primary">Palm Group Realty</span>
          </div>
          
          <div className="h-10 w-[1px] bg-slate-200 mx-2 hidden sm:block" />

          <Button 
            onClick={handleLogout}
            variant="ghost"
            className="rounded-2xl h-14 px-8 text-primary hover:text-destructive font-black text-[11px] uppercase tracking-widest gap-3 transition-all bg-slate-100/50 hover:bg-destructive/5"
          >
            <LogOut className="w-5 h-5" />
            <span className="hidden xl:inline">Secure Logout</span>
          </Button>
          
          <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center lg:hidden shadow-xl shadow-primary/10">
            <Menu className="w-7 h-7" />
          </div>
        </div>
      </div>
    </nav>
  );
}