'use client'

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { skill: 'DSA', current: 72, industry: 90 },
  { skill: 'System Design', current: 65, industry: 85 },
  { skill: 'Web Dev', current: 80, industry: 75 },
  { skill: 'Communication', current: 75, industry: 80 },
  { skill: 'Problem Solving', current: 78, industry: 85 },
  { skill: 'Cloud/DevOps', current: 55, industry: 80 },
]

export function SkillRadarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(255,255,255,0.1)" />
        <PolarAngleAxis
          dataKey="skill"
          tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
        />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: 'rgba(255,255,255,0.5)' }} />
        <Radar
          name="Your Skills"
          dataKey="current"
          stroke="rgba(96, 165, 250, 1)"
          fill="rgba(96, 165, 250, 0.15)"
        />
        <Radar
          name="Industry Standard"
          dataKey="industry"
          stroke="rgba(168, 85, 247, 1)"
          fill="rgba(168, 85, 247, 0.1)"
          strokeDasharray="5 5"
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}
