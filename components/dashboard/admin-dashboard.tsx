'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Settings, TrendingUp, AlertTriangle, Users } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const placementData = [
  { month: 'Jan', placed: 85, percentage: 78 },
  { month: 'Feb', placed: 92, percentage: 82 },
  { month: 'Mar', placed: 110, percentage: 88 },
  { month: 'Apr', placed: 128, percentage: 91 },
  { month: 'May', placed: 145, percentage: 94 },
]

const skillData = [
  { skill: 'DSA', demand: 95, current: 72 },
  { skill: 'System Design', demand: 90, current: 65 },
  { skill: 'Web Dev', demand: 85, current: 80 },
  { skill: 'Cloud/AWS', demand: 88, current: 55 },
  { skill: 'Communication', demand: 80, current: 75 },
]

export function AdminDashboard() {
  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <Settings className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold gradient-text">Admin Dashboard</h1>
        </div>
        <p className="text-foreground/60">Department analytics & placement insights</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <KPICard
          label="Total Students"
          value="1,248"
          change="+12%"
          icon={Users}
          positive
        />
        <KPICard
          label="Placed Students"
          value="1,045"
          change="83.7%"
          icon={TrendingUp}
          positive
        />
        <KPICard
          label="Avg Salary"
          value="24.5 LPA"
          change="+8% YoY"
          icon={TrendingUp}
          positive
        />
        <KPICard
          label="Top 50 Companies"
          value="156"
          change="+23%"
          icon={TrendingUp}
          positive
        />
      </div>

      {/* Placement Trend */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Placement Trend (Last 5 Months)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={placementData}>
            <CartesianGrid stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(12, 12, 12, 0.9)',
                border: '1px solid rgba(96, 165, 250, 0.3)',
              }}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="placed"
              stroke="rgba(96, 165, 250, 1)"
              name="Students Placed"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="percentage"
              stroke="rgba(168, 85, 247, 1)"
              name="Placement %"
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Skill Demand vs Current Level */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Skill Gap Analysis</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={skillData}>
            <CartesianGrid stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="skill" stroke="rgba(255,255,255,0.5)" />
            <YAxis stroke="rgba(255,255,255,0.5)" />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(12, 12, 12, 0.9)',
                border: '1px solid rgba(96, 165, 250, 0.3)',
              }}
            />
            <Bar dataKey="demand" fill="rgba(96, 165, 250, 0.6)" name="Industry Demand" />
            <Bar dataKey="current" fill="rgba(168, 85, 247, 0.6)" name="Current Level" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Department Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-effect p-6">
          <h2 className="font-semibold mb-4">Department Breakdown</h2>
          <div className="space-y-4">
            <DepartmentItem dept="Computer Science" total={450} placed={395} percentage={88} />
            <DepartmentItem dept="IT" total={380} placed={312} percentage={82} />
            <DepartmentItem dept="ECE" total={280} placed={218} percentage={78} />
            <DepartmentItem dept="Mechanical" total={138} placed={120} percentage={87} />
          </div>
        </Card>

        <Card className="glass-effect p-6">
          <h2 className="font-semibold mb-4">At-Risk Students</h2>
          <div className="space-y-3">
            <AtRiskItem name="Akshay Singh" cgpa={6.8} ready={45} recommendation="DSA coaching" />
            <AtRiskItem name="Meera Desai" cgpa={7.2} ready={52} recommendation="Mock interviews" />
            <AtRiskItem name="Vikram Kumar" cgpa={6.5} ready={38} recommendation="Intensive training" />
            <AtRiskItem name="Priya Nair" cgpa={7.0} ready={48} recommendation="System design focus" />
          </div>
        </Card>
      </div>

      {/* Top Companies Hiring */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Top Companies Hiring</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CompanyCard company="Google" offers={8} avgSalary="28 LPA" trend="+2" />
          <CompanyCard company="Amazon" offers={12} avgSalary="26 LPA" trend="+3" />
          <CompanyCard company="Microsoft" offers={6} avgSalary="27 LPA" trend="+1" />
          <CompanyCard company="TCS" offers={35} avgSalary="22 LPA" trend="+5" />
          <CompanyCard company="Flipkart" offers={10} avgSalary="25 LPA" trend="+2" />
          <CompanyCard company="Goldman Sachs" offers={4} avgSalary="30 LPA" trend="=0" />
        </div>
      </Card>

      {/* Trending Skills */}
      <Card className="glass-effect p-6">
        <h2 className="font-semibold mb-4">Trending Skills in Job Market</h2>
        <div className="space-y-3">
          <SkillTrendItem skill="Cloud Technologies (AWS/GCP)" trend="+42% YoY" demand="Very High" />
          <SkillTrendItem skill="Machine Learning/AI" trend="+38% YoY" demand="Very High" />
          <SkillTrendItem skill="Data Engineering" trend="+35% YoY" demand="High" />
          <SkillTrendItem skill="Full Stack Development" trend="+18% YoY" demand="High" />
          <SkillTrendItem skill="DevOps/Kubernetes" trend="+28% YoY" demand="High" />
        </div>
      </Card>

      {/* Alerts */}
      <Card className="glass-effect p-6 border-l-4 border-yellow-400/50">
        <h2 className="font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-yellow-400" />
          Important Alerts
        </h2>
        <div className="space-y-2 text-sm">
          <AlertItem text="15 students below 40% readiness - recommend intensive coaching" />
          <AlertItem text="DSA skills gap widening - suggest mandatory bootcamp" />
          <AlertItem text="Cloud skills deficit - partner with AWS for free training" />
          <AlertItem text="Mock interview participation only 35% - increase motivation" />
        </div>
      </Card>

      {/* Recommendations */}
      <Card className="glass-effect p-6 bg-gradient-to-r from-accent/10 to-primary/10">
        <h2 className="font-semibold mb-4">📊 Admin Recommendations</h2>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Launch intensive DSA bootcamp - 60% improvement potential for bottom 25%</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Partner with cloud providers for free certifications - 42% demand increase</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Increase mock interview sessions to 2/week - correlates with 12% better offers</span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">→</span>
            <span>Create peer mentoring program - top 20% can uplift middle 40%</span>
          </li>
        </ul>
      </Card>
    </div>
  )
}

interface KPICardProps {
  label: string
  value: string
  change: string
  icon: React.ComponentType<{ className?: string }>
  positive?: boolean
}

function KPICard({ label, value, change, icon: Icon, positive }: KPICardProps) {
  return (
    <Card className="glass-effect p-6">
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm text-foreground/60">{label}</p>
        <Icon className="w-5 h-5 text-accent" />
      </div>
      <p className="text-2xl font-bold mb-2">{value}</p>
      <p className={`text-xs ${positive ? 'text-accent' : 'text-yellow-400'}`}>
        {change}
      </p>
    </Card>
  )
}

function DepartmentItem({ dept, total, placed, percentage }: any) {
  return (
    <div className="p-3 rounded-lg bg-card/50">
      <div className="flex justify-between mb-2">
        <span className="font-medium text-sm">{dept}</span>
        <Badge className="bg-accent/30 text-accent">{percentage}%</Badge>
      </div>
      <p className="text-xs text-foreground/60 mb-2">{placed} of {total} placed</p>
      <Progress value={percentage} className="h-2" />
    </div>
  )
}

function AtRiskItem({ name, cgpa, ready, recommendation }: any) {
  return (
    <div className="p-3 rounded-lg bg-card/50 border border-yellow-400/20">
      <div className="flex justify-between mb-2">
        <span className="font-medium text-sm">{name}</span>
        <Badge className="bg-yellow-400/20 text-yellow-400">{ready}%</Badge>
      </div>
      <p className="text-xs text-foreground/60">CGPA: {cgpa} • {recommendation}</p>
    </div>
  )
}

function CompanyCard({ company, offers, avgSalary, trend }: any) {
  return (
    <Card className="p-4 bg-card/50">
      <p className="font-medium mb-3">{company}</p>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-foreground/60">Offers</span>
          <span className="font-bold text-accent">{offers}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/60">Avg Salary</span>
          <span className="font-bold">{avgSalary}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-foreground/60">Trend</span>
          <span className={trend === '=0' ? 'text-foreground/60' : 'text-green-400'}>
            {trend} offers
          </span>
        </div>
      </div>
    </Card>
  )
}

function SkillTrendItem({ skill, trend, demand }: any) {
  return (
    <div className="p-3 rounded-lg bg-card/50 border border-border flex justify-between items-center">
      <div>
        <p className="font-medium text-sm">{skill}</p>
        <p className="text-xs text-foreground/60 mt-1">Trend: {trend}</p>
      </div>
      <Badge className={demand === 'Very High' ? 'bg-red-400/20 text-red-400' : 'bg-yellow-400/20 text-yellow-400'}>
        {demand}
      </Badge>
    </div>
  )
}

function AlertItem({ text }: any) {
  return (
    <div className="flex gap-2">
      <span className="text-yellow-400">⚠</span>
      <span>{text}</span>
    </div>
  )
}
