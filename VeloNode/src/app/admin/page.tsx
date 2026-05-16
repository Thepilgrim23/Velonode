import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Zap } from 'lucide-react';
import GlassCard from '@/components/glass/GlassCard';

const adminStats = [
  { label: 'TVL', value: '$124.3M', icon: TrendingUp },
  { label: 'Network hashrate', value: '12.8 EH/s', icon: Zap },
  { label: 'Fraud alerts', value: '2 active', icon: ShieldCheck }
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#02050c] pb-20">
      <div className="container mx-auto px-6 pt-16 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-300/70">Admin Terminal</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">Institutional payout controls</h1>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-slate-200">Emergency pause · Manual settlement · Fraud triage</div>
        </motion.div>
        <div className="grid gap-6 lg:grid-cols-3">
          {adminStats.map((item) => {
            const Icon = item.icon;
            return (
              <GlassCard key={item.label} className="p-6">
                <div className="flex items-center gap-3 text-cyan-300">
                  <Icon className="h-5 w-5" />
                  <p className="text-sm uppercase tracking-[0.35em]">{item.label}</p>
                </div>
                <p className="mt-4 text-3xl font-semibold text-white">{item.value}</p>
              </GlassCard>
            );
          })}
        </div>
        <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Manual payout controls</p>
            <div className="mt-8 space-y-4">
              {['Trigger fiat settlement', 'Approve crypto withdrawal', 'Pause contract emission'].map((label) => (
                <button key={label} className="w-full rounded-3xl border border-white/10 bg-white/5 px-5 py-4 text-left text-sm text-slate-200 transition hover:border-cyan-300/40 hover:bg-white/10">
                  {label}
                </button>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-6">
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/70">Live feeds</p>
            <div className="mt-8 space-y-4">
              {['Liquidity reserve stable', 'On-ramp confirmations', 'Alert: unusual payable flow'].map((feed) => (
                <div key={feed} className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">
                  {feed}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
