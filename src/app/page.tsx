"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { 
  Smartphone, 
  ShieldCheck, 
  Loader2, 
  User, 
  Home, 
  ShieldAlert,
  ChevronRight,
  ArrowLeft,
  Command
} from 'lucide-react';
import { cn } from '@/lib/utils';

type AuthRole = 'visitor' | 'owner' | 'admin';

export default function LoginGateway() {
  const [role, setRole] = useState<AuthRole | null>(null);
  const [step, setStep] = useState<'role' | 'phone' | 'otp'>('role');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRoleSelect = (selectedRole: AuthRole) => {
    setRole(selectedRole);
    setStep('phone');
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
      toast({ title: "Secure Access", description: `OTP generated for ${phone}` });
    }, 1000);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      toast({ title: "Verified", description: `Welcome to the ${role} portal.` });
      
      switch(role) {
        case 'visitor': router.push('/listings'); break;
        case 'owner': router.push('/dashboard'); break;
        case 'admin': router.push('/admin'); break;
        default: router.push('/listings');
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFDFD] p-4">
      <div className="w-full max-w-[480px] space-y-12">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-primary text-white rounded-2xl flex items-center justify-center shadow-xl shadow-primary/20">
            <Command className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-headline font-black text-primary">NexKey <span className="text-secondary">OS</span></h1>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-2">Professional Real Estate Gateway</p>
          </div>
        </div>

        <div className="bg-white border border-border/60 p-10 md:p-12 rounded-[3rem] shadow-[0_40px_100px_rgba(0,0,0,0.06)]">
          {step === 'role' && (
            <div className="space-y-10">
              <div className="text-center">
                <h2 className="text-2xl font-headline font-bold text-primary">Identity Gateway</h2>
                <p className="text-sm text-muted-foreground mt-2">Select your access level to continue</p>
              </div>
              <div className="space-y-4">
                <RoleCard 
                  icon={User} 
                  title="Visitor / Buyer" 
                  desc="Search premium units & save favorites"
                  onClick={() => handleRoleSelect('visitor')}
                />
                <RoleCard 
                  icon={Home} 
                  title="Property Owner" 
                  desc="Manage inventory & track leads"
                  onClick={() => handleRoleSelect('owner')}
                />
                <RoleCard 
                  icon={ShieldAlert} 
                  title="Administrator" 
                  desc="System governance & approvals"
                  onClick={() => handleRoleSelect('admin')}
                />
              </div>
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button type="button" onClick={() => setStep('role')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4" /> Change Role
              </button>
              <div className="text-center">
                <h2 className="text-2xl font-headline font-bold text-primary">Secure Access</h2>
                <p className="text-sm text-muted-foreground mt-2">Enter your phone for {role} verification</p>
              </div>
              <div className="space-y-4">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary ml-1">Phone Number</Label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">+216</span>
                  <Input 
                    type="tel" 
                    placeholder="00 000 000" 
                    className="h-16 rounded-2xl pl-16 font-bold text-lg bg-accent/30 border-none focus-visible:ring-secondary/20"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button disabled={isLoading} className="w-full h-16 rounded-2xl bg-primary text-white font-black text-lg gap-2 shadow-xl shadow-primary/10">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Request Token"}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerify} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button type="button" onClick={() => setStep('phone')} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-4 h-4" /> Change Number
              </button>
              <div className="text-center">
                <h2 className="text-2xl font-headline font-bold text-primary">Authorization</h2>
                <p className="text-sm text-muted-foreground mt-2">Code sent to {phone}</p>
              </div>
              <div className="space-y-4 text-center">
                <Label className="text-[10px] font-black uppercase tracking-widest text-primary">6-Digit Verification Code</Label>
                <Input 
                  type="text" 
                  maxLength={6}
                  placeholder="000000" 
                  className="h-24 rounded-3xl text-center text-4xl font-black tracking-[0.5em] bg-accent/30 border-none focus-visible:ring-secondary/20"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              <Button disabled={isLoading} className="w-full h-16 rounded-2xl bg-secondary text-white font-black text-lg shadow-xl shadow-secondary/10">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Confirm & Enter"}
              </Button>
            </form>
          )}
        </div>
        
        <div className="text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.5em] text-muted-foreground/40">Secure Enterprise Environment v2.0</p>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, desc, onClick }: any) {
  return (
    <button onClick={onClick} className="w-full group flex items-center gap-6 p-6 rounded-3xl border border-border/60 bg-white hover:border-secondary hover:bg-secondary/5 transition-all text-left">
      <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <h3 className="font-bold text-primary group-hover:text-secondary transition-colors">{title}</h3>
        <p className="text-xs text-muted-foreground font-medium">{desc}</p>
      </div>
      <ChevronRight className="w-5 h-5 ml-auto text-muted-foreground/30 group-hover:text-secondary group-hover:translate-x-1 transition-all" />
    </button>
  );
}
