
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { 
  Loader2, 
  ChevronRight,
  ArrowLeft,
  Command,
  UserCircle,
  Building2,
  Lock
} from 'lucide-react';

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
      <div className="w-full max-w-[520px] flex flex-col items-center space-y-12">
        
        {/* Logo Section - Matching Reference */}
        <div className="flex flex-col items-center text-center space-y-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="w-20 h-20 bg-[#0F172A] text-white rounded-[1.5rem] flex items-center justify-center shadow-[0_20px_40px_rgba(15,23,42,0.12)]">
            <Command className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h1 className="text-5xl font-headline font-bold text-[#0F172A] tracking-tight">NexKey</h1>
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-slate-400">Premium Real Estate Gateway</p>
          </div>
        </div>

        {/* Main Portal Card - Matching Reference 3.5rem Radius */}
        <div className="w-full bg-white border border-slate-100 p-12 sm:p-16 rounded-[4rem] shadow-[0_60px_100px_rgba(0,0,0,0.02)] transition-all animate-in zoom-in-95 duration-700">
          
          {step === 'role' && (
            <div className="space-y-14">
              <div className="text-center space-y-3">
                <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">Select Access Level</h2>
                <p className="text-base text-slate-400 font-medium">Choose how you want to enter the platform</p>
              </div>
              
              <div className="space-y-5">
                <RoleCard 
                  icon={UserCircle} 
                  title="Visitor / Buyer" 
                  desc="BROWSE VERIFIED LISTINGS"
                  onClick={() => handleRoleSelect('visitor')}
                />
                <RoleCard 
                  icon={Building2} 
                  title="Property Owner" 
                  desc="MANAGE YOUR PROPERTY PORTFOLIO"
                  onClick={() => handleRoleSelect('owner')}
                />
                <RoleCard 
                  icon={Lock} 
                  title="Administrator" 
                  desc="SYSTEM GOVERNANCE & APPROVALS"
                  onClick={() => handleRoleSelect('admin')}
                />
              </div>
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button 
                type="button" 
                onClick={() => setStep('role')} 
                className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#0F172A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Selection
              </button>
              
              <div className="text-center space-y-3">
                <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">Verification</h2>
                <p className="text-base text-slate-400 font-medium">Enter your credentials for {role} access</p>
              </div>
              
              <div className="space-y-6">
                <Label className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#0F172A] ml-2">Phone Number</Label>
                <div className="relative">
                  <span className="absolute left-8 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-lg">+216</span>
                  <Input 
                    type="tel" 
                    placeholder="00 000 000" 
                    className="h-20 rounded-[2rem] pl-20 font-bold text-xl bg-slate-50 border-none focus-visible:ring-4 focus-visible:ring-[#0F172A]/5 transition-all"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <Button disabled={isLoading} className="w-full h-20 rounded-[2rem] bg-[#0F172A] text-white font-bold text-lg gap-4 shadow-[0_25px_50px_rgba(15,23,42,0.15)] hover:shadow-2xl hover:scale-[1.01] active:scale-95 transition-all">
                {isLoading ? <Loader2 className="w-7 h-7 animate-spin" /> : "Request Secure Access"}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerify} className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button 
                type="button" 
                onClick={() => setStep('phone')} 
                className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#0F172A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Change Number
              </button>
              
              <div className="text-center space-y-3">
                <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">Confirm Identity</h2>
                <p className="text-base text-slate-400 font-medium">Enter the secure code sent to your device</p>
              </div>
              
              <div className="space-y-6 text-center">
                <Label className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#0F172A]">Secure Access Pin</Label>
                <Input 
                  type="text" 
                  maxLength={6}
                  placeholder="000000" 
                  className="h-28 rounded-[2.5rem] text-center text-6xl font-bold tracking-[0.4em] bg-slate-50 border-none focus-visible:ring-4 focus-visible:ring-secondary/5 transition-all"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              
              <Button disabled={isLoading} className="w-full h-20 rounded-[2.5rem] bg-secondary text-white font-bold text-lg shadow-[0_30px_60px_rgba(var(--secondary),0.25)] hover:shadow-2xl hover:scale-[1.01] active:scale-95 transition-all">
                {isLoading ? <Loader2 className="w-7 h-7 animate-spin" /> : "Authorize & Enter"}
              </Button>
            </form>
          )}
        </div>
        
        {/* Footer Branding - Matching Reference */}
        <div className="text-center pb-10 opacity-30">
          <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate-500">Secure Enterprise Portal • v2.0</p>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, desc, onClick }: any) {
  return (
    <button 
      onClick={onClick} 
      className="w-full group flex items-center gap-8 p-7 rounded-[2.5rem] border border-slate-50 bg-white hover:border-slate-100 hover:bg-slate-50/40 hover:shadow-[0_20px_40px_rgba(0,0,0,0.02)] transition-all text-left"
    >
      <div className="w-16 h-16 rounded-[1.5rem] bg-slate-50 border border-slate-100/50 flex items-center justify-center shrink-0 group-hover:bg-[#0F172A] group-hover:text-white transition-all duration-300 shadow-sm">
        <Icon className="w-7 h-7 stroke-[1.5]" />
      </div>
      <div className="flex-1 space-y-1">
        <h3 className="font-bold text-[#0F172A] text-xl transition-colors">{title}</h3>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.15em]">{desc}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-[#0F172A] group-hover:translate-x-1.5 transition-all" />
    </button>
  );
}
