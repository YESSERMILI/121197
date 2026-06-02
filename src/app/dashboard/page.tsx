"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Home, 
  User, 
  ShieldCheck, 
  Plus, 
  TrendingUp, 
  Eye, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ChevronRight,
  MoreVertical,
  Activity
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { LISTINGS } from '@/app/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { inquirySummaryForOwner } from '@/ai/flows/inquiry-summary-for-owner';

export default function UnifiedDashboard() {
  const [role] = useState('owner');
  const [isSummarizing, setIsSummarizing] = useState<string | null>(null);

  const handleSummarizeLead = async (leadId: string, message: string) => {
    setIsSummarizing(leadId);
    try {
      const result = await inquirySummaryForOwner({ message });
      toast({
        title: "AI Analysis Complete",
        description: result.summary,
      });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Analysis Failed" });
    } finally {
      setIsSummarizing(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-24 lg:pb-12">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-4 md:px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-16">
          <div className="animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-secondary mb-3">
              <ShieldCheck className="w-4 h-4" />
              Verified Enterprise Portal
            </div>
            <h1 className="text-5xl md:text-6xl font-headline font-black text-primary tracking-tighter">
              Account <span className="text-secondary">Control</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-6 bg-accent/30 p-5 rounded-[2rem] border border-border/40 animate-in fade-in slide-in-from-right-4 duration-700">
            <div className="text-right">
              <p className="text-sm font-black text-primary uppercase tracking-wider">Palm Group Realty</p>
              <p className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em] mt-1">Property Master</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center font-black text-xl shadow-xl shadow-primary/20">PG</div>
          </div>
        </header>

        <Tabs defaultValue="overview" className="space-y-12">
          <div className="flex items-center justify-between">
            <TabsList className="bg-accent/40 border border-border/40 p-1.5 h-16 rounded-[1.5rem] w-full md:w-auto overflow-x-auto overflow-y-hidden shadow-sm">
              <TabsTrigger value="overview" className="rounded-xl h-full px-10 font-black text-xs uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-xl transition-all">Overview</TabsTrigger>
              <TabsTrigger value="listings" className="rounded-xl h-full px-10 font-black text-xs uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-xl transition-all">My Inventory</TabsTrigger>
              <TabsTrigger value="leads" className="rounded-xl h-full px-10 font-black text-xs uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-xl transition-all">Leads Queue</TabsTrigger>
            </TabsList>
            
            <Link href="/dashboard/create">
              <Button className="hidden md:flex rounded-2xl bg-secondary hover:bg-secondary/90 text-white font-black h-16 px-10 shadow-[0_20px_40px_rgba(37,99,235,0.2)] gap-4 hover:scale-[1.02] active:scale-95 transition-all text-xs uppercase tracking-widest">
                <Plus className="w-5 h-5" />
                List Property
              </Button>
            </Link>
          </div>

          <TabsContent value="overview" className="space-y-12 animate-in fade-in duration-700">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <StatCard label="Live Units" val="8" icon={Home} color="text-blue-500" />
              <StatCard label="New Inquiries" val="42" icon={MessageSquare} color="text-purple-500" />
              <StatCard label="Platform Views" val="18.9K" icon={Eye} color="text-green-500" />
              <StatCard label="Active Reach" val="+12%" icon={TrendingUp} color="text-orange-500" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-10">
                <Card className="rounded-[3rem] border-border/40 shadow-2xl shadow-primary/5 overflow-hidden bg-white">
                  <CardHeader className="bg-white border-b border-border/40 p-12 flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-3xl font-headline font-black text-primary tracking-tight">System Notifications</CardTitle>
                      <p className="text-sm text-muted-foreground font-medium mt-2">Real-time marketplace monitoring</p>
                    </div>
                    <Button variant="ghost" className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary h-12 px-6 rounded-2xl hover:bg-secondary/5 border border-transparent hover:border-secondary/20 transition-all">View All History</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-border/40">
                      {[1, 2, 3, 4].map((_, i) => (
                        <div key={i} className="p-10 flex items-center justify-between hover:bg-accent/10 transition-all group cursor-pointer">
                          <div className="flex items-center gap-10">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-accent/40 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-secondary/10 transition-all border border-transparent group-hover:border-secondary/20">
                              <Activity className="w-7 h-7 text-secondary" />
                            </div>
                            <div>
                              <p className="text-xl font-black text-primary mb-1">New engagement: Skyline Penthouse</p>
                              <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em]">Activity recorded • {i + 1}h ago</p>
                            </div>
                          </div>
                          <ChevronRight className="w-6 h-6 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-2 transition-all" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-12">
                 <Card className="rounded-[3rem] border-none shadow-[0_30px_60px_rgba(15,23,42,0.1)] p-12 bg-primary text-white overflow-hidden relative group">
                   <div className="relative z-10 h-full flex flex-col">
                     <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-xl flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
                        <Sparkles className="w-7 h-7 text-secondary" />
                     </div>
                     <h3 className="text-3xl font-headline font-black mb-4 tracking-tighter">AI Pulse</h3>
                     <p className="text-sm font-medium text-white/60 mb-12 leading-relaxed">Engagement for 2-bedroom units in Downtown has surged by 24%. Recommended: Update listings with 4K media.</p>
                     <Button className="w-full rounded-2xl bg-secondary hover:bg-secondary/90 text-white font-black h-16 shadow-xl shadow-secondary/20 transition-all text-xs uppercase tracking-widest mt-auto">Analyze Trends</Button>
                   </div>
                   <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-secondary/20 rounded-full blur-3xl group-hover:bg-secondary/30 transition-colors" />
                 </Card>

                 <Card className="rounded-[3rem] border-border/40 shadow-xl shadow-primary/5 p-12 flex flex-col items-center text-center bg-white group">
                    <div className="w-28 h-28 rounded-[2.5rem] bg-accent/40 flex items-center justify-center mb-10 relative transition-transform group-hover:scale-105 duration-700">
                      <User className="w-14 h-14 text-primary" />
                      <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-green-500 border-4 border-white flex items-center justify-center shadow-lg">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <h3 className="text-3xl font-headline font-black text-primary mb-2 tracking-tighter">Palm Group Realty</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.3em] mb-12">Certified Partner Agency</p>
                    <div className="grid grid-cols-2 gap-4 w-full">
                       <Button variant="outline" className="rounded-2xl h-14 border-border/60 font-black text-[10px] uppercase tracking-widest hover:bg-accent transition-all">Settings</Button>
                       <Button variant="outline" className="rounded-2xl h-14 border-border/60 font-black text-[10px] uppercase tracking-widest hover:bg-accent transition-all">Edit ID</Button>
                    </div>
                 </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="listings" className="animate-in fade-in duration-700">
            <div className="grid grid-cols-1 gap-8">
              {LISTINGS.slice(0, 4).map((listing) => (
                <ListingManagerCard key={listing.id} listing={listing} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leads" className="animate-in fade-in duration-700">
            <Card className="rounded-[3rem] border-border/40 overflow-hidden shadow-2xl shadow-primary/5 bg-white">
                 <div className="p-12 border-b border-border/40 bg-accent/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <h3 className="text-3xl font-headline font-black text-primary tracking-tighter">Engagement Queue</h3>
                      <p className="text-sm text-muted-foreground font-medium mt-2">Verified potential transactions</p>
                    </div>
                    <Badge className="bg-primary text-white px-6 h-10 font-black rounded-xl text-xs uppercase tracking-widest">12 Active Leads</Badge>
                 </div>
                 <div className="divide-y divide-border/40">
                    {[
                      { id: 'lead1', name: 'James Wilson', property: 'Azure Penthouse', status: 'new', date: 'Oct 12', msg: "I'm looking for a premium unit with floor-to-ceiling windows. Is there flexibility on the lease term?" },
                      { id: 'lead2', name: 'Sarah Miller', property: 'Oceanfront Villa', status: 'contacted', date: 'Oct 10', msg: "The property looks incredible. Can we schedule a high-res virtual tour this week?" },
                    ].map((lead, i) => (
                      <div key={i} className="p-12 flex flex-col xl:flex-row xl:items-center justify-between gap-10 hover:bg-accent/10 transition-all group">
                        <div className="flex items-center gap-10 flex-1">
                          <div className="w-20 h-20 rounded-[1.75rem] bg-primary text-white flex items-center justify-center font-black text-2xl shadow-xl shadow-primary/20 transition-transform group-hover:scale-105">
                            {lead.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="text-2xl font-headline font-black text-primary mb-1">{lead.name}</h4>
                            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] mb-4">Interested: {lead.property}</p>
                            <p className="text-sm text-muted-foreground/80 max-w-2xl leading-relaxed italic">"{lead.msg}"</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-6">
                           <Button 
                             onClick={() => handleSummarizeLead(lead.id, lead.msg)}
                             disabled={isSummarizing === lead.id}
                             variant="outline" 
                             className="rounded-2xl h-16 px-8 font-black text-[10px] uppercase tracking-widest border-border/60 gap-3 hover:bg-white hover:border-secondary transition-all"
                           >
                             {isSummarizing === lead.id ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-secondary" />}
                             Analyze Lead
                           </Button>
                           <Badge className={`uppercase text-[9px] font-black h-9 px-5 rounded-xl border-none shadow-sm flex items-center gap-2 ${
                             lead.status === 'new' ? 'bg-secondary text-white' : 'bg-green-100 text-green-600'
                           }`}>
                             <div className={`w-1.5 h-1.5 rounded-full ${lead.status === 'new' ? 'bg-white' : 'bg-green-600'}`} />
                             {lead.status}
                           </Badge>
                           <Button className="rounded-2xl h-16 px-10 font-black text-[10px] uppercase tracking-widest bg-primary hover:opacity-95 text-white shadow-xl shadow-primary/10">Initiate Contact</Button>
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
    <Card className="rounded-[3rem] border-border/40 shadow-xl shadow-primary/5 p-12 bg-white group hover:border-secondary/20 transition-all hover:-translate-y-2 duration-500">
      <div className={`w-20 h-20 rounded-[1.75rem] bg-accent/40 flex items-center justify-center mb-10 transition-all group-hover:scale-110 group-hover:bg-accent border border-transparent group-hover:border-border/60 shadow-sm ${color}`}>
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="text-5xl font-headline font-black text-primary mb-3 tracking-tighter transition-all group-hover:text-secondary">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.3em]">{label}</p>
    </Card>
  );
}

function ListingManagerCard({ listing }: { listing: any }) {
  return (
    <div className="bg-white rounded-[3rem] border border-border/40 overflow-hidden shadow-xl shadow-primary/5 flex flex-col md:flex-row group hover:border-secondary/20 transition-all hover:shadow-[0_30px_60px_rgba(15,23,42,0.1)] duration-700">
      <div className="w-full md:w-[400px] h-[300px] md:h-auto relative shrink-0 overflow-hidden bg-accent">
        <Image src={listing.images[0]} alt={listing.title} fill className="object-cover transition-transform duration-[2000ms] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        <Badge className="absolute top-8 left-8 bg-white/95 backdrop-blur-xl text-primary font-black uppercase tracking-[0.2em] text-[8px] h-9 px-5 rounded-xl border-none shadow-xl">
          {listing.type}
        </Badge>
      </div>
      <div className="flex-1 p-12 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-8 gap-6">
          <div className="min-w-0">
            <h4 className="text-3xl font-headline font-black text-primary truncate mb-3 group-hover:text-secondary transition-colors tracking-tight">{listing.title}</h4>
            <div className="flex items-center gap-6">
               <p className="text-2xl font-black text-primary tracking-tighter">${listing.price.toLocaleString()}</p>
               <div className="h-4 w-[1px] bg-border/40" />
               <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">{listing.bedrooms} BR • {listing.surface} m²</p>
            </div>
          </div>
          <Badge className={`uppercase text-[9px] font-black h-9 px-5 rounded-xl border-none shadow-md flex items-center gap-2 ${
            listing.status === 'published' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
          }`}>
            <div className={`w-1.5 h-1.5 rounded-full ${listing.status === 'published' ? 'bg-green-600' : 'bg-orange-600'}`} />
            {listing.status}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between pt-10 border-t border-border/40">
           <div className="flex gap-12">
              <div className="text-left">
                 <p className="text-2xl font-black text-primary tracking-tighter">{listing.views || 0}</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-black tracking-[0.2em] mt-1">Platform Views</p>
              </div>
              <div className="text-left">
                 <p className="text-2xl font-black text-primary tracking-tighter">14</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-black tracking-[0.2em] mt-1">Acquired Leads</p>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <Link href={`/listings/${listing.id}`}>
                <Button variant="outline" className="rounded-2xl h-16 px-10 font-black text-[10px] uppercase tracking-widest border-border/60 hover:bg-accent transition-all">Preview</Button>
              </Link>
              <Button className="rounded-2xl h-16 px-12 font-black text-[10px] uppercase tracking-widest bg-secondary hover:opacity-95 text-white shadow-xl shadow-secondary/10 hover:scale-105 active:scale-95 transition-all">Edit Listing</Button>
              <Button variant="ghost" size="icon" className="rounded-2xl h-16 w-16 text-muted-foreground hover:bg-accent/40 transition-all">
                <MoreVertical className="w-6 h-6" />
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}