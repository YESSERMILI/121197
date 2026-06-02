
"use client";

import Link from 'next/link';
import { Home, Search, Heart, LayoutDashboard, User, ShieldAlert } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const pathname = usePathname();

  const items = [
    { icon: Home, label: 'Feed', href: '/' },
    { icon: Search, label: 'Search', href: '/' },
    { icon: Heart, label: 'Saved', href: '/dashboard' },
    { icon: LayoutDashboard, label: 'Portal', href: '/dashboard' },
    { icon: User, label: 'Profile', href: '/auth' },
  ];

  return (
    <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md">
      <div className="bg-primary/95 backdrop-blur-xl border border-white/10 px-8 h-20 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-[32px]">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.label} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 transition-all duration-300 group",
                isActive ? "scale-110" : "opacity-60 hover:opacity-100"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                isActive ? "text-secondary stroke-[3px]" : "text-white/70"
              )} />
              <span className={cn(
                "text-[9px] font-black uppercase tracking-widest",
                isActive ? "text-white" : "text-white/50"
              )}>
                {item.label}
              </span>
              {isActive && <div className="absolute -bottom-2 w-1 h-1 rounded-full bg-secondary" />}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
