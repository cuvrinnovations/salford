'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, Loader2 } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@salfordcooperative.com');
  const [password, setPassword] = useState('Salford@2026!');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      router.push('/admin');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center px-4 relative overflow-hidden selection:bg-[#ff264a] selection:text-white">
      {/* Background Decorative Grids */}
      <div className="absolute inset-0 bg-[radial-gradient(#1a1a1a_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />
      <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#ff264a]/50 to-transparent" />

      <div className="relative z-10 w-full max-w-md">
        {/* Header Branding */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative w-16 h-16 rounded-full border border-white/20 p-2 bg-[#121212] flex items-center justify-center shadow-lg shadow-black">
              <Image
                src="/assets/salford_logo_official_seal.png"
                alt="Salford Crest"
                width={48}
                height={48}
                className="object-contain"
              />
            </div>
          </div>
          <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#ff264a] border border-[#ff264a]/40 px-3 py-1 bg-black inline-block mb-3">
            MSCS / CR / 1691 / 2026 &bull; GOVT OF INDIA
          </span>
          <h1 className="font-montserrat text-2xl font-black uppercase tracking-tight text-white">
            Salford CMS Portal
          </h1>
          <p className="font-raleway text-neutral-400 text-xs mt-1">
            Executive Content & Infrastructure Management System
          </p>
        </div>

        {/* Login Card */}
        <div className="border border-white/10 bg-[#121212]/90 backdrop-blur-md p-8 relative">
          {/* Corner brackets */}
          <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-[#ff264a]" />
          <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-[#ff264a]" />
          <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-[#ff264a]" />
          <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-[#ff264a]" />

          {error && (
            <div className="mb-6 p-3 bg-red-950/40 border border-red-500/50 flex items-center gap-3 text-red-200 text-xs font-raleway">
              <AlertCircle size={16} className="text-[#ff264a] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[11px] font-montserrat uppercase tracking-wider text-neutral-300 font-bold mb-2">
                Administrator Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                  <Mail size={16} />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="admin@salfordcooperative.com"
                  className="w-full bg-black/60 border border-white/15 pl-10 pr-3 py-2.5 text-white text-sm font-raleway focus:outline-none focus:border-[#ff264a] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-montserrat uppercase tracking-wider text-neutral-300 font-bold mb-2">
                Secret Access Key / Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-500">
                  <Lock size={16} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••••••"
                  className="w-full bg-black/60 border border-white/15 pl-10 pr-3 py-2.5 text-white text-sm font-raleway focus:outline-none focus:border-[#ff264a] transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#ff264a] hover:bg-[#d61b3c] text-white font-montserrat font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Authenticate Session</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Quick Notice */}
          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <div className="flex items-center justify-center gap-2 text-neutral-500 text-[11px] font-raleway">
              <ShieldCheck size={14} className="text-[#ff264a]" />
              <span>Encrypted Session • MSCS Act 2002 Compliant</span>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-neutral-500 hover:text-white text-xs font-montserrat uppercase tracking-wider transition-colors inline-flex items-center gap-1"
          >
            &larr; Return to Public Website
          </a>
        </div>
      </div>
    </div>
  );
}
