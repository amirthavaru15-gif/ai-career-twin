'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { role: 'Backend', probability: 85 },
  { role: 'Frontend', probability: 78 },
  { role: 'DevOps', probability: 72 },
  { role: 'Data Eng', probability: 68 },
  { role: 'ML Eng', probability: 62 },
]

export function PlacementChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid stroke="rgba(255,255,255,0.1)" />
        <XAxis
          dataKey="role"
          stroke="rgba(255,255,255,0.5)"
          style={{ fontSize: 12 }}
        />
        <YAxis stroke="rgba(255,255,255,0.5)" style={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'rgba(12, 12, 12, 0.9)',
            border: '1px solid rgba(96, 165, 250, 0.3)',
            borderRadius: '8px',
          }}
        />
        <Bar dataKey="probability" fill="rgba(168, 85, 247, 0.8)" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
