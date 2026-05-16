'use client';

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const data = [
  { time: '00:00', value: 42 },
  { time: '04:00', value: 48 },
  { time: '08:00', value: 55 },
  { time: '12:00', value: 63 },
  { time: '16:00', value: 69 },
  { time: '20:00', value: 76 },
  { time: '24:00', value: 82 }
];

export default function MiningChart() {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <AreaChart data={data} margin={{ top: 8, right: 16, left: -10, bottom: 0 }}>
        <defs>
          <linearGradient id="miningGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.85} />
            <stop offset="95%" stopColor="#0b0f19" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="time" tick={{ fill: '#8fb0c8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#8fb0c8', fontSize: 12 }} axisLine={false} tickLine={false} width={40} />
        <Tooltip contentStyle={{ background: 'rgba(10, 18, 32, 0.96)', border: '1px solid rgba(0,240,255,0.18)', borderRadius: 16, color: '#e8f1ff' }} />
        <Area type="monotone" dataKey="value" stroke="#00f0ff" strokeWidth={3} fill="url(#miningGradient)" activeDot={{ r: 6, strokeWidth: 0, fill: '#00f0ff' }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
