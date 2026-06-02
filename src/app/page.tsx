
"use client";

import { useState } from 'react';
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
      toast({ title: "Secure Access", description: `Verification code sent to ${phone}` });
    }, 1000);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      toast({ title: "Success", description: `Authorized as ${role}` });
      
      switch(role) {
        case 'visitor': router.push('/listings'); break;
        case 'owner': router.push('/dashboard'); break;
        case 'admin': router.push('/admin'); break;
        default: router.push('/listings');
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFDFD] p-6">
      <div className="w-full max-w-[440px] flex flex-col items-center space-y-12">
        {/* Logo Section */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-[#0F172A] text-white rounded-[1.25rem] flex items-center justify-center shadow-xl">
            <Command className="w-9 h-9" />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-headline font-bold text-[#0F172A] tracking-tight">NexKey</h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted-foreground/60">Premium Real Estate Gateway</p>
          </div>
        </div>

        {/* Main Portal Card */}
        <div className="w-full bg-white border border-slate-100 p-12 rounded-[3.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.03)] transition-all">
          {step === 'role' && (
            <div className="space-y-10">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">Select Access Level</h2>
                <p className="text-sm text-muted-foreground/80 font-medium">Choose how you want to enter the platform</p>
              </div>
              <div className="space-y-4">
                <RoleCard 
                  icon={User} 
                  title="Visitor / Buyer" 
                  desc="BROWSE VERIFIED LISTINGS"
                  onClick={() => handleRoleSelect('visitor')}
                />
                <RoleCard 
                  icon={Home} 
                  title="Property Owner" 
                  desc="MANAGE YOUR PROPERTY PORTFOLIO"
                  onClick={() => handleRoleSelect('owner')}
                />
                <RoleCard 
                  icon={ShieldAlert} 
                  title="Administrator" 
                  desc="SYSTEM GOVERNANCE & APPROVALS"
                  onClick={() => handleRoleSelect('admin')}
                />
              </div>
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button type="button" onClick={() => setStep('role')} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">Verification</h2>
                <p className="text-sm text-muted-foreground/80 font-medium">Enter your phone number for {role} access</p>
              </div>
              <div className="space-y-4">
                <Label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary ml-1">Phone Number</Label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">+216</span>
                  <Input 
                    type="tel" 
                    placeholder="00 000 000" 
                    className="h-16 rounded-[1.25rem] pl-16 font-bold text-lg bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-secondary/20"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button disabled={isLoading} className="w-full h-16 rounded-[1.25rem] bg-[#0F172A] text-white font-bold text-md gap-3 shadow-lg hover:shadow-xl transition-all">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Request Access"}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerify} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button type="button" onClick={() => setStep('phone')} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">Confirm Access</h2>
                <p className="text-sm text-muted-foreground/80 font-medium">Enter the 6-digit code sent to your device</p>
              </div>
              <div className="space-y-4 text-center">
                <Label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">Verification Code</Label>
                <Input 
                  type="text" 
                  maxLength={6}
                  placeholder="000000" 
                  className="h-24 rounded-[1.5rem] text-center text-4xl font-bold tracking-[0.25em] bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-secondary/20"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              <Button disabled={isLoading} className="w-full h-16 rounded-[1.25rem] bg-secondary text-white font-bold text-md shadow-lg shadow-secondary/10">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Confirm Identity"}
              </Button>
            </form>
          )}
        </div>
        
        {/* Footer Branding */}
        <div className="text-center pt-8">
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-muted-foreground/30">Secure Enterprise Portal • v2.0</p>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, desc, onClick }: any) {
  return (
    <button onClick={onClick} className="w-full group flex items-center gap-5 p-6 rounded-[2rem] border border-slate-100 bg-white hover:border-secondary/20 hover:bg-slate-50/50 transition-all text-left shadow-sm">
      <div className="w-14 h-14 rounded-[1.25rem] bg-slate-50 border border-slate-100/50 flex items-center justify-center shrink-0 group-hover:bg-[#0F172A] group-hover:text-white transition-all">
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex-1 space-y-0.5">
        <h3 className="font-bold text-[#0F172A] group-hover:text-secondary transition-colors text-base">{title}</h3>
        <p className="text-[9px] text-muted-foreground font-black uppercase tracking-[0.1em]">{desc}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-secondary group-hover:translate-x-1 transition-all" />
    </button>
  );
}
