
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
    <div className="h-screen w-screen overflow-hidden flex flex-col items-center justify-center bg-[#FDFDFD] p-6 select-none">
      <div className="w-full max-w-[520px] flex flex-col items-center space-y-8">
        
        {/* Branding Assembly */}
        <div className="flex flex-col items-center text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          <div className="w-20 h-20 bg-[#0F172A] text-white rounded-[1.5rem] flex items-center justify-center shadow-[0_30px_60px_rgba(15,23,42,0.2)]">
            <Command className="w-10 h-10" />
          </div>
          <div className="space-y-1">
            <h1 className="text-5xl font-headline font-bold text-[#0F172A] tracking-tighter">NexKey</h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.5em] text-slate-400">Premium Real Estate Gateway</p>
          </div>
        </div>

        {/* Main Portal Card */}
        <div className="w-full bg-white border border-slate-50 p-12 rounded-[4rem] shadow-[0_60px_100px_rgba(0,0,0,0.03)] transition-all animate-in zoom-in-95 duration-1000">
          
          {step === 'role' && (
            <div className="space-y-6">
              <div className="text-center space-y-2 mb-4">
                <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">Access Level</h2>
                <p className="text-sm text-slate-400 font-medium">Choose your platform entry mode</p>
              </div>
              
              <div className="space-y-3">
                <RoleCard 
                  icon={UserCircle} 
                  title="Visitor / Buyer" 
                  desc="BROWSE VERIFIED LISTINGS"
                  onClick={() => handleRoleSelect('visitor')}
                />
                <RoleCard 
                  icon={Building2} 
                  title="Property Owner" 
                  desc="MANAGE PROPERTY PORTFOLIO"
                  onClick={() => handleRoleSelect('owner')}
                />
                <RoleCard 
                  icon={Lock} 
                  title="Administrator" 
                  desc="GOVERNANCE & APPROVALS"
                  onClick={() => handleRoleSelect('admin')}
                />
              </div>
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button 
                type="button" 
                onClick={() => setStep('role')} 
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 hover:text-[#0F172A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to roles
              </button>
              
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">Security Check</h2>
                <p className="text-sm text-slate-400 font-medium">Authentication for {role} status</p>
              </div>
              
              <div className="space-y-4">
                <Label className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#0F172A] ml-4">Phone Number</Label>
                <div className="flex items-center gap-3">
                  <div className="h-20 px-8 flex items-center bg-slate-50 rounded-[1.75rem] border-none shrink-0">
                    <span className="font-bold text-[#0F172A] text-xl">+216</span>
                  </div>
                  <div className="flex-1 h-20 bg-slate-50 rounded-[1.75rem] border-none focus-within:bg-white focus-within:shadow-sm transition-all flex items-center px-8 overflow-hidden">
                    <Input 
                      type="tel" 
                      placeholder="00 000 000" 
                      className="h-full w-full border-none font-bold text-xl p-0 text-[#0F172A] placeholder:text-slate-300 bg-transparent"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
              
              <Button disabled={isLoading} className="w-full h-20 rounded-[2rem] bg-[#0F172A] text-white font-bold text-xl gap-4 shadow-[0_20px_40px_rgba(15,23,42,0.15)] hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all">
                {isLoading ? <Loader2 className="w-8 h-8 animate-spin" /> : "Request Access Code"}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerify} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button 
                type="button" 
                onClick={() => setStep('phone')} 
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 hover:text-[#0F172A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Change phone
              </button>
              
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-[#0F172A] tracking-tight">Verify Identity</h2>
                <p className="text-sm text-slate-400 font-medium">Enter the 6-digit pin from your SMS</p>
              </div>
              
              <div className="space-y-4 text-center">
                <Label className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#0F172A]">Verification PIN</Label>
                <div className="h-24 rounded-[2rem] flex items-center bg-slate-50 border-none px-8 overflow-hidden">
                  <Input 
                    type="text" 
                    maxLength={6}
                    placeholder="000 000" 
                    className="h-full w-full text-center text-4xl font-bold tracking-[0.5em] bg-transparent border-none text-[#0F172A] p-0"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    autoFocus
                    required
                  />
                </div>
              </div>
              
              <Button disabled={isLoading} className="w-full h-20 rounded-[2rem] bg-secondary text-white font-bold text-xl shadow-[0_20px_40px_rgba(59,130,246,0.15)] hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all">
                {isLoading ? <Loader2 className="w-8 h-8 animate-spin" /> : "Complete Authorization"}
              </Button>
            </form>
          )}
        </div>
        
        {/* Footer Branding */}
        <div className="text-center pb-2 opacity-30">
          <p className="text-[10px] font-bold uppercase tracking-[0.6em] text-slate-500">Secure Enterprise Portal • v2.0</p>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, desc, onClick }: any) {
  return (
    <button 
      onClick={onClick} 
      className="w-full group flex items-center gap-6 p-6 rounded-[2.5rem] bg-white border border-slate-50 hover:border-slate-100 hover:shadow-2xl hover:shadow-slate-200/20 transition-all text-left"
    >
      <div className="w-16 h-16 rounded-[1.25rem] bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:bg-[#0F172A] group-hover:text-white transition-all duration-500">
        <Icon className="w-7 h-7 stroke-[1.5]" />
      </div>
      <div className="flex-1 space-y-1">
        <h3 className="font-bold text-[#0F172A] text-xl tracking-tight transition-colors">{title}</h3>
        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.3em]">{desc}</p>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-[#0F172A] group-hover:translate-x-1 transition-all" />
    </button>
  );
}
