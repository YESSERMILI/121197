
"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { 
  MessageSquare, 
  Home, 
  Plus, 
  TrendingUp, 
  Eye, 
  Sparkles,
  ChevronRight,
  Clock,
  UserCheck,
  LayoutGrid
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { LISTINGS } from '@/app/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { inquirySummaryForOwner } from '@/ai/flows/inquiry-summary-for-owner';

export default function OwnerDashboard() {
  const [isSummarizing, setIsSummarizing] = useState<string | null>(null);

  const handleSummarizeLead = async (leadId: string, message: string) => {
    setIsSummarizing(leadId);
    try {
      const result = await inquirySummaryForOwner({ message });
      toast({
        title: "AI Inquiry Summary",
        description: result.summary,
      });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Analysis Failed" });
    } finally {
      setIsSummarizing(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-secondary mb-3">Owner Portal</p>
            <h1 className="text-6xl font-headline font-bold text-primary tracking-tighter">
              My <span className="text-secondary">Portfolio</span>
            </h1>
          </div>
          
          <Link href="/dashboard/create">
            <Button className="rounded-2xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold h-16 px-10 shadow-xl shadow-slate-200 gap-3">
              <Plus className="w-5 h-5" />
              Add Listing
            </Button>
          </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <StatCard label="Live Listings" val="8" icon={Home} color="text-secondary" />
          <StatCard label="Total Inquiries" val="42" icon={MessageSquare} color="text-purple-500" />
          <StatCard label="Property Views" val="18.9K" icon={Eye} color="text-green-500" />
          <StatCard label="Portfolio Growth" val="+12%" icon={TrendingUp} color="text-orange-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-primary tracking-tight">Managed Listings</h2>
                <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">View All</Button>
              </div>
              <div className="space-y-6">
                {LISTINGS.slice(0, 3).map((listing) => (
                  <ListingManagerCard key={listing.id} listing={listing} />
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <Card className="rounded-[3rem] border-none p-12 bg-[#0F172A] text-white relative overflow-hidden shadow-2xl">
               <div className="relative z-10 space-y-8">
                 <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-secondary" />
                 </div>
                 <div className="space-y-4">
                   <h3 className="text-3xl font-bold tracking-tight">Market Intel</h3>
                   <p className="text-md text-white/60 leading-relaxed font-medium">Interest in Downtown studios has surged by 24% this week. Consider promoting your Azure units.</p>
                 </div>
                 <Button className="w-full rounded-2xl bg-secondary hover:bg-secondary/90 text-white font-bold h-16 text-[10px] uppercase tracking-[0.3em] shadow-lg shadow-secondary/20">Analyze Market</Button>
               </div>
            </Card>

            <Card className="rounded-[3rem] border-slate-50 p-12 flex flex-col items-center text-center bg-white shadow-sm border">
              <div className="w-24 h-24 rounded-[2.5rem] bg-slate-50 flex items-center justify-center mb-8 border border-slate-50 shadow-sm">
                <UserCheck className="w-12 h-12 text-[#0F172A]" />
              </div>
              <h3 className="text-2xl font-bold text-[#0F172A] tracking-tight">Palm Group Realty</h3>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.4em] mb-10">Property Manager</p>
              <div className="grid grid-cols-2 gap-4 w-full">
                 <Button variant="outline" className="rounded-2xl h-14 border-slate-100 font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-slate-50">Profile</Button>
                 <Button variant="outline" className="rounded-2xl h-14 border-slate-100 font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-slate-50">Settings</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}

function StatCard({ label, val, icon: Icon, color }: any) {
  return (
    <div className="bg-white rounded-[3rem] border border-slate-50 p-10 shadow-sm group hover:border-secondary transition-all">
      <div className={cn("w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 border border-slate-50 group-hover:bg-primary group-hover:text-white transition-colors", color)}>
        <Icon className="w-7 h-7 stroke-[1.5]" />
      </div>
      <h3 className="text-4xl font-bold text-primary tracking-tighter mb-2">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.3em]">{label}</p>
    </div>
  );
}

function ListingManagerCard({ listing }: { listing: any }) {
  return (
    <div className="bg-white rounded-[3rem] border border-slate-50 overflow-hidden shadow-sm flex flex-col sm:flex-row group hover:border-secondary transition-all">
      <div className="w-full sm:w-64 relative shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden">
        <Image src={listing.images[0]} alt={listing.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex-1 p-10 flex flex-col justify-between gap-8">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h4 className="font-bold text-primary text-2xl tracking-tight mb-2 leading-none">{listing.title}</h4>
            <div className="flex items-center gap-4 text-[11px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
               <span className="text-[#0F172A]">${listing.price.toLocaleString()}</span>
               <span className="w-1.5 h-1.5 rounded-full bg-slate-100" />
               <span>{listing.bedrooms} Bedrooms</span>
            </div>
          </div>
          <Badge className="bg-[#E7F9F3] text-[#10B981] uppercase text-[9px] font-bold h-7 px-4 rounded-full border-none shadow-sm">
            {listing.status}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between pt-8 border-t border-slate-50">
           <div className="flex gap-10">
              <div className="text-left">
                 <p className="text-3xl font-bold text-[#0F172A] tracking-tighter leading-none">{listing.views || 0}</p>
                 <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.3em] mt-3">Views</p>
              </div>
              <div className="text-left">
                 <p className="text-3xl font-bold text-[#0F172A] tracking-tighter leading-none">14</p>
                 <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.3em] mt-3">Leads</p>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <Link href={`/listings/${listing.id}?from=dashboard`}>
                <Button variant="outline" className="rounded-2xl h-14 px-8 font-bold text-[10px] uppercase tracking-[0.3em] border-slate-200 hover:bg-slate-50">View</Button>
              </Link>
              <Link href="/dashboard/create">
                <Button className="rounded-2xl h-14 px-10 font-bold text-[10px] uppercase tracking-[0.3em] bg-[#0F172A] text-white shadow-xl shadow-slate-200">Edit</Button>
              </Link>
           </div>
        </div>
      </div>
    </div>
  );
}
