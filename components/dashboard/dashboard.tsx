'use client'

import { Card } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { TrendingUp, Target, Award, CheckCircle, AlertCircle } from 'lucide-react'
import { SkillRadarChart } from './skill-radar'
import { PlacementChart } from './placement-chart'
import { ProgressChart } from './progress-chart'

export function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold gradient-text mb-2">Welcome Back, Rajesh 👋</h1>
        <p className="text-foreground/60">Here's your placement readiness snapshot</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Readiness Score"
          value="78%"
          icon={Award}
          progress={78}
          trend="+5% this week"
          trendPositive
        />
        <StatCard
          title="Placement Probability"
          value="82%"
          icon={Target}
          progress={82}
          trend="Top 15% students"
          trendPositive
        />
        <StatCard
          title="Skill Match"
          value="71%"
          icon={TrendingUp}
          progress={71}
          trend="vs Industry Standard"
        />
        <StatCard
          title="Resume Score"
          value="85/100"
          icon={CheckCircle}
          progress={85}
          trend="Excellent quality"
          trendPositive
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-effect col-span-1 lg:col-span-2 p-6">
          <h2 className="text-lg font-semibold mb-4">Skill Gap Analysis</h2>
          <SkillRadarChart />
        </Card>

        <Card className="glass-effect p-6">
          <h2 className="text-lg font-semibold mb-4">Company Fit Score</h2>
          <div className="space-y-4">
            <CompanyFitItem company="Google" fit={88} />
            <CompanyFitItem company="Amazon" fit={82} />
            <CompanyFitItem company="Microsoft" fit={76} />
            <CompanyFitItem company="TCS" fit={92} />
          </div>
        </Card>
      </div>

      {/* Progress Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-effect p-6">
          <h2 className="text-lg font-semibold mb-4">Your Progress</h2>
          <ProgressChart />
        </Card>

        <Card className="glass-effect p-6">
          <h2 className="text-lg font-semibold mb-4">Placement Trends</h2>
          <PlacementChart />
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="glass-effect p-6">
        <h2 className="text-lg font-semibold mb-4">AI Recommendations</h2>
        <div className="space-y-3">
          <RecommendationItem
            title="Improve DSA by 20%"
            description="System design questions require strong fundamentals"
            priority="high"
          />
          <RecommendationItem
            title="Add quantifiable metrics to projects"
            description="Resume impact increases 34% with metrics"
            priority="medium"
          />
          <RecommendationItem
            title="Practice mock interviews"
            description="Your confidence score can reach 92% with 5 more sessions"
            priority="medium"
          />
          <RecommendationItem
            title="Learn cloud technologies"
            description="AWS/GCP skills demand increased 42% in 2024"
            priority="low"
          />
        </div>
      </Card>
    </div>
  )
}

interface StatCardProps {
  title: string
  value: string
  icon: React.ComponentType<{ className?: string }>
  progress: number
  trend: string
  trendPositive?: boolean
}

function StatCard({ title, value, icon: Icon, progress, trend, trendPositive }: StatCardProps) {
  return (
    <Card className="glass-effect p-6 hover:shadow-lg hover:shadow-primary/20 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-foreground/60 mb-1">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className="p-2 bg-primary/20 rounded-lg">
          <Icon className="w-5 h-5 text-accent" />
        </div>
      </div>
      <Progress value={progress} className="mb-3" />
      <p className={`text-xs ${trendPositive ? 'text-accent' : 'text-foreground/60'}`}>
        {trend}
      </p>
    </Card>
  )
}

interface CompanyFitItemProps {
  company: string
  fit: number
}

function CompanyFitItem({ company, fit }: CompanyFitItemProps) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm font-medium">{company}</span>
        <Badge className={fit > 85 ? 'bg-accent/30 text-accent' : 'bg-primary/30 text-primary'}>
          {fit}%
        </Badge>
      </div>
      <Progress value={fit} className="h-2" />
    </div>
  )
}

interface RecommendationItemProps {
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
}

function RecommendationItem({ title, description, priority }: RecommendationItemProps) {
  const priorityColor = {
    high: 'text-red-400 bg-red-400/10',
    medium: 'text-yellow-400 bg-yellow-400/10',
    low: 'text-blue-400 bg-blue-400/10',
  }

  return (
    <div className="flex gap-3 p-3 rounded-lg bg-card/50">
      <div className={`p-1 rounded ${priorityColor[priority]}`}>
        <AlertCircle className="w-4 h-4" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-sm">{title}</p>
        <p className="text-xs text-foreground/60 mt-1">{description}</p>
      </div>
    </div>
  )
}
