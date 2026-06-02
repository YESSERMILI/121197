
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
  XCircle,
  Calendar,
  Settings,
  Heart,
  Sparkles,
  ChevronRight,
  MoreVertical
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { LISTINGS } from '@/app/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { inquirySummaryForOwner } from '@/ai/flows/inquiry-summary-for-owner';

type UserRole = 'registered_user' | 'owner' | 'admin';

export default function UnifiedDashboard() {
  const [role, setRole] = useState<UserRole>('owner');
  const [isSummarizing, setIsSummarizing] = useState<string | null>(null);

  const handleSummarizeLead = async (leadId: string, message: string) => {
    setIsSummarizing(leadId);
    try {
      const result = await inquirySummaryForOwner({ message });
      toast({
        title: "AI Lead Insights",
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
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified {role.replace('_', ' ')} Account
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-black text-primary tracking-tighter">
              Account <span className="text-secondary">Portal</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4 bg-accent/30 p-2 rounded-2xl border border-accent">
            <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground px-2">Switch View</span>
            <div className="flex gap-1">
              {(['registered_user', 'owner', 'admin'] as const).map((r) => (
                <button 
                  key={r}
                  onClick={() => setRole(r)}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-black transition-all ${
                    role === r ? 'bg-primary text-white scale-105 shadow-lg' : 'bg-white text-muted-foreground hover:bg-white/80'
                  }`}
                >
                  {r[0].toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </header>

        <Tabs defaultValue="overview" className="space-y-10">
          <div className="flex items-center justify-between">
            <TabsList className="bg-white border border-accent p-1 h-14 rounded-2xl w-full md:w-auto overflow-x-auto overflow-y-hidden shadow-sm">
              <TabsTrigger value="overview" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Overview</TabsTrigger>
              {role === 'owner' && <TabsTrigger value="listings" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">My Listings</TabsTrigger>}
              {role === 'owner' && <TabsTrigger value="leads" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Incoming Leads</TabsTrigger>}
              {role === 'registered_user' && <TabsTrigger value="favorites" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Favorites</TabsTrigger>}
              {role === 'registered_user' && <TabsTrigger value="visits" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Visits</TabsTrigger>}
              {role === 'admin' && <TabsTrigger value="approvals" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Queue</TabsTrigger>}
            </TabsList>
            
            {role === 'owner' && (
              <Link href="/dashboard/create">
                <Button className="hidden md:flex rounded-2xl bg-secondary text-white font-black h-14 px-8 shadow-2xl shadow-secondary/10 gap-3 hover:scale-[1.02] active:scale-95 transition-all">
                  <Plus className="w-5 h-5" />
                  List Property
                </Button>
              </Link>
            )}
          </div>

          <TabsContent value="overview" className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {role === 'owner' ? (
                <>
                  <StatCard label="Live Listings" val="4" icon={Home} color="text-blue-500" />
                  <StatCard label="New Inquiries" val="28" icon={MessageSquare} color="text-purple-500" />
                  <StatCard label="Total Reach" val="12.4K" icon={Eye} color="text-green-500" />
                  <StatCard label="Success Rate" val="2.4%" icon={TrendingUp} color="text-orange-500" />
                </>
              ) : role === 'admin' ? (
                <>
                  <StatCard label="Global Listings" val="142" icon={Home} color="text-blue-500" />
                  <StatCard label="Approvals" val="8" icon={Clock} color="text-orange-500" />
                  <StatCard label="Verified Owners" val="24" icon={User} color="text-purple-500" />
                  <StatCard label="Active Users" val="850" icon={ShieldCheck} color="text-green-500" />
                </>
              ) : (
                <>
                  <StatCard label="Saved" val="12" icon={Heart} color="text-red-500" />
                  <StatCard label="Visits" val="3" icon={Calendar} color="text-blue-500" />
                  <StatCard label="Messages" val="5" icon={MessageSquare} color="text-purple-500" />
                  <StatCard label="Trust Score" val="94%" icon={ShieldCheck} color="text-green-500" />
                </>
              )}
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <Card className="rounded-[40px] border-accent shadow-xl shadow-primary/5 overflow-hidden bg-white">
                  <CardHeader className="bg-white border-b border-accent/50 p-10 flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-headline font-black text-primary">Recent Notifications</CardTitle>
                      <p className="text-sm text-muted-foreground font-medium mt-1">Real-time platform activity</p>
                    </div>
                    <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-secondary h-10 px-4 rounded-xl hover:bg-secondary/5">All History</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-accent/50">
                      {[1, 2, 3].map((_, i) => (
                        <div key={i} className="p-10 flex items-center justify-between hover:bg-accent/10 transition-colors group cursor-pointer">
                          <div className="flex items-center gap-8">
                            <div className="w-16 h-16 rounded-3xl bg-accent flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                              <MessageSquare className="w-7 h-7 text-secondary" />
                            </div>
                            <div>
                              <p className="text-lg font-black text-primary mb-1">New interest in Azure Heights</p>
                              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Inquiry from Sarah Parker • 45m ago</p>
                            </div>
                          </div>
                          <ChevronRight className="w-6 h-6 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-10">
                 <Card className="rounded-[40px] border-none shadow-2xl shadow-secondary/20 p-10 bg-gradient-to-br from-primary to-slate-800 text-white overflow-hidden relative">
                   <div className="relative z-10">
                     <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center mb-8">
                        <Sparkles className="w-6 h-6 text-secondary" />
                     </div>
                     <h3 className="text-2xl font-headline font-black mb-4">AI Market Insights</h3>
                     <p className="text-sm font-medium text-white/70 mb-10 leading-relaxed">Properties in Downtown are seeing a 15% increase in engagement. Consider updating your photos to stay competitive.</p>
                     <Button className="w-full rounded-2xl bg-secondary hover:bg-secondary/90 text-white font-black h-14 shadow-xl">Review Trends</Button>
                   </div>
                   <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl" />
                 </Card>

                 <Card className="rounded-[40px] border-accent shadow-sm p-10 flex flex-col items-center text-center bg-white">
                    <div className="w-24 h-24 rounded-[32px] bg-accent flex items-center justify-center mb-8 relative">
                      <User className="w-12 h-12 text-primary" />
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-500 border-4 border-white flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-headline font-black text-primary mb-1">Palm Group Realty</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em] mb-10">Corporate Partner</p>
                    <div className="grid grid-cols-2 gap-4 w-full">
                       <Button variant="outline" className="rounded-2xl h-14 border-accent font-black text-xs uppercase tracking-widest hover:bg-accent"><Settings className="w-4 h-4 mr-2" /> Config</Button>
                       <Button variant="outline" className="rounded-2xl h-14 border-accent font-black text-xs uppercase tracking-widest hover:bg-accent">Profile</Button>
                    </div>
                 </Card>
              </div>
            </div>
          </TabsContent>

          {role === 'owner' && (
            <TabsContent value="listings" className="animate-in fade-in duration-500">
              <div className="grid grid-cols-1 gap-6">
                {LISTINGS.map((listing) => (
                  <ListingManagerCard key={listing.id} listing={listing} />
                ))}
              </div>
            </TabsContent>
          )}

          {role === 'owner' && (
            <TabsContent value="leads" className="animate-in fade-in duration-500">
              <Card className="rounded-[40px] border-accent overflow-hidden shadow-sm bg-white">
                 <div className="p-10 border-b border-accent bg-accent/10 flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-headline font-black text-primary">Potential Buyers</h3>
                      <p className="text-sm text-muted-foreground font-medium">Manage and respond to property inquiries</p>
                    </div>
                    <Badge className="bg-primary text-white px-4 h-8 font-black">12 NEW</Badge>
                 </div>
                 <div className="divide-y divide-accent/50">
                    {[
                      { id: 'lead1', name: 'Alice Smith', property: 'Azure Penthouse', status: 'new', date: 'Oct 12', msg: "I'm looking for a place with a high floor and skyline views. Is the price negotiable?" },
                      { id: 'lead2', name: 'Bob Johnson', property: 'Oceanfront Villa', status: 'contacted', date: 'Oct 10', msg: "Hi, I'd like to see the property this weekend if possible." },
                    ].map((lead, i) => (
                      <div key={i} className="p-10 flex flex-col md:flex-row md:items-center justify-between gap-8 hover:bg-accent/10 transition-colors">
                        <div className="flex items-center gap-8 flex-1">
                          <div className="w-16 h-16 rounded-3xl bg-primary text-white flex items-center justify-center font-black text-xl shadow-lg shadow-primary/20">
                            {lead.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="text-xl font-headline font-black text-primary mb-1">{lead.name}</h4>
                            <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mb-2">Interested in {lead.property}</p>
                            <p className="text-sm text-muted-foreground line-clamp-1 italic">"{lead.msg}"</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6">
                           <Button 
                             onClick={() => handleSummarizeLead(lead.id, lead.msg)}
                             disabled={isSummarizing === lead.id}
                             variant="outline" 
                             className="rounded-2xl h-14 px-6 font-black text-xs uppercase tracking-widest border-accent gap-2"
                           >
                             {isSummarizing === lead.id ? <Clock className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-secondary" />}
                             AI Summary
                           </Button>
                           <Badge className={`uppercase text-[10px] font-black h-8 px-4 border-none shadow-sm ${
                             lead.status === 'new' ? 'bg-secondary text-white' : 'bg-blue-100 text-blue-600'
                           }`}>
                             {lead.status}
                           </Badge>
                           <Button className="rounded-2xl h-14 px-8 font-black bg-primary hover:opacity-95 text-white">Respond</Button>
                        </div>
                      </div>
                    ))}
                 </div>
              </Card>
            </TabsContent>
          )}

          {role === 'admin' && (
            <TabsContent value="approvals" className="animate-in fade-in duration-500">
               <div className="grid grid-cols-1 gap-8">
                  {[1, 2].map((_, i) => (
                    <Card key={i} className="rounded-[40px] border-accent overflow-hidden shadow-xl shadow-primary/5 flex flex-col md:flex-row bg-white hover:border-secondary/20 transition-all group">
                      <div className="w-full md:w-80 h-64 relative overflow-hidden shrink-0">
                        <Image src={`https://picsum.photos/seed/adm${i}/600/400`} alt="Pending" fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <Badge className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-primary font-black uppercase tracking-widest text-[9px]">Submission #{4020 + i}</Badge>
                      </div>
                      <div className="flex-1 p-10 flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-6">
                           <div>
                             <h4 className="text-2xl font-headline font-black text-primary mb-2">Modern Loft in Downtown</h4>
                             <p className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                               <User className="w-4 h-4" /> Submitted by Alex Rivera
                             </p>
                           </div>
                           <Badge className="bg-orange-100 text-orange-600 border-none h-8 px-4 uppercase text-[10px] font-black shadow-sm">Review Needed</Badge>
                        </div>
                        <div className="flex gap-4 mb-10">
                           <div className="px-6 py-3 bg-accent rounded-2xl text-xs font-black text-primary">$1,200/mo</div>
                           <div className="px-6 py-3 bg-accent rounded-2xl text-xs font-black text-primary">Studio • 45m²</div>
                        </div>
                        <div className="flex flex-wrap gap-4 pt-8 border-t border-accent/50">
                           <Button 
                             onClick={() => toast({ title: "Approved", description: "Listing is now live." })}
                             className="rounded-2xl bg-green-500 hover:bg-green-600 text-white font-black px-10 h-14 gap-3 shadow-lg shadow-green-500/10"
                           >
                             <CheckCircle2 className="w-5 h-5" /> Approve
                           </Button>
                           <Button variant="outline" className="rounded-2xl border-accent text-destructive hover:bg-destructive/5 font-black px-8 h-14 gap-2">
                             <XCircle className="w-5 h-5" /> Reject
                           </Button>
                           <Button variant="ghost" className="rounded-2xl font-black px-8 h-14 hover:bg-accent">Preview Listing</Button>
                        </div>
                      </div>
                    </Card>
                  ))}
               </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
      <MobileNav />
    </div>
  );
}

function StatCard({ label, val, icon: Icon, color }: any) {
  return (
    <Card className="rounded-[40px] border-accent shadow-xl shadow-primary/5 p-10 bg-white group hover:border-secondary/20 transition-all hover:-translate-y-1">
      <div className={`w-16 h-16 rounded-3xl bg-accent flex items-center justify-center mb-8 transition-transform group-hover:scale-110 shadow-sm ${color}`}>
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-4xl font-headline font-black text-primary mb-2 tracking-tighter">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em]">{label}</p>
    </Card>
  );
}

function ListingManagerCard({ listing, isCompact }: { listing: any, isCompact?: boolean }) {
  return (
    <div className={`bg-white rounded-[40px] border border-accent overflow-hidden shadow-xl shadow-primary/5 flex flex-col ${isCompact ? '' : 'md:flex-row'} group hover:border-secondary/20 transition-all hover:shadow-2xl hover:shadow-primary/10`}>
      <div className={`${isCompact ? 'w-full aspect-[16/9]' : 'w-full md:w-80'} relative shrink-0 overflow-hidden`}>
        <Image src={listing.images[0]} alt={listing.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <Badge className="absolute top-6 left-6 bg-white/90 backdrop-blur-md text-primary font-black uppercase tracking-widest text-[9px] h-7 px-3 border-none">
          {listing.type}
        </Badge>
      </div>
      <div className="flex-1 p-10 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-6">
          <div className="min-w-0">
            <h4 className="text-2xl font-headline font-black text-primary truncate mb-2 group-hover:text-secondary transition-colors">{listing.title}</h4>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.1em] flex items-center gap-2">
              <span className="text-primary font-black text-lg">${listing.price.toLocaleString()}</span>
              <span className="text-accent-foreground/20">/</span>
              {listing.bedrooms} BR • {listing.surface} m²
            </p>
          </div>
          {!isCompact && (
            <Badge className={`uppercase text-[10px] font-black h-8 px-4 border-none shadow-sm ${
              listing.status === 'published' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
            }`}>
              {listing.status}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center justify-between pt-10 border-t border-accent/50">
           <div className="flex gap-8">
              <div className="text-left">
                 <p className="text-xl font-black text-primary">{listing.views || 0}</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">Page Views</p>
              </div>
              <div className="text-left">
                 <p className="text-xl font-black text-primary">8</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-black tracking-widest">Leads</p>
              </div>
           </div>
           <div className="flex gap-4">
              <Link href={`/listings/${listing.id}`}>
                <Button variant="outline" className="rounded-2xl h-14 px-8 font-black text-xs uppercase tracking-widest border-accent hover:bg-accent">View</Button>
              </Link>
              <Button className="rounded-2xl h-14 px-10 font-black bg-secondary hover:opacity-95 text-white shadow-xl shadow-secondary/10">Edit</Button>
              <Button variant="ghost" size="icon" className="rounded-2xl h-14 w-14 text-muted-foreground hover:bg-accent">
                <MoreVertical className="w-5 h-5" />
              </Button>
           </div>
        </div>
      </div>
    </div>
  );
}
