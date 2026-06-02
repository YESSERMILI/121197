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
  UserCheck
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
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Owner Portal</p>
            <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">
              My <span className="text-secondary">Portfolio</span>
            </h1>
          </div>
          
          <Link href="/dashboard/create">
            <Button className="rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 shadow-sm gap-3">
              <Plus className="w-5 h-5" />
              Add Listing
            </Button>
          </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard label="Live Listings" val="8" icon={Home} color="text-blue-500" />
          <StatCard label="Total Inquiries" val="42" icon={MessageSquare} color="text-purple-500" />
          <StatCard label="Property Views" val="18.9K" icon={Eye} color="text-green-500" />
          <StatCard label="Portfolio Growth" val="+12%" icon={TrendingUp} color="text-orange-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-primary">Managed Listings</h2>
                <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest">View All</Button>
              </div>
              <div className="space-y-4">
                {LISTINGS.slice(0, 3).map((listing) => (
                  <ListingManagerCard key={listing.id} listing={listing} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-primary">Recent Inquiries</h2>
                <Badge className="bg-slate-100 text-primary border-none text-[10px] font-bold px-4 h-7">12 New</Badge>
              </div>
              <Card className="rounded-[2.5rem] border-slate-100 overflow-hidden shadow-sm bg-white divide-y divide-slate-50">
                {[
                  { id: 'lead1', name: 'James Wilson', property: 'Azure Penthouse', status: 'new', msg: "I'm interested in the lease flexibility for this unit." },
                  { id: 'lead2', name: 'Sarah Miller', property: 'Oceanfront Villa', status: 'contacted', msg: "I'd like to schedule a visit this Friday." },
                ].map((lead, i) => (
                  <div key={i} className="p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-5">
                      <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-md">
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-bold text-primary text-md">{lead.name}</h4>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-[0.1em]">{lead.property}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                       <Button 
                         variant="outline" 
                         size="sm"
                         onClick={() => handleSummarizeLead(lead.id, lead.msg)}
                         disabled={isSummarizing === lead.id}
                         className="rounded-full h-11 px-6 text-[10px] font-bold uppercase tracking-widest border-slate-200 bg-white"
                       >
                         {isSummarizing === lead.id ? <Clock className="w-4 h-4 animate-spin" /> : "AI Summary"}
                       </Button>
                       <Button size="sm" className="rounded-full h-11 px-8 text-[10px] font-bold uppercase tracking-widest bg-primary text-white ml-auto sm:ml-0 shadow-sm">Contact</Button>
                    </div>
                  </div>
                ))}
              </Card>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Card className="rounded-[2.5rem] border-none p-10 bg-primary text-white relative overflow-hidden">
               <div className="relative z-10 space-y-6">
                 <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-secondary" />
                 </div>
                 <div className="space-y-3">
                   <h3 className="text-2xl font-bold tracking-tight">Market Intel</h3>
                   <p className="text-sm text-white/60 leading-relaxed font-medium">Interest in Downtown studios has surged by 24% this week. Consider promoting your Azure units.</p>
                 </div>
                 <Button className="w-full rounded-2xl bg-secondary hover:bg-secondary/90 text-white font-bold h-12 text-[10px] uppercase tracking-widest">Analyze Market</Button>
               </div>
            </Card>

            <Card className="rounded-[2.5rem] border-slate-100 p-10 flex flex-col items-center text-center bg-white shadow-sm border">
              <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center mb-6 border border-slate-100 shadow-sm">
                <UserCheck className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary">Palm Group Realty</h3>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.2em] mb-8">Verified Owner</p>
              <div className="grid grid-cols-2 gap-3 w-full">
                 <Button variant="outline" className="rounded-2xl h-11 border-slate-100 font-bold text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-colors">Profile</Button>
                 <Button variant="outline" className="rounded-2xl h-11 border-slate-100 font-bold text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-colors">Settings</Button>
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
    <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm group hover:border-secondary transition-all">
      <div className={`w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-100 group-hover:bg-primary group-hover:text-white transition-colors ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-3xl font-bold text-primary tracking-tight mb-1">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{label}</p>
    </div>
  );
}

function ListingManagerCard({ listing }: { listing: any }) {
  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm flex flex-col sm:flex-row group hover:border-secondary transition-all">
      <div className="w-full sm:w-56 relative shrink-0 aspect-video sm:aspect-auto">
        <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" />
      </div>
      <div className="flex-1 p-8 flex flex-col justify-between gap-6">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h4 className="font-bold text-primary truncate text-lg mb-1.5">{listing.title}</h4>
            <div className="flex items-center gap-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
               <span className="text-primary">${listing.price.toLocaleString()}</span>
               <span className="w-1.5 h-1.5 rounded-full bg-slate-100" />
               <span>{listing.bedrooms} Bedrooms</span>
            </div>
          </div>
          <Badge className={`uppercase text-[9px] font-bold h-7 px-4 rounded-full border-none shadow-sm ${
            listing.status === 'published' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
          }`}>
            {listing.status}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between pt-6 border-t border-slate-50">
           <div className="flex gap-8">
              <div className="text-center">
                 <p className="text-xl font-bold text-primary leading-none">{listing.views || 0}</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-2">Views</p>
              </div>
              <div className="text-center">
                 <p className="text-xl font-bold text-primary leading-none">14</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-2">Leads</p>
              </div>
           </div>
           <div className="flex items-center gap-3">
              <Link href={`/listings/${listing.id}`}>
                <Button variant="outline" size="sm" className="rounded-full h-11 px-6 font-bold text-[10px] uppercase tracking-widest border-slate-200 hover:bg-slate-50">View</Button>
              </Link>
              <Button size="sm" className="rounded-full h-11 px-8 font-bold text-[10px] uppercase tracking-widest bg-primary text-white shadow-sm">Edit</Button>
           </div>
        </div>
      </div>
    </div>
  );
}