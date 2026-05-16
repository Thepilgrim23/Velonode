import { motion } from 'framer-motion';
import { ArrowRight, Layers, Sparkles, TrendingUp } from 'lucide-react';
import AnimatedNetwork from '@/components/animations/AnimatedNetwork';
import GlassCard from '@/components/glass/GlassCard';

const metrics = [
  { label: 'Live APY', value: '18.4%' },
  { label: 'Mining nodes', value: '542' },
  { label: 'On-ramp flow', value: '$8.2M' }
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative isolate overflow-hidden bg-hero-gradient pt-24 pb-24 sm:pt-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: 'easeOut' }} className="space-y-8">
              <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-cyan-500/10 px-4 py-2 text-sm uppercase tracking-[0.35em] text-cyan-200 shadow-glow">
                <Sparkles className="h-4 w-4" /> Premium launch edition
              </p>
              <div className="space-y-6">
                <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                  VeloNode is a luxury Web3 fintech command centre for staking, spending and settlement.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-300">
                  Execute secure fiat and crypto deposits, monitor live rewards, and steer treasury-grade liquidity with cinematic glassmorphism and real-time analytics.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="#dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_70px_rgba(0,240,255,0.18)] transition hover:bg-cyan-300"
                >
                  Explore the dashboard
                  <ArrowRight className="h-4 w-4" />
                </motion.a>
                <a href="#features" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-slate-200 transition hover:border-cyan-300/40 hover:text-white">
                  View integrations
                </a>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 1 }} className="relative">
              <AnimatedNetwork />
              <div className="absolute inset-x-4 bottom-8 rounded-[2rem] border border-white/10 bg-black/40 p-5 shadow-soft backdrop-blur-xl sm:inset-x-10">
                <div className="grid gap-4 sm:grid-cols-3">
                  {metrics.map((metric) => (
                    <div key={metric.label} className="rounded-3xl bg-white/5 p-4 text-center backdrop-blur-md">
                      <p className="text-xs uppercase tracking-[0.35em] text-slate-400">{metric.label}</p>
                      <p className="mt-3 text-2xl font-semibold text-white">{metric.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-6 pt-12 lg:px-12" id="features">
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 text-cyan-300">
              <Layers className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.4em]">Unified rails</p>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-white">Crypto + Fiat</h2>
            <p className="mt-3 text-slate-300">One elegant interface for on-chain staking and bank-grade settlement workflows.</p>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 text-green-300">
              <TrendingUp className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.4em]">Realtime analytics</p>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-white">Animated performance</h2>
            <p className="mt-3 text-slate-300">Smooth charts, dynamic counters, and live operational dashboards built for fast decisions.</p>
          </GlassCard>
          <GlassCard className="p-6">
            <div className="flex items-center gap-3 text-violet-300">
              <Sparkles className="h-5 w-5" />
              <p className="text-sm uppercase tracking-[0.4em]">Security</p>
            </div>
            <h2 className="mt-5 text-xl font-semibold text-white">Governed controls</h2>
            <p className="mt-3 text-slate-300">Secure contracts, webhook verification, admin controls and fraud-aware operations.</p>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
