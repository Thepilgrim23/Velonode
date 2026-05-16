import { CheckCircle2, Database, Shield, TrendingUp } from 'lucide-react';
import GlassCard from '@/components/glass/GlassCard';

const features = [
  {
    title: 'Fiat onramp orchestration',
    description: 'Secure API flows for Credo Gateway, webhook reconciliation, and settlement logging.',
    icon: Database
  },
  {
    title: 'Real-time treasury dashboards',
    description: 'Animated portfolio charts, referral analytics, and live mining performance.',
    icon: TrendingUp
  },
  {
    title: 'Institutional-grade security',
    description: 'Reentrancy protection, admin controls, rate limiting and device-aware session protections.',
    icon: Shield
  },
  {
    title: 'Premium motion system',
    description: 'Glassmorphic layers, floating cards, and cinematic parallax for a luxury experience.',
    icon: CheckCircle2
  }
];

export default function FeatureGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {features.map((feature) => {
        const Icon = feature.icon;
        return (
          <GlassCard key={feature.title} className="p-6">
            <div className="flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-500/12 text-cyan-200">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}
