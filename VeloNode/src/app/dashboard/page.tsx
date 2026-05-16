import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/glass/GlassCard';
import MiningChart from '@/components/charts/MiningChart';
import ReferralDonut from '@/components/charts/ReferralDonut';
import GrowthGraph from '@/components/charts/GrowthGraph';
import SkeletonCard from '@/components/loaders/SkeletonCard';
import WalletLoader from '@/components/loaders/WalletLoader';

const stats = [
  { label: 'Total Value Locked', value: '$124.3M' },
  { label: 'Pending withdrawals', value: '$1.9M' },
  { label: 'Referral bonus', value: '9.8%' },
  { label: 'Active vaults', value: '3,280' }
];

export default function DashboardPage() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[#04070f] pb-20">
      <div className="container mx-auto px-6 pt-16 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/70">Dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Treasury command centre</h1>
          </div>
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-200 shadow-soft">
            Live analytics · Glassmorphism · Secure rails
          </div>
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-4">
          {stats.map((item) => (
            <GlassCard key={item.label} className="p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item.label}</p>
              <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
            </GlassCard>
          ))}
        </div>
        <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Mining performance</p>
                <h2 className="mt-3 text-2xl font-semibold text-white">Neon yield curve</h2>
              </div>
              <div className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-slate-200">24h active</div>
            </div>
            <div className="mt-8 min-h-[320px]">{ready ? <MiningChart /> : <SkeletonCard />}</div>
          </GlassCard>
          <div className="grid gap-6">
            <GlassCard className="p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Wallet overview</p>
              <div className="mt-6 space-y-4">{ready ? <WalletLoader /> : <SkeletonCard />}</div>
            </GlassCard>
            <GlassCard className="p-6">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Portfolio growth</p>
              <div className="mt-8 min-h-[260px]">{ready ? <GrowthGraph /> : <SkeletonCard />}</div>
            </GlassCard>
          </div>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Referral analytics</p>
            <div className="mt-8 min-h-[320px]">{ready ? <ReferralDonut /> : <SkeletonCard />}</div>
          </GlassCard>
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Transaction queue</p>
            <div className="mt-6 space-y-4">
              {['Pending settlement', 'Fiat clearance', 'Smart contract sync'].map((item, index) => (
                <div key={item} className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">
                  <p>{item}</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-900">
                    <div className={`h-full rounded-full bg-cyan-400/60 ${index === 0 ? 'w-3/4' : index === 1 ? 'w-2/3' : 'w-1/2'}`} />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
