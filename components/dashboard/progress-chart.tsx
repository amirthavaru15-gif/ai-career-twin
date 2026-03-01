'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { month: 'Jan', score: 45 },
  { month: 'Feb', score: 52 },
  { month: 'Mar', score: 58 },
  { month: 'Apr', score: 65 },
  { month: 'May', score: 71 },
  { month: 'Jun', score: 78 },
]

export function ProgressChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid stroke="rgba(255,255,255,0.1)" />
        <XAxis
          dataKey="month"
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
        <Line
          type="monotone"
          dataKey="score"
          stroke="rgba(96, 165, 250, 1)"
          strokeWidth={2}
          dot={{ fill: 'rgba(96, 165, 250, 1)', r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
