"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MessageSquare, 
  Home, 
  User, 
  Plus, 
  TrendingUp, 
  Eye, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ChevronRight,
  MoreVertical,
  Activity,
  Layers,
  Calendar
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
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Owner Dashboard</p>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary tracking-tight">
              My <span className="text-secondary">Portfolio</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-6 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
            <div className="text-right">
              <p className="text-sm font-bold text-primary">Palm Group Realty</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Main Account</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-xl">PG</div>
          </div>
        </header>

        <Tabs defaultValue="overview" className="space-y-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <TabsList className="bg-slate-100 p-1 h-14 rounded-xl w-full md:w-auto overflow-x-auto shadow-sm">
              <TabsTrigger value="overview" className="rounded-lg h-full px-8 font-bold text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary shadow-sm">Overview</TabsTrigger>
              <TabsTrigger value="listings" className="rounded-lg h-full px-8 font-bold text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary shadow-sm">Properties</TabsTrigger>
              <TabsTrigger value="leads" className="rounded-lg h-full px-8 font-bold text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary shadow-sm">Inquiries</TabsTrigger>
            </TabsList>
            
            <Link href="/dashboard/create">
              <Button className="w-full md:w-auto rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold h-14 px-8 shadow-lg shadow-secondary/10 gap-3">
                <Plus className="w-5 h-5" />
                Add Property
              </Button>
            </Link>
          </div>

          <TabsContent value="overview" className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard label="Active Listings" val="8" icon={Home} color="text-blue-500" />
              <StatCard label="Inquiries" val="42" icon={MessageSquare} color="text-purple-500" />
              <StatCard label="Views" val="18.9K" icon={Eye} color="text-green-500" />
              <StatCard label="Growth" val="+12%" icon={TrendingUp} color="text-orange-500" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <Card className="lg:col-span-2 rounded-2xl border-slate-100 shadow-sm overflow-hidden bg-white">
                <CardHeader className="bg-white border-b border-slate-50 p-8 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-headline font-bold text-primary">Recent Activity</CardTitle>
                    <p className="text-xs text-muted-foreground font-medium mt-1">Live updates from your properties</p>
                  </div>
                  <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest h-10 px-4">View All</Button>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-50">
                    {[1, 2, 3].map((_, i) => (
                      <div key={i} className="p-8 flex items-center justify-between hover:bg-slate-50 transition-all cursor-pointer">
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100">
                            <Activity className="w-6 h-6 text-secondary" />
                          </div>
                          <div>
                            <p className="font-bold text-primary">New inquiry for: Skyline Penthouse</p>
                            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mt-1">{i + 1} hour ago</p>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-slate-300" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-6">
                 <Card className="rounded-2xl border-none shadow-xl p-8 bg-primary text-white relative overflow-hidden group">
                   <div className="relative z-10 h-full flex flex-col">
                     <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                        <Sparkles className="w-6 h-6 text-secondary" />
                     </div>
                     <h3 className="text-2xl font-headline font-bold mb-3">AI Insights</h3>
                     <p className="text-sm font-medium text-white/60 mb-8 leading-relaxed">System identified a 24% surge in Downtown core interest. Optimize your visuals for better engagement.</p>
                     <Button className="w-full rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold h-12 text-[11px] uppercase tracking-widest mt-auto">Analyze Trends</Button>
                   </div>
                 </Card>

                 <Card className="rounded-2xl border-slate-100 shadow-sm p-8 flex flex-col items-center text-center bg-white">
                    <div className="w-20 h-20 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 relative border border-slate-100">
                      <User className="w-10 h-10 text-primary" />
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-4 border-white flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      </div>
                    </div>
                    <h3 className="text-xl font-headline font-bold text-primary mb-1">Palm Group</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-8">Verified Owner</p>
                    <div className="grid grid-cols-2 gap-3 w-full">
                       <Button variant="outline" className="rounded-lg h-10 border-slate-200 font-bold text-[10px] uppercase tracking-widest">Settings</Button>
                       <Button variant="outline" className="rounded-lg h-10 border-slate-200 font-bold text-[10px] uppercase tracking-widest">Billing</Button>
                    </div>
                 </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="listings" className="animate-in fade-in duration-700">
            <div className="grid grid-cols-1 gap-6">
              {LISTINGS.slice(0, 4).map((listing) => (
                <ListingManagerCard key={listing.id} listing={listing} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leads" className="animate-in fade-in duration-700">
            <Card className="rounded-2xl border-slate-100 overflow-hidden shadow-sm bg-white">
                 <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h3 className="text-xl font-headline font-bold text-primary">Inquiry Queue</h3>
                      <p className="text-xs text-muted-foreground font-medium mt-1">Manage leads from interested clients</p>
                    </div>
                    <Badge className="bg-primary text-white px-6 h-10 font-bold rounded-lg text-[10px] uppercase tracking-widest">12 New Inquiries</Badge>
                 </div>
                 <div className="divide-y divide-slate-50">
                    {[
                      { id: 'lead1', name: 'James Wilson', property: 'Azure Penthouse', status: 'new', date: 'Oct 12', msg: "I'm interested in this property. Can you tell me more about the lease flexibility?" },
                      { id: 'lead2', name: 'Sarah Miller', property: 'Oceanfront Villa', status: 'contacted', date: 'Oct 10', msg: "I'd like to schedule a visit this Friday if possible." },
                    ].map((lead, i) => (
                      <div key={i} className="p-8 flex flex-col xl:flex-row xl:items-center justify-between gap-8 hover:bg-slate-50 transition-all group">
                        <div className="flex items-center gap-6 flex-1">
                          <div className="w-16 h-16 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-xl shadow-lg">
                            {lead.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="max-w-2xl">
                            <h4 className="text-lg font-bold text-primary mb-1">{lead.name}</h4>
                            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                              <Layers className="w-3.5 h-3.5 text-secondary" />
                              Property: {lead.property}
                            </p>
                            <p className="text-sm text-slate-500 leading-relaxed italic">"{lead.msg}"</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                           <Button 
                             onClick={() => handleSummarizeLead(lead.id, lead.msg)}
                             disabled={isSummarizing === lead.id}
                             variant="outline" 
                             className="rounded-xl h-12 px-6 font-bold text-[10px] uppercase tracking-widest border-slate-200 gap-2"
                           >
                             {isSummarizing === lead.id ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-secondary" />}
                             AI Summary
                           </Button>
                           <Badge className={`uppercase text-[9px] font-bold h-8 px-4 rounded-full border-none flex items-center gap-2 ${
                             lead.status === 'new' ? 'bg-secondary text-white' : 'bg-green-100 text-green-600'
                           }`}>
                             {lead.status}
                           </Badge>
                           <Button className="rounded-xl h-12 px-8 font-bold text-[10px] uppercase tracking-widest bg-primary text-white">Contact</Button>
                        </div>
                      </div>
                    ))}
                 </div>
              </Card>
          </TabsContent>
        </Tabs>
      </div>
      <MobileNav />
    </div>
  );
}

function StatCard({ label, val, icon: Icon, color }: any) {
  return (
    <Card className="rounded-2xl border-slate-100 shadow-sm p-8 bg-white group hover:border-secondary transition-all">
      <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6 transition-all group-hover:bg-primary group-hover:text-white border border-slate-100 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-3xl font-headline font-bold text-primary mb-1 tracking-tight">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest opacity-60">{label}</p>
    </Card>
  );
}

function ListingManagerCard({ listing }: { listing: any }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col md:flex-row group hover:border-secondary transition-all min-h-[180px]">
      <div className="w-full md:w-64 relative shrink-0 aspect-video md:aspect-auto overflow-hidden">
        <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" />
        <Badge className="absolute top-4 left-4 bg-white/95 text-primary font-bold uppercase tracking-widest text-[9px] h-8 px-4 rounded-lg shadow-sm border-none">
          {listing.type}
        </Badge>
      </div>
      <div className="flex-1 p-8 flex flex-col justify-between">
        <div className="flex justify-between items-start gap-6">
          <div className="min-w-0">
            <h4 className="text-xl font-headline font-bold text-primary truncate mb-2 group-hover:text-secondary transition-colors">{listing.title}</h4>
            <div className="flex items-center gap-6">
               <p className="text-xl font-bold text-primary">${listing.price.toLocaleString()}</p>
               <div className="h-4 w-[1px] bg-slate-200" />
               <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{listing.bedrooms} BR • {listing.surface} m²</p>
            </div>
          </div>
          <Badge className={`uppercase text-[9px] font-bold h-8 px-4 rounded-full border-none ${
            listing.status === 'published' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
          }`}>
            {listing.status}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-4">
           <div className="flex gap-6">
              <div className="text-left">
                 <p className="text-xl font-bold text-primary leading-none">{listing.views || 0}</p>
                 <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Views</p>
              </div>
              <div className="text-left">
                 <p className="text-xl font-bold text-primary leading-none">14</p>
                 <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Leads</p>
              </div>
           </div>
           <div className="flex items-center gap-3">
              <Link href={`/listings/${listing.id}`}>
                <Button variant="outline" className="rounded-lg h-10 px-4 font-bold text-[10px] uppercase tracking-widest border-slate-200">View</Button>
              </Link>
              <Button className="rounded-lg h-10 px-6 font-bold text-[10px] uppercase tracking-widest bg-primary text-white">Edit</Button>
              <Button variant="ghost" size="icon" className="rounded-lg h-10 w-10 text-slate-300">
                <MoreVertical className="w-5 h-5" />
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
