'use client';

const walletStates = [
  { label: 'Primary balance', value: '$24,873.12', glow: true },
  { label: 'Available staking', value: '$13,642.84', glow: false },
  { label: 'Reserved fiat', value: '$6,341.70', glow: false }
];

export default function WalletLoader() {
  return (
    <div className="space-y-4">
      {walletStates.map((item) => (
        <div key={item.label} className="rounded-[1.8rem] border border-white/10 bg-white/5 p-5 shadow-soft">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-400">{item.label}</p>
          <p className={`mt-3 text-2xl font-semibold ${item.glow ? 'text-cyan-200' : 'text-white'}`}>{item.value}</p>
        </div>
      ))}
    </div>
  );
}
