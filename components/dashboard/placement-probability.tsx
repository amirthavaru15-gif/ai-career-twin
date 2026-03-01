'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Target, TrendingUp, AlertCircle } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const companyProbabilities = [
  { name: 'Google', probability: 78, tier: 'Tier 1', color: 'rgba(96, 165, 250, 1)' },
  { name: 'Microsoft', probability: 82, tier: 'Tier 1', color: 'rgba(96, 165, 250, 1)' },
  { name: 'Amazon', probability: 85, tier: 'Tier 1', color: 'rgba(96, 165, 250, 1)' },
  { name: 'TCS', probability: 92, tier: 'Tier 2', color: 'rgba(168, 85, 247, 1)' },
  { name: 'Flipkart', probability: 88, tier: 'Tier 2', color: 'rgba(168, 85, 247, 1)' },
  { name: 'Goldman Sachs', probability: 72, tier: 'Tier 1', color: 'rgba(96, 165, 250, 1)' },
]

export function PlacementProbability() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Target className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Placement Probability Predictor</h1>
        </div>
        <p className="text-foreground/60">ML-powered placement prediction based on your profile</p>
      </div>

      {/* Overall Prediction */}
      <Card className="glass-effect p-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm text-foreground/60 mb-2 uppercase">OVERALL PLACEMENT PROBABILITY</h2>
            <p className="text-6xl font-bold gradient-text">82%</p>
            <p className="text-sm text-accent mt-2">Top 15% students at your level</p>
          </div>
          <div className="text-right">
            <div className="text-8xl font-bold opacity-10">📊</div>
            <p className="text-sm text-foreground/60 mt-4">Based on 50+ factors</p>
          </div>
        </div>
      </Card>

      {/* Company-wise Probability */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Company-wise Selection Probability</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={companyProbabilities}>
            <CartesianGrid stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" style={{ fontSize: 12 }} />
            <YAxis stroke="rgba(255,255,255,0.5)" style={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(12, 12, 12, 0.9)',
                border: '1px solid rgba(96, 165, 250, 0.3)',
              }}
            />
            <Bar dataKey="probability" fill="rgba(168, 85, 247, 0.8)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Detailed Predictions */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Detailed Predictions</h2>
        <div className="space-y-3">
          {companyProbabilities.map((company, idx) => (
            <ProbabilityItem key={idx} company={company} />
          ))}
        </div>
      </Card>

      {/* Prediction Factors */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">ML Model Factors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FactorItem label="CGPA" value="8.2/10" weight="15%" status="Strong" />
          <FactorItem label="DSA Skills" value="72/100" weight="25%" status="Improving" />
          <FactorItem label="System Design" value="65/100" weight="20%" status="Below Avg" />
          <FactorItem label="Projects" value="4 (Strong)" weight="15%" status="Strong" />
          <FactorItem label="Communication" value="Excellent" weight="10%" status="Strong" />
          <FactorItem label="Internship Exp" value="3 months" weight="15%" status="Good" />
        </div>
      </Card>

      {/* Risk Analysis */}
      <Card className="glass-effect p-6 border-l-4 border-yellow-400/50">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-yellow-400" />
          Risk Factors
        </h2>
        <div className="space-y-3">
          <RiskItem 
            factor="DSA Skills Below Average"
            impact="High"
            mitigation="Complete 100 LeetCode problems in next 4 weeks"
          />
          <RiskItem
            factor="System Design Inexperience"
            impact="High"
            mitigation="Study 10 system design case studies + 2 mock interviews"
          />
          <RiskItem
            factor="Limited Cloud Experience"
            impact="Medium"
            mitigation="AWS certification in progress - will improve by 8%"
          />
        </div>
      </Card>

      {/* Improvement Scenarios */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          What Can Boost Your Probability
        </h2>
        <div className="space-y-3">
          <ScenarioItem
            scenario="Improve DSA to 85"
            boost="+7%"
            newTotal="89%"
            timeline="4 weeks"
          />
          <ScenarioItem
            scenario="Complete System Design course"
            boost="+6%"
            newTotal="88%"
            timeline="3 weeks"
          />
          <ScenarioItem
            scenario="Get AWS certification"
            boost="+4%"
            newTotal="86%"
            timeline="2 weeks"
          />
          <ScenarioItem
            scenario="Achieve all three above"
            boost="+15%"
            newTotal="97%"
            timeline="6 weeks"
          />
        </div>
      </Card>

      {/* Historical Data */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Historical Success Rates</h2>
        <p className="text-sm text-foreground/60 mb-4">
          Based on 500+ students with similar profiles at your college:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <HistoryCard label="Got Placed" value="87%" color="text-green-400" />
          <HistoryCard label="Avg Salary" value="24.5 LPA" color="text-accent" />
          <HistoryCard label="Multiple Offers" value="64%" color="text-blue-400" />
          <HistoryCard label="Top 50 Company" value="58%" color="text-purple-400" />
        </div>
      </Card>
    </div>
  )
}

function ProbabilityItem({ company }: { company: any }) {
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-medium">{company.name}</h3>
          <Badge variant="secondary" className="text-xs mt-1">{company.tier}</Badge>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{company.probability}%</p>
          {company.probability > 85 ? (
            <Badge className="bg-green-400/20 text-green-400">High</Badge>
          ) : company.probability > 75 ? (
            <Badge className="bg-yellow-400/20 text-yellow-400">Medium</Badge>
          ) : (
            <Badge className="bg-blue-400/20 text-blue-400">Moderate</Badge>
          )}
        </div>
      </div>
      <Progress value={company.probability} className="h-2" />
    </div>
  )
}

function FactorItem({ label, value, weight, status }: any) {
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <div className="flex justify-between mb-2">
        <span className="font-medium text-sm">{label}</span>
        <Badge variant="secondary">{weight}</Badge>
      </div>
      <p className="text-sm text-foreground/60 mb-2">{value}</p>
      <Badge className={
        status === 'Strong' ? 'bg-green-400/20 text-green-400' :
        status === 'Improving' ? 'bg-yellow-400/20 text-yellow-400' :
        'bg-blue-400/20 text-blue-400'
      }>
        {status}
      </Badge>
    </div>
  )
}

function RiskItem({ factor, impact, mitigation }: any) {
  return (
    <div className="p-4 rounded-lg bg-card/50 border border-border">
      <div className="flex justify-between mb-2">
        <span className="font-medium text-sm">{factor}</span>
        <Badge className={impact === 'High' ? 'bg-red-400/20 text-red-400' : 'bg-yellow-400/20 text-yellow-400'}>
          {impact}
        </Badge>
      </div>
      <p className="text-sm text-foreground/60">💡 {mitigation}</p>
    </div>
  )
}

function ScenarioItem({ scenario, boost, newTotal, timeline }: any) {
  return (
    <div className="p-4 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 border border-border">
      <div className="flex justify-between items-start mb-2">
        <span className="font-medium">{scenario}</span>
        <div className="text-right">
          <p className="text-sm text-accent">{boost}</p>
          <p className="text-2xl font-bold">{newTotal}</p>
        </div>
      </div>
      <p className="text-xs text-foreground/60">Timeline: {timeline}</p>
    </div>
  )
}

function HistoryCard({ label, value, color }: any) {
  return (
    <Card className="p-4 text-center">
      <p className="text-sm text-foreground/60 mb-2">{label}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </Card>
  )
}
