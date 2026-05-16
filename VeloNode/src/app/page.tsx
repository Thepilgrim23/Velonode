import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Cpu, ShieldCheck } from 'lucide-react';
import HeroSection from '@/components/landing/HeroSection';
import FeatureGrid from '@/components/landing/FeatureGrid';
import GlassCard from '@/components/glass/GlassCard';

const stats = [
  { label: 'APY', value: '18.7%' },
  { label: 'Realtime nodes', value: '1,248' },
  { label: 'Network flow', value: '$42.9M' },
  { label: 'Fiat rails', value: 'Credo + Ramp' }
];

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,240,255,0.16),transparent_18%),radial-gradient(circle_at_80%_10%,rgba(124,92,255,0.12),transparent_20%)]" />
      <HeroSection />
      <section className="container mx-auto space-y-10 px-6 pb-20 pt-24 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <div className="space-y-6">
            <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="glass-panel p-8">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="uppercase text-xs tracking-[0.4em] text-cyan-300/70">VeloNode Pulse</p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Command your liquidity with cinematic precision</h2>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-cyan-200">Live beta</div>
              </div>
              <p className="mt-6 max-w-2xl leading-8 text-slate-300">
                Real-time analytics, secure staking, and fiat deposit orchestration inside a premium glassmorphic dashboard built for traders, treasury teams, and institutional operators.
              </p>
            </motion.div>
            <div className="grid gap-4 sm:grid-cols-2">
              {stats.map((stat) => (
                <GlassCard key={stat.label} className="p-6">
                  <p className="text-sm uppercase tracking-[0.22em] text-slate-400">{stat.label}</p>
                  <p className="mt-4 text-3xl font-semibold text-white">{stat.value}</p>
                </GlassCard>
              ))}
            </div>
          </div>
          <FeatureGrid />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="p-8">
            <div className="flex items-center gap-4 text-cyan-300">
              <Cpu className="h-5 w-5" />
              <p className="uppercase text-xs tracking-[0.4em]">Web3 Infrastructure</p>
            </div>
            <h3 className="mt-6 text-xl font-semibold">Smart liquidity layer</h3>
            <p className="mt-4 text-slate-300">On-chain vault logic, referral tracking, and reward emission engineered for low-gas performance.</p>
          </GlassCard>
          <GlassCard className="p-8">
            <div className="flex items-center gap-4 text-violet-300">
              <Sparkles className="h-5 w-5" />
              <p className="uppercase text-xs tracking-[0.4em]">Product Design</p>
            </div>
            <h3 className="mt-6 text-xl font-semibold">Luxury fintech motion</h3>
            <p className="mt-4 text-slate-300">Fluid glass layers, animated gradients, and premium visual systems for institutional-grade trust.</p>
          </GlassCard>
          <GlassCard className="p-8">
            <div className="flex items-center gap-4 text-green-300">
              <ShieldCheck className="h-5 w-5" />
              <p className="uppercase text-xs tracking-[0.4em]">Security</p>
            </div>
            <h3 className="mt-6 text-xl font-semibold">Bank-grade infrastructure</h3>
            <p className="mt-4 text-slate-300">Rate limiting, webhook verification, and secure rails for fiat onramps and withdrawals.</p>
          </GlassCard>
        </div>
      </section>
    </main>
  );
}
