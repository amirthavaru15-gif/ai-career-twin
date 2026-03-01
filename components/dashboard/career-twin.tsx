'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Brain, TrendingUp, Zap, Target } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const projectionData = [
  { year: '2024', salary: 25, placement: 82 },
  { year: '2025', salary: 35, placement: 89 },
  { year: '2026', salary: 48, placement: 92 },
  { year: '2027', salary: 62, placement: 94 },
  { year: '2028', salary: 78, placement: 95 },
]

export function CareerTwin() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Brain className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Your AI Career Twin</h1>
        </div>
        <p className="text-foreground/60">
          A dynamic AI model of your career evolution & placement potential
        </p>
      </div>

      {/* Twin Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-effect p-6 lg:col-span-1">
          <h2 className="font-semibold mb-4">Profile Overview</h2>
          <div className="space-y-4">
            <ProfileItem label="CGPA" value="8.2/10" icon={Zap} />
            <ProfileItem label="DSA Skills" value="Intermediate" icon={TrendingUp} />
            <ProfileItem label="Projects" value="4 (Strong)" icon={Target} />
            <ProfileItem label="Communication" value="Excellent" icon={Brain} />
          </div>
        </Card>

        <Card className="glass-effect p-6 lg:col-span-2">
          <h2 className="font-semibold mb-4">5-Year Career Projection</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={projectionData}>
              <CartesianGrid stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="year" stroke="rgba(255,255,255,0.5)" style={{ fontSize: 12 }} />
              <YAxis yAxisId="left" stroke="rgba(255,255,255,0.5)" style={{ fontSize: 12 }} />
              <YAxis
                yAxisId="right"
                orientation="right"
                stroke="rgba(255,255,255,0.5)"
                style={{ fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(12, 12, 12, 0.9)',
                  border: '1px solid rgba(96, 165, 250, 0.3)',
                }}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="salary"
                stroke="rgba(96, 165, 250, 1)"
                name="Expected Salary (LPA)"
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="placement"
                stroke="rgba(168, 85, 247, 1)"
                name="Placement %"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Predictions */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent" />
          AI Predictions & Insights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <PredictionCard
            title="Best Career Path"
            value="Backend Engineer"
            description="80% match with your skills. Expected salary: 28 LPA in first year"
            icon={TrendingUp}
          />
          <PredictionCard
            title="Alternative Path"
            value="Cloud Architect"
            description="72% match. Requires 3 months additional upskilling in AWS/GCP"
            icon={Target}
          />
          <PredictionCard
            title="Improvement Scenario"
            value="If you master System Design"
            description="Placement probability: 92% → 96% | Salary potential: +15%"
            icon={Zap}
          />
          <PredictionCard
            title="Growth Timeline"
            value="Job Ready: 8 weeks"
            description="Based on current pace. 60 DSA problems + 2 mock interviews"
            icon={TrendingUp}
          />
        </div>
      </Card>

      {/* What If Analysis */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">What If Analysis</h2>
        <div className="space-y-3">
          <WhatIfItem
            scenario="If you improve DSA by 20%"
            result="Placement probability: 82% → 89% | Salary: +8% | Best roles: Google, Amazon"
          />
          <WhatIfItem
            scenario="If you add 2 more projects with metrics"
            result="Resume strength: 85 → 92 | Company match: +15% | HR callbacks: +50%"
          />
          <WhatIfItem
            scenario="If you learn React & Node.js deeply"
            result="Full-stack compatibility: 45% → 85% | Startup roles unlock | Freelance rate: +200%"
          />
          <WhatIfItem
            scenario="If you maintain this pace for 12 weeks"
            result="Top 10% students | Eligible for all top 50 companies | Expected offers: 3-5"
          />
        </div>
      </Card>

      {/* Action Items */}
      <Card className="glass-effect p-6 bg-gradient-to-br from-primary/10 to-accent/10">
        <h2 className="font-semibold mb-4">Next Steps to Boost Your Twin</h2>
        <div className="space-y-2">
          <ActionItem number={1} text="Complete 20 more DSA problems this week" />
          <ActionItem number={2} text="Schedule mock interview with AI interviewer" />
          <ActionItem number={3} text="Quantify all project achievements" />
          <ActionItem number={4} text="Learn Docker & Kubernetes basics" />
        </div>
      </Card>
    </div>
  )
}

function ProfileItem({ label, value, icon: Icon }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-foreground/60">{label}</span>
      <div className="flex items-center gap-2">
        <span className="font-medium">{value}</span>
        <Icon className="w-4 h-4 text-accent" />
      </div>
    </div>
  )
}

function PredictionCard({ title, value, description, icon: Icon }: any) {
  return (
    <Card className="p-4 bg-card/50 border border-border">
      <div className="flex items-start gap-3">
        <Icon className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
        <div className="flex-1">
          <p className="text-xs text-foreground/60 mb-1">{title}</p>
          <p className="font-semibold mb-2">{value}</p>
          <p className="text-xs text-foreground/60">{description}</p>
        </div>
      </div>
    </Card>
  )
}

function WhatIfItem({ scenario, result }: any) {
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <p className="font-medium text-sm mb-2">{scenario}</p>
      <p className="text-sm text-accent">→ {result}</p>
    </div>
  )
}

function ActionItem({ number, text }: any) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center">
        <span className="text-sm font-semibold text-accent">{number}</span>
      </div>
      <span className="text-sm">{text}</span>
    </div>
  )
}
