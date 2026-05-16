'use client';

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const growth = [
  { label: 'Week 1', value: 18 },
  { label: 'Week 2', value: 24 },
  { label: 'Week 3', value: 30 },
  { label: 'Week 4', value: 42 },
  { label: 'Week 5', value: 56 }
];

export default function GrowthGraph() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={growth} margin={{ top: 10, right: 24, left: -10, bottom: 0 }}>
        <XAxis dataKey="label" tick={{ fill: '#8fb0c8', fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: '#8fb0c8', fontSize: 12 }} axisLine={false} tickLine={false} width={40} />
        <Tooltip contentStyle={{ background: 'rgba(10, 18, 32, 0.96)', border: '1px solid rgba(0,240,255,0.18)', borderRadius: 16, color: '#e8f1ff' }} />
        <Line type="monotone" dataKey="value" stroke="#7c5cff" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6, stroke: '#7c5cff', strokeWidth: 4, fill: '#0b0f19' }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
