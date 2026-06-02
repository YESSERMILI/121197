"use client";

import Link from 'next/link';
import { Home, Search, Heart, LayoutDashboard, User } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const pathname = usePathname();

  const items = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: Search, label: 'Search', href: '/search' },
    { icon: Heart, label: 'Saved', href: '/favorites' },
    { icon: LayoutDashboard, label: 'Owner', href: '/dashboard' },
    { icon: User, label: 'Profile', href: '/auth' },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t border-border px-4 h-20 flex items-center justify-between shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      {items.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link 
            key={item.label} 
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-1.5 min-w-[60px] transition-colors",
              isActive ? "text-secondary" : "text-muted-foreground"
            )}
          >
            <item.icon className={cn("w-5 h-5", isActive && "fill-current")} />
            <span className="text-[10px] font-bold uppercase tracking-tight">{item.label}</span>
          </Link>
        );
      })}
    </div>
  );
}