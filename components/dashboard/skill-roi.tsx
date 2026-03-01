'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts'
import { TrendingUp, Clock, Zap } from 'lucide-react'

const roiData = [
  { skill: 'SQL', weeks: 2, boost: 22, salary: 1.5, roi: 9.2 },
  { skill: 'System Design', weeks: 3, boost: 28, salary: 2.1, roi: 9.5 },
  { skill: 'React Advanced', weeks: 2.5, boost: 18, salary: 1.3, roi: 8.8 },
  { skill: 'AWS Cloud', weeks: 4, boost: 25, salary: 1.8, roi: 8.9 },
  { skill: 'Python ML', weeks: 5, boost: 32, salary: 2.5, roi: 9.3 },
  { skill: 'Docker/K8s', weeks: 3, boost: 20, salary: 1.6, roi: 9.0 },
]

const timelineData = [
  { week: 'Week 0', placement: 60 },
  { week: 'Week 2', placement: 70 },
  { week: 'Week 4', placement: 78 },
  { week: 'Week 6', placement: 85 },
  { week: 'Week 8', placement: 88 },
  { week: 'Week 10', placement: 92 },
]

export function SkillROI() {
  const [sortBy, setSortBy] = useState<'roi' | 'boost' | 'weeks'>('roi')

  const sortedData = [...roiData].sort((a, b) => {
    if (sortBy === 'roi') return b.roi - a.roi
    if (sortBy === 'boost') return b.boost - a.boost
    return a.weeks - b.weeks
  })

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Skill ROI Calculator</h1>
        </div>
        <p className="text-foreground/60">Calculate learning time vs placement boost & salary impact</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Best ROI Skill', value: 'System Design', metric: '9.5/10' },
          { label: 'Fastest to Learn', value: 'SQL', metric: '2 weeks' },
          { label: 'Highest Salary Boost', value: 'Python ML', metric: '+₹2.5 LPA' },
          { label: 'Placement Boost Avg', value: '+24%', metric: 'Across all skills' },
        ].map((card, idx) => (
          <Card key={idx} className="glass-effect border border-border/40 p-4 text-center">
            <p className="text-xs text-foreground/70 mb-1">{card.label}</p>
            <p className="text-lg font-bold text-foreground">{card.value}</p>
            <p className="text-xs text-accent mt-2">{card.metric}</p>
          </Card>
        ))}
      </div>

      {/* Sort Controls */}
      <div className="flex gap-2">
        {[
          { value: 'roi' as const, label: 'Sort by ROI' },
          { value: 'boost' as const, label: 'Sort by Placement Boost' },
          { value: 'weeks' as const, label: 'Sort by Learning Time' },
        ].map((option) => (
          <Button
            key={option.value}
            onClick={() => setSortBy(option.value)}
            variant={sortBy === option.value ? 'default' : 'outline'}
            className={sortBy === option.value ? 'bg-gradient-to-r from-primary to-accent text-background' : 'border-border/40'}
          >
            {option.label}
          </Button>
        ))}
      </div>

      {/* Main ROI Table */}
      <Card className="glass-effect border border-border/40 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-background/50 border-b border-border/40">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Skill Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> Learning Time</div>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  <div className="flex items-center gap-2"><Zap className="w-4 h-4" /> Placement Boost</div>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Salary Impact</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">ROI Score</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {sortedData.map((skill, idx) => (
                <tr key={idx} className="hover:bg-background/50 transition-colors">
                  <td className="px-6 py-4 text-foreground font-semibold">{skill.skill}</td>
                  <td className="px-6 py-4">
                    <Badge className="bg-primary/20 border border-primary/40 text-primary text-xs">
                      {skill.weeks} weeks
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <Badge className="bg-accent/20 border border-accent/40 text-accent text-xs">
                      +{skill.boost}%
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-foreground">+₹{skill.salary} LPA</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-background rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent"
                          style={{ width: `${(skill.roi / 10) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold text-accent">{skill.roi}/10</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Button
                      size="sm"
                      className="bg-primary/20 border border-primary/40 text-primary hover:border-primary/80"
                    >
                      Learn
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ROI vs Learning Time Scatter */}
      <Card className="glass-effect border border-border/40 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">ROI vs Learning Time Trade-off</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={roiData.map((s) => ({ name: s.skill, x: s.weeks, y: s.roi }))}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis
              dataKey="x"
              label={{ value: 'Learning Time (weeks)', position: 'insideBottom', offset: -5 }}
              stroke="rgba(255,255,255,0.5)"
            />
            <YAxis
              label={{ value: 'ROI Score', angle: -90, position: 'insideLeft' }}
              stroke="rgba(255,255,255,0.5)"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(10, 10, 25, 0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
              formatter={(value, name, props) => {
                if (name === 'y') return `ROI: ${value}/10`
                return `${props.payload.name}`
              }}
            />
            <Bar dataKey="y" fill="rgb(139, 92, 246)" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Placement Growth Timeline */}
      <Card className="glass-effect border border-border/40 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Placement Probability Growth Timeline</h2>
        <p className="text-sm text-foreground/70">If you learn recommended skills in optimal order</p>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={timelineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="week" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" label={{ value: 'Placement %', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(10, 10, 25, 0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
              formatter={(value) => `${value}%`}
            />
            <Line
              type="monotone"
              dataKey="placement"
              stroke="url(#colorGradient)"
              strokeWidth={3}
              dot={{ fill: 'rgb(139, 92, 246)', r: 5 }}
              activeDot={{ r: 7 }}
            />
            <defs>
              <linearGradient id="colorGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgb(139, 92, 246)" />
                <stop offset="100%" stopColor="rgb(34, 197, 94)" />
              </linearGradient>
            </defs>
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Recommendation */}
      <Card className="glass-effect border border-accent/30 p-6 bg-gradient-to-r from-accent/5 to-primary/5 space-y-3">
        <h3 className="font-semibold text-foreground">Recommended Learning Path</h3>
        <p className="text-sm text-foreground/70">
          Start with <strong>SQL</strong> (fastest, 2 weeks, +22%) → Then <strong>System Design</strong> (best ROI, 3 weeks, +28%) → Finish with <strong>Python ML</strong> (highest salary, 5 weeks, +32%). Total: 10 weeks to 92% placement probability.
        </p>
      </Card>
    </div>
  )
}
