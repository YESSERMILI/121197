
"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useRouter } from 'next/navigation';
import { toast } from '@/hooks/use-toast';
import { Smartphone, ShieldCheck, Loader2 } from 'lucide-react';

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
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="w-full max-w-md glass-card p-10 rounded-[32px] border-white/10 shadow-2xl">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              {step === 'phone' ? (
                <Smartphone className="w-8 h-8 text-primary" />
              ) : (
                <ShieldCheck className="w-8 h-8 text-accent" />
              )}
            </div>
            <h1 className="text-3xl font-headline font-bold text-white mb-2">
              {step === 'phone' ? 'Welcome to NexKey' : 'Verify Identity'}
            </h1>
            <p className="text-muted-foreground">
              {step === 'phone' 
                ? 'Sign in with your phone number to access luxury properties.' 
                : `Enter the 6-digit code sent to ${phone}`}
            </p>
          </div>

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-white">Phone Number</Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">+1</span>
                  <Input 
                    type="tel" 
                    placeholder=" (555) 000-0000" 
                    className="bg-white/5 border-white/10 h-14 pl-10 rounded-xl text-lg"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                  />
                </div>
              </div>
              <Button className="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-lg" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Continue'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-white">Verification Code</Label>
                <Input 
                  type="text" 
                  maxLength={6}
                  placeholder="000000" 
                  className="bg-white/5 border-white/10 h-14 rounded-xl text-center text-2xl tracking-[1rem] font-bold"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                />
              </div>
              <Button className="w-full h-14 rounded-xl bg-accent hover:bg-accent/80 text-background font-bold text-lg" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Sign In'}
              </Button>
              <button 
                type="button"
                onClick={() => setStep('phone')} 
                className="w-full text-sm text-muted-foreground hover:text-white transition-colors"
              >
                Use a different number
              </button>
            </form>
          )}

          <div className="mt-10 pt-10 border-t border-white/5 text-center">
            <p className="text-xs text-muted-foreground">
              By continuing, you agree to NexKey's <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
