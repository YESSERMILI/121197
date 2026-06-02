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
  ShieldCheck, 
  Plus, 
  TrendingUp, 
  Eye, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ChevronRight,
  MoreVertical,
  Activity,
  Layers
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { LISTINGS } from '@/app/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { inquirySummaryForOwner } from '@/ai/flows/inquiry-summary-for-owner';

export default function UnifiedDashboard() {
  const [isSummarizing, setIsSummarizing] = useState<string | null>(null);

  const handleSummarizeLead = async (leadId: string, message: string) => {
    setIsSummarizing(leadId);
    try {
      const result = await inquirySummaryForOwner({ message });
      toast({
        title: "AI Analysis Decrypted",
        description: result.summary,
      });
    } catch (error) {
      toast({ variant: "destructive", title: "Intelligence Failure" });
    } finally {
      setIsSummarizing(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <Navbar />
      
      <div className="pt-40 max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div>
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.5em] text-secondary mb-4 bg-secondary/5 px-6 py-2 rounded-full w-fit">
              <ShieldCheck className="w-4 h-4" />
              Secure Enterprise Portal
            </div>
            <h1 className="text-6xl md:text-8xl font-headline font-black text-primary tracking-tighter leading-[0.85]">
              System <span className="text-secondary">Nexus</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-8 bg-white border border-slate-100 p-8 rounded-[3rem] shadow-[0_40px_80px_rgba(0,0,0,0.04)] animate-in fade-in slide-in-from-right-4 duration-1000">
            <div className="text-right">
              <p className="text-sm font-black text-primary uppercase tracking-widest">Palm Group Realty</p>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mt-1.5 opacity-50">Master Custodian</p>
            </div>
            <div className="w-20 h-20 rounded-[1.75rem] bg-primary text-white flex items-center justify-center font-black text-3xl shadow-2xl shadow-primary/20">PG</div>
          </div>
        </header>

        <Tabs defaultValue="overview" className="space-y-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <TabsList className="bg-slate-100/50 border border-slate-200 p-2 h-20 rounded-[2.5rem] w-full md:w-auto overflow-x-auto shadow-sm">
              <TabsTrigger value="overview" className="rounded-2xl h-full px-12 font-black text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-2xl transition-all">Overview</TabsTrigger>
              <TabsTrigger value="listings" className="rounded-2xl h-full px-12 font-black text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-2xl transition-all">Assets</TabsTrigger>
              <TabsTrigger value="leads" className="rounded-2xl h-full px-12 font-black text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-2xl transition-all">Leads</TabsTrigger>
            </TabsList>
            
            <Link href="/dashboard/create">
              <Button className="w-full md:w-auto rounded-3xl bg-secondary hover:bg-secondary/90 text-white font-black h-20 px-12 shadow-[0_30px_60px_rgba(37,99,235,0.25)] gap-4 hover:scale-[1.02] active:scale-95 transition-all text-[11px] uppercase tracking-widest">
                <Plus className="w-6 h-6" />
                Initialize Asset
              </Button>
            </Link>
          </div>

          <TabsContent value="overview" className="space-y-16 animate-in fade-in duration-1000">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              <StatCard label="Live Units" val="8" icon={Home} color="text-blue-500" />
              <StatCard label="Inquiries" val="42" icon={MessageSquare} color="text-purple-500" />
              <StatCard label="Reach" val="18.9K" icon={Eye} color="text-green-500" />
              <StatCard label="Yield" val="+12%" icon={TrendingUp} color="text-orange-500" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-8 space-y-10">
                <Card className="rounded-[4rem] border-slate-100 shadow-[0_60px_120px_rgba(0,0,0,0.04)] overflow-hidden bg-white">
                  <CardHeader className="bg-white border-b border-slate-50 p-16 flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-4xl font-headline font-black text-primary tracking-tighter">Event Stream</CardTitle>
                      <p className="text-sm text-muted-foreground font-medium mt-3 opacity-60">Real-time engagement telemetry</p>
                    </div>
                    <Button variant="ghost" className="text-[11px] font-black uppercase tracking-[0.3em] text-secondary h-14 px-8 rounded-2xl hover:bg-secondary/5 border border-slate-100 transition-all">Historical Logs</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-slate-50">
                      {[1, 2, 3, 4].map((_, i) => (
                        <div key={i} className="p-12 flex items-center justify-between hover:bg-slate-50 transition-all group cursor-pointer">
                          <div className="flex items-center gap-12">
                            <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-secondary group-hover:text-white transition-all border border-slate-100 shadow-sm">
                              <Activity className="w-8 h-8" />
                            </div>
                            <div>
                              <p className="text-2xl font-black text-primary mb-1.5 tracking-tighter">Activity recorded: Skyline Penthouse</p>
                              <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em] opacity-50">System Entry • {i + 1}h ago</p>
                            </div>
                          </div>
                          <ChevronRight className="w-8 h-8 text-slate-200 group-hover:text-primary group-hover:translate-x-3 transition-all" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-4 space-y-16">
                 <Card className="rounded-[4rem] border-none shadow-[0_50px_100px_rgba(0,0,0,0.1)] p-16 bg-primary text-white overflow-hidden relative group">
                   <div className="relative z-10 h-full flex flex-col">
                     <div className="w-20 h-20 rounded-[1.75rem] bg-white/10 backdrop-blur-3xl flex items-center justify-center mb-12 group-hover:rotate-[360deg] transition-transform duration-1000 border border-white/10">
                        <Sparkles className="w-10 h-10 text-secondary" />
                     </div>
                     <h3 className="text-5xl font-headline font-black mb-6 tracking-tighter leading-none">AI Intelligence</h3>
                     <p className="text-lg font-medium text-white/50 mb-16 leading-relaxed">System identified a 24% surge in Downtown core interest. Tactical recommendation: Optimize 4K visuals for Studio-type assets.</p>
                     <Button className="w-full rounded-[1.5rem] bg-secondary hover:bg-secondary/90 text-white font-black h-20 shadow-2xl shadow-secondary/20 transition-all text-[11px] uppercase tracking-widest mt-auto">Run Full Audit</Button>
                   </div>
                   <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-[120px] group-hover:bg-secondary/20 transition-colors" />
                 </Card>

                 <Card className="rounded-[4rem] border-slate-100 shadow-[0_40px_80px_rgba(0,0,0,0.03)] p-16 flex flex-col items-center text-center bg-white group">
                    <div className="w-36 h-36 rounded-[3rem] bg-slate-50 flex items-center justify-center mb-12 relative transition-transform group-hover:scale-110 duration-1000 border border-slate-100">
                      <User className="w-16 h-16 text-primary" />
                      <div className="absolute -bottom-3 -right-3 w-12 h-12 rounded-full bg-green-500 border-8 border-white flex items-center justify-center shadow-2xl">
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <h3 className="text-4xl font-headline font-black text-primary mb-3 tracking-tighter">Palm Group</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.4em] mb-16 opacity-50">Master Custodian ID: 8829</p>
                    <div className="grid grid-cols-2 gap-6 w-full">
                       <Button variant="outline" className="rounded-[1.25rem] h-16 border-slate-200 font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all">Configuration</Button>
                       <Button variant="outline" className="rounded-[1.25rem] h-16 border-slate-200 font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all">Credentials</Button>
                    </div>
                 </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="listings" className="animate-in fade-in duration-1000">
            <div className="grid grid-cols-1 gap-12">
              {LISTINGS.slice(0, 4).map((listing) => (
                <ListingManagerCard key={listing.id} listing={listing} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leads" className="animate-in fade-in duration-1000">
            <Card className="rounded-[4.5rem] border-slate-100 overflow-hidden shadow-[0_80px_160px_rgba(0,0,0,0.06)] bg-white">
                 <div className="p-16 border-b border-slate-50 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-10">
                    <div>
                      <h3 className="text-4xl font-headline font-black text-primary tracking-tighter">Transaction Queue</h3>
                      <p className="text-sm text-muted-foreground font-medium mt-3 opacity-60">Verified leads for asset acquisition</p>
                    </div>
                    <Badge className="bg-primary text-white px-10 h-14 font-black rounded-2xl text-[11px] uppercase tracking-widest shadow-xl shadow-primary/20">12 Active Transmissions</Badge>
                 </div>
                 <div className="divide-y divide-slate-50">
                    {[
                      { id: 'lead1', name: 'James Wilson', property: 'Azure Penthouse', status: 'new', date: 'Oct 12', msg: "Seeking high-yield premium unit. Floor-to-ceiling glass required. Verify lease flexibility." },
                      { id: 'lead2', name: 'Sarah Miller', property: 'Oceanfront Villa', status: 'contacted', date: 'Oct 10', msg: "Property profile matches core criteria. Requesting high-resolution cinematic audit." },
                    ].map((lead, i) => (
                      <div key={i} className="p-16 flex flex-col xl:flex-row xl:items-center justify-between gap-12 hover:bg-slate-50 transition-all group">
                        <div className="flex items-center gap-12 flex-1">
                          <div className="w-24 h-24 rounded-[2.25rem] bg-primary text-white flex items-center justify-center font-black text-3xl shadow-2xl shadow-primary/20 transition-all group-hover:rotate-6">
                            {lead.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="max-w-3xl">
                            <h4 className="text-3xl font-headline font-black text-primary mb-2 tracking-tighter">{lead.name}</h4>
                            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
                              <Layers className="w-4 h-4 text-secondary" />
                              Target Asset: {lead.property}
                            </p>
                            <p className="text-xl text-slate-500 max-w-2xl leading-relaxed italic font-medium">"{lead.msg}"</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-8">
                           <Button 
                             onClick={() => handleSummarizeLead(lead.id, lead.msg)}
                             disabled={isSummarizing === lead.id}
                             variant="outline" 
                             className="rounded-[1.5rem] h-20 px-10 font-black text-[11px] uppercase tracking-widest border-slate-200 gap-4 hover:bg-white hover:border-secondary transition-all shadow-sm"
                           >
                             {isSummarizing === lead.id ? <Clock className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6 text-secondary" />}
                             AI Analysis
                           </Button>
                           <Badge className={`uppercase text-[10px] font-black h-12 px-8 rounded-2xl border-none shadow-sm flex items-center gap-3 ${
                             lead.status === 'new' ? 'bg-secondary text-white shadow-xl shadow-secondary/10' : 'bg-green-100 text-green-600'
                           }`}>
                             <div className={`w-2.5 h-2.5 rounded-full ${lead.status === 'new' ? 'bg-white' : 'bg-green-600'}`} />
                             {lead.status}
                           </Badge>
                           <Button className="rounded-[1.5rem] h-20 px-12 font-black text-[11px] uppercase tracking-widest bg-primary hover:bg-primary/95 text-white shadow-2xl shadow-primary/20">Open Comms</Button>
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
    <Card className="rounded-[3.5rem] border-slate-100 shadow-[0_30px_60px_rgba(0,0,0,0.03)] p-12 bg-white group hover:border-secondary/20 transition-all hover:-translate-y-3 duration-700">
      <div className={`w-20 h-20 rounded-[1.75rem] bg-slate-50 flex items-center justify-center mb-10 transition-all group-hover:scale-110 group-hover:bg-primary group-hover:text-white border border-slate-100 group-hover:border-transparent shadow-sm ${color}`}>
        <Icon className="w-10 h-10" />
      </div>
      <h3 className="text-6xl font-headline font-black text-primary mb-3 tracking-tighter transition-all group-hover:text-secondary leading-none">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.4em] opacity-60">{label}</p>
    </Card>
  );
}

function ListingManagerCard({ listing }: { listing: any }) {
  return (
    <div className="bg-white rounded-[3.5rem] border border-slate-100 overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.04)] flex flex-col md:flex-row group hover:border-secondary/20 transition-all duration-700 min-h-[220px]">
      <div className="w-full md:w-96 relative shrink-0 aspect-[4/3] md:aspect-auto overflow-hidden">
        <Image src={listing.images[0]} alt={listing.title} fill className="object-cover transition-transform duration-[3000ms] group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
        <Badge className="absolute top-8 left-8 bg-white/95 backdrop-blur-2xl text-primary font-black uppercase tracking-[0.3em] text-[10px] h-10 px-6 rounded-xl border-none shadow-2xl">
          {listing.type}
        </Badge>
      </div>
      <div className="flex-1 p-12 flex flex-col justify-between">
        <div className="flex justify-between items-start gap-10">
          <div className="min-w-0">
            <h4 className="text-3xl font-headline font-black text-secondary truncate mb-4 group-hover:text-primary transition-colors tracking-tighter">{listing.title}</h4>
            <div className="flex items-center gap-10">
               <p className="text-3xl font-black text-primary tracking-tighter">${listing.price.toLocaleString()}</p>
               <div className="h-6 w-[1px] bg-slate-200" />
               <p className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em] opacity-60">{listing.bedrooms} BR • {listing.surface} m²</p>
            </div>
          </div>
          <Badge className={`uppercase text-[10px] font-black h-10 px-6 rounded-full border-none shadow-sm flex items-center gap-3 ${
            listing.status === 'published' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
          }`}>
            <div className={`w-2.5 h-2.5 rounded-full ${listing.status === 'published' ? 'bg-green-600' : 'bg-orange-600'}`} />
            {listing.status}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between pt-10 border-t border-slate-100">
           <div className="flex gap-12">
              <div className="text-left">
                 <p className="text-3xl font-black text-primary tracking-tighter leading-none">{listing.views || 0}</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-black tracking-[0.3em] mt-2 opacity-50">Audits</p>
              </div>
              <div className="text-left">
                 <p className="text-3xl font-black text-primary tracking-tighter leading-none">14</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-black tracking-[0.3em] mt-2 opacity-50">Leads</p>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <Link href={`/listings/${listing.id}`}>
                <Button variant="outline" className="rounded-2xl h-14 px-8 font-black text-[10px] uppercase tracking-widest border-slate-200 hover:bg-slate-50 transition-all">Preview Asset</Button>
              </Link>
              <Button className="rounded-2xl h-14 px-10 font-black text-[10px] uppercase tracking-widest bg-secondary hover:bg-secondary/90 text-white shadow-2xl shadow-secondary/10">Configure</Button>
              <Button variant="ghost" size="icon" className="rounded-2xl h-14 w-14 text-slate-300 hover:text-primary hover:bg-slate-50 transition-all">
                <MoreVertical className="w-6 h-6" />
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}