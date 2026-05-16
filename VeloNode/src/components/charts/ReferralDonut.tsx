'use client';

import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from 'recharts';

const data = [
  { name: 'Direct', value: 52 },
  { name: 'Tier 1', value: 28 },
  { name: 'Tier 2', value: 13 },
  { name: 'Inbound', value: 7 }
];
const colors = ['#00f0ff', '#7c5cff', '#ffd166', '#00ff85'];

export default function ReferralDonut() {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={90} outerRadius={132} cornerRadius={18} paddingAngle={4} stroke="transparent">
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={colors[index]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ background: 'rgba(10, 18, 32, 0.96)', border: '1px solid rgba(0,240,255,0.18)', borderRadius: 16, color: '#e8f1ff' }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
