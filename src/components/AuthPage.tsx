import React, { useState } from 'react';
import { ArrowRight, Phone, KeyRound, User, Loader2 } from 'lucide-react';

interface Props {
  onLogin: (user: { name: string; email: string; phone: string }) => void;
}

export function AuthPage({ onLogin }: Props) {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [isLoading, setIsLoading] = useState(false);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || (!isLogin && !name)) return;
    
    setIsLoading(true);
    // Simulate API call to send OTP
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;

    setIsLoading(true);
    // Simulate API call to verify OTP
    setTimeout(() => {
      setIsLoading(false);
      onLogin({
        name: isLogin ? 'User' : name,
        email: `${phone}@vogueai.com`, // Mock email for compatibility
        phone
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen flex bg-[#fcfcfc]">
      {/* Left side - Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img 
          src="https://loremflickr.com/1200/1600/fashion,editorial?lock=999" 
          alt="Fashion Editorial" 
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 flex flex-col justify-between p-12 text-white">
          <h1 className="text-4xl font-serif italic tracking-tighter">VogueAI.</h1>
          <div>
            <h2 className="text-5xl font-serif italic mb-4">Curate your<br/>signature style.</h2>
            <p className="text-lg font-light text-white/80 max-w-md">
              Join our exclusive community and get personalized, AI-driven fashion recommendations tailored to your unique taste.
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-12 text-center">
            <h1 className="text-4xl font-serif italic tracking-tighter text-stone-900">VogueAI.</h1>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-serif text-stone-900 mb-2">
              {step === 'otp' ? 'Verify your number' : (isLogin ? 'Welcome back' : 'Create an account')}
            </h2>
            <p className="text-stone-500">
              {step === 'otp' 
                ? `We've sent a code to ${phone}` 
                : (isLogin 
                  ? 'Enter your phone number to access your personalized collection.' 
                  : 'Sign up to discover your next signature look.')}
            </p>
          </div>

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-6">
              {!isLogin && (
                <div>
                  <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-stone-400" />
                    </div>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="block w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:ring-1 focus:ring-stone-900 focus:border-stone-900 transition-colors outline-none"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">Phone Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-stone-400" />
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:ring-1 focus:ring-stone-900 focus:border-stone-900 transition-colors outline-none"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-stone-900 hover:bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Send OTP
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-stone-400 uppercase tracking-wider mb-2">One-Time Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <KeyRound className="h-5 w-5 text-stone-400" />
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="block w-full pl-11 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:ring-1 focus:ring-stone-900 focus:border-stone-900 transition-colors outline-none tracking-widest"
                    placeholder="123456"
                  />
                </div>
                <p className="text-xs text-stone-500 mt-2">Enter any 6-digit code for this demo.</p>
              </div>

              <button
                type="submit"
                disabled={isLoading || otp.length < 4}
                className="w-full bg-stone-900 hover:bg-black text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    Verify & Login
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setStep('phone')}
                  className="text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors"
                >
                  Change phone number
                </button>
              </div>
            </form>
          )}

          {step === 'phone' && (
            <div className="mt-8 text-center">
              <p className="text-sm text-stone-500">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="font-medium text-stone-900 hover:underline transition-all"
                >
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
