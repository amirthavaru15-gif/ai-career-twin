'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts'
import { Users, TrendingUp } from 'lucide-react'

const benchmarkData = [
  { skill: 'Coding', 'You': 82, 'Batch Avg': 65, 'Top 10%': 92 },
  { skill: 'Communication', 'You': 78, 'Batch Avg': 72, 'Top 10%': 88 },
  { skill: 'Problem Solving', 'You': 85, 'Batch Avg': 70, 'Top 10%': 95 },
  { skill: 'Projects', 'You': 88, 'Batch Avg': 60, 'Top 10%': 96 },
  { skill: 'Certifications', 'You': 75, 'Batch Avg': 45, 'Top 10%': 90 },
]

const radarData = [
  { category: 'Coding Skill', A: 82, B: 65, fullMark: 100 },
  { category: 'Communication', A: 78, B: 72, fullMark: 100 },
  { category: 'Problem Solving', A: 85, B: 70, fullMark: 100 },
  { category: 'Projects', A: 88, B: 60, fullMark: 100 },
  { category: 'Certifications', A: 75, B: 45, fullMark: 100 },
]

const skillComparison = [
  { name: 'Full Stack Development', you: 'Expert', avg: 'Intermediate', top: 'Expert', percentile: '89th' },
  { name: 'System Design', you: 'Intermediate', avg: 'Beginner', top: 'Expert', percentile: '75th' },
  { name: 'Data Structures', you: 'Advanced', avg: 'Intermediate', top: 'Expert', percentile: '82nd' },
  { name: 'Cloud Technologies', you: 'Intermediate', avg: 'Beginner', top: 'Advanced', percentile: '71st' },
  { name: 'Leadership', you: 'Good', avg: 'Average', top: 'Excellent', percentile: '68th' },
]

export function PeerBenchmark() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Users className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Peer Benchmarking</h1>
        </div>
        <p className="text-foreground/60">Anonymous comparison with your batch (No names displayed)</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Your Percentile', value: '89th', color: 'from-primary to-primary/50' },
          { label: 'Batch Students', value: '312', color: 'from-accent to-accent/50' },
          { label: 'Skills Ahead', value: '4/5', color: 'from-emerald-500 to-emerald-500/50' },
          { label: 'Your Rank', value: '35/312', color: 'from-yellow-500 to-yellow-500/50' },
        ].map((card, idx) => (
          <Card key={idx} className="glass-effect border border-border/40 p-4 text-center">
            <p className="text-2xl font-bold text-foreground">{card.value}</p>
            <p className="text-xs text-foreground/70 mt-2">{card.label}</p>
          </Card>
        ))}
      </div>

      {/* Main Comparison Chart */}
      <Card className="glass-effect border border-border/40 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">You vs Batch Average vs Top 10%</h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={benchmarkData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="skill" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(10, 10, 25, 0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            />
            <Legend />
            <Bar dataKey="You" fill="rgb(139, 92, 246)" />
            <Bar dataKey="Batch Avg" fill="rgba(139, 92, 246, 0.3)" />
            <Bar dataKey="Top 10%" fill="rgb(34, 197, 94)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Radar Chart */}
      <Card className="glass-effect border border-border/40 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Skill Radar: Your Profile vs Batch Average</h2>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(255,255,255,0.2)" />
            <PolarAngleAxis dataKey="category" stroke="rgba(255,255,255,0.5)" />
            <PolarRadiusAxis stroke="rgba(255,255,255,0.3)" />
            <Radar name="You" dataKey="A" stroke="rgb(139, 92, 246)" fill="rgb(139, 92, 246)" fillOpacity={0.5} />
            <Radar name="Batch Avg" dataKey="B" stroke="rgba(139, 92, 246, 0.3)" fill="rgba(139, 92, 246, 0.1)" />
            <Legend />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(10, 10, 25, 0.9)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      {/* Detailed Skill Comparison */}
      <Card className="glass-effect border border-border/40 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Detailed Skill Analysis</h2>
        <div className="space-y-3">
          {skillComparison.map((skill, idx) => (
            <div key={idx} className="border border-border/40 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-foreground">{skill.name}</h3>
                <Badge className="bg-primary/20 border border-primary/40 text-primary text-xs">
                  {skill.percentile}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-foreground/70">You</p>
                  <p className="font-semibold text-foreground">{skill.you}</p>
                </div>
                <div>
                  <p className="text-foreground/70">Batch Avg</p>
                  <p className="font-semibold text-foreground/60">{skill.avg}</p>
                </div>
                <div>
                  <p className="text-foreground/70">Top 10%</p>
                  <p className="font-semibold text-emerald-400">{skill.top}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="glass-effect border border-emerald-500/30 p-6 bg-gradient-to-r from-emerald-500/5 to-transparent space-y-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <h3 className="font-semibold text-foreground">Your Strengths</h3>
          </div>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>✓ Projects: 88 (Top 25%)</li>
            <li>✓ Problem Solving: 85 (Top 30%)</li>
            <li>✓ Coding: 82 (Top 30%)</li>
          </ul>
        </Card>

        <Card className="glass-effect border border-yellow-500/30 p-6 bg-gradient-to-r from-yellow-500/5 to-transparent space-y-3">
          <h3 className="font-semibold text-foreground">Areas to Improve</h3>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>→ Certifications: 75 (Top 50%)</li>
            <li>→ Cloud Tech: Catch up with top 10%</li>
            <li>→ Leadership: Build soft skills</li>
          </ul>
        </Card>
      </div>

      {/* Note */}
      <Card className="glass-effect border border-border/40 p-4 bg-background/50">
        <p className="text-sm text-foreground/70">
          <strong>Privacy Note:</strong> This comparison is completely anonymous. No personal information is displayed. You're compared with your batch using only skill and achievement metrics.
        </p>
      </Card>
    </div>
  )
}
