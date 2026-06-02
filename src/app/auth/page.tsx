"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';
import { Smartphone, ShieldCheck, Loader2, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function AuthPage() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setIsLoading(true);
    // Mocking OTP send
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
      toast({ title: "OTP Sent", description: "Check your messages for the verification code." });
    }, 1500);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setIsLoading(true);
    // Mocking verification
    setTimeout(() => {
      setIsLoading(false);
      toast({ title: "Authenticated", description: "Welcome back to NexKey." });
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="w-full max-w-md bg-white p-8 md:p-12 rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-border/50">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
              {step === 'phone' ? (
                <Smartphone className="w-8 h-8 text-secondary" />
              ) : (
                <ShieldCheck className="w-8 h-8 text-green-500" />
              )}
            </div>
            <h1 className="text-3xl font-headline font-bold text-primary mb-3">
              {step === 'phone' ? 'Welcome Back' : 'Verify Security Code'}
            </h1>
            <p className="text-muted-foreground font-medium text-sm leading-relaxed px-4">
              {step === 'phone' 
                ? 'Sign in with your phone number to access saved properties and dashboard.' 
                : `We've sent a 6-digit code to ${phone}. Please enter it below.`}
            </p>
          </div>

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-primary uppercase tracking-widest ml-1">Phone Number</Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-bold text-lg">+1</span>
                  <Input 
                    type="tel" 
                    placeholder=" (555) 000-0000" 
                    className="bg-accent/50 border-none h-14 pl-12 rounded-2xl text-lg font-bold focus-visible:ring-1 focus-visible:ring-secondary/20"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button className="w-full h-14 rounded-2xl bg-primary text-white font-bold text-lg hover:opacity-90 transition-opacity" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Continue'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-primary uppercase tracking-widest ml-1">Verification Code</Label>
                <Input 
                  type="text" 
                  maxLength={6}
                  placeholder="000 000" 
                  className="bg-accent/50 border-none h-16 rounded-2xl text-center text-3xl tracking-[0.5rem] font-bold focus-visible:ring-1 focus-visible:ring-secondary/20"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              <Button className="w-full h-14 rounded-2xl bg-secondary text-white font-bold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-secondary/10" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Continue'}
              </Button>
              <button 
                type="button"
                onClick={() => setStep('phone')} 
                className="w-full text-xs font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest flex items-center justify-center gap-1"
              >
                <ChevronLeft className="w-3 h-3" /> Use different number
              </button>
            </form>
          )}

          <div className="mt-12 pt-10 border-t border-accent text-center">
            <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
              Secured by NexKey Identity Service
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}