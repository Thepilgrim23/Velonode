import { motion } from 'framer-motion';

const nodes = Array.from({ length: 8 }, (_, index) => ({ id: index, delay: index * 0.08 }));

export default function AnimatedNetwork() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/20 p-6 shadow-soft backdrop-blur-3xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,255,255,0.24),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(124,92,255,0.16),transparent_26%)]" />
      <div className="relative grid gap-4">
        <div className="flex items-center justify-between text-slate-200">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-cyan-200/70">Network status</p>
            <p className="mt-2 text-2xl font-semibold text-white">Live mining grid</p>
          </div>
          <div className="rounded-3xl bg-white/5 px-4 py-2 text-sm text-cyan-200">Stablecoin pool</div>
        </div>
        <div className="relative h-[420px] overflow-hidden rounded-[2rem] bg-[#07101f] p-5 shadow-inner">
          <motion.div animate={{ rotate: [0, 2, 0, -2, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.12),transparent_35%)]" />
          <div className="relative flex h-full flex-wrap items-end justify-between gap-3">
            {nodes.map((node) => (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: node.delay, duration: 0.7 }}
                className="flex h-28 min-w-[120px] flex-col justify-between rounded-[1.8rem] border border-white/10 bg-white/5 p-4 shadow-[0_18px_80px_rgba(0,0,0,0.24)]"
              >
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Node {node.id + 1}</span>
                  <span className="rounded-full bg-cyan-400/10 px-2 py-1 text-cyan-200">Active</span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-3xl font-semibold text-white">{Math.floor(28 + node.id * 3)}%</p>
                    <p className="text-xs uppercase tracking-[0.28em] text-slate-500">efficiency</p>
                  </div>
                  <div className="h-12 w-12 rounded-3xl bg-gradient-to-br from-cyan-400/25 to-violet-400/20" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
