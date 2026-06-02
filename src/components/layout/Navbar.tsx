"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, LogOut, Menu, Command } from 'lucide-react';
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
  const isAdmin = pathname.startsWith('/admin');

  // Determine sub-label based on route
  const getSubLabel = () => {
    if (isAdmin) return "Platform Governance";
    if (isOwner) return "System Custodian";
    return "Marketplace Discovery";
  };

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl flex flex-col items-center gap-4">
      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary animate-in fade-in slide-in-from-top-4 duration-700">
        {getSubLabel()}
      </span>
      
      <nav className="w-full h-[96px] flex items-center bg-white/80 backdrop-blur-3xl border border-white/40 shadow-[0_50px_100px_rgba(0,0,0,0.06)] rounded-[3rem] px-8 transition-all duration-500">
        <div className="w-full flex items-center justify-between gap-8">
          {/* Logo Section */}
          <Link href={isOwner ? "/dashboard" : (isAdmin ? "/admin" : "/listings")} className="flex items-center gap-5 shrink-0 group">
            <div className="w-16 h-16 bg-primary text-white rounded-[1.5rem] flex items-center justify-center group-hover:rotate-[360deg] transition-transform duration-700 shadow-2xl shadow-primary/20">
              <Command className="w-8 h-8" />
            </div>
            <div className="hidden lg:block">
              <span className="text-3xl font-headline font-black text-primary tracking-tighter block leading-none">NexKey</span>
              <span className="text-[9px] font-black uppercase tracking-[0.5em] text-muted-foreground mt-2 block opacity-40">Global OS</span>
            </div>
          </Link>

          {/* Search Section - Hidden on Admin/Dashboard to match design */}
          {!isOwner && !isAdmin && (
            <div className="hidden md:flex flex-1 max-w-xl relative group">
              <div className="relative w-full h-16 flex items-center bg-slate-50/80 hover:bg-slate-100 transition-colors rounded-[2rem] px-8 gap-5 border border-slate-100/50 focus-within:border-primary/10 shadow-inner">
                <Search className="w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input 
                  placeholder="Search location, building, or transaction type..." 
                  className="flex-1 bg-transparent border-none focus-visible:ring-0 text-base font-bold shadow-none p-0 h-full placeholder:text-muted-foreground/30"
                  onChange={(e) => onSearch?.(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Action Section */}
          <div className="flex items-center gap-8">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] opacity-50">Verified Account</span>
              <span className="text-base font-black text-primary">Palm Group Realty</span>
            </div>
            
            <div className="h-10 w-[1px] bg-slate-200 mx-2 hidden sm:block" />

            <Button 
              onClick={handleLogout}
              variant="ghost"
              className="rounded-[1.75rem] h-16 px-10 text-primary hover:text-destructive font-black text-[11px] uppercase tracking-[0.2em] gap-4 transition-all bg-slate-50/50 hover:bg-destructive/5 border border-transparent hover:border-destructive/10"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden xl:inline">Secure Logout</span>
            </Button>
            
            <div className="w-16 h-16 rounded-[1.5rem] bg-primary text-white flex items-center justify-center lg:hidden shadow-xl shadow-primary/10">
              <Menu className="w-8 h-8" />
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}