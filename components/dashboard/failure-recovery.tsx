'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { AlertCircle, CheckCircle, Target, Calendar } from 'lucide-react'

const recoveryPlan = [
  {
    week: '1-2',
    task: 'Master SQL Fundamentals',
    impact: '+8%',
    details: 'Learn JOINs, subqueries, aggregations, indexes',
    status: 'Pending',
    resources: ['LeetCode SQL 50', 'Udemy SQL Course', 'GeeksforGeeks SQL'],
  },
  {
    week: '3-5',
    task: 'Build Real Backend Project',
    impact: '+10%',
    details: 'Create an API with Node.js + PostgreSQL with authentication',
    status: 'Pending',
    resources: ['GitHub', 'Your Portfolio Site', 'Live Project'],
  },
  {
    week: '6-8',
    task: 'Complete Mock Interviews',
    impact: '+6%',
    details: 'Practice SQL queries, system design, behavioral questions',
    status: 'Pending',
    resources: ['InterviewBit', 'GeeksforGeeks', 'Mock Rounds'],
  },
  {
    week: '9-10',
    task: 'Revise Resume & Cover Letter',
    impact: '+4%',
    details: 'Highlight projects, skills, achievements with measurable results',
    status: 'Pending',
    resources: ['Resume Analyzer', 'ATS Checker', 'Portfolio'],
  },
]

const riskFactors = [
  { factor: 'Weak SQL', impact: '+18%', priority: 'Critical', difficulty: 'Medium' },
  { factor: 'No Internship Experience', impact: '+15%', priority: 'Critical', difficulty: 'Hard' },
  { factor: 'Poor Resume Keywords', impact: '+8%', priority: 'High', difficulty: 'Easy' },
  { factor: 'Limited Backend Knowledge', impact: '+12%', priority: 'High', difficulty: 'Hard' },
  { factor: 'No Certifications', impact: '+7%', priority: 'Medium', difficulty: 'Medium' },
]

export function FailureRecovery() {
  const [expandedWeek, setExpandedWeek] = useState<string | null>(null)
  const [completedTasks, setCompletedTasks] = useState<string[]>([])

  const toggleTask = (task: string) => {
    setCompletedTasks(prev =>
      prev.includes(task) ? prev.filter(t => t !== task) : [...prev, task]
    )
  }

  const completionRate = (completedTasks.length / recoveryPlan.length) * 100

  return (
    <div className="p-8 space-y-8">
      {/* Header with Alert */}
      <div className="space-y-4">
        <div className="flex items-start gap-4 bg-red-500/10 border border-red-500/30 rounded-lg p-4">
          <AlertCircle className="w-6 h-6 text-red-400 mt-0.5 flex-shrink-0" />
          <div>
            <h1 className="text-2xl font-bold text-foreground">High Rejection Risk Detected</h1>
            <p className="text-sm text-foreground/70 mt-1">
              Your current placement probability is 58%. We've identified key gaps preventing you from reaching 85%+ probability. Follow this recovery plan to succeed.
            </p>
          </div>
        </div>
      </div>

      {/* Risk Analysis */}
      <Card className="glass-effect border border-border/40 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Target className="w-5 h-5 text-accent" />
          Root Cause Analysis
        </h2>
        <div className="space-y-3">
          {riskFactors.map((factor, idx) => (
            <div key={idx} className="border border-border/40 rounded-lg p-4 flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-foreground">{factor.factor}</h3>
                  <Badge
                    className={`text-xs ${
                      factor.priority === 'Critical'
                        ? 'bg-red-500/20 border border-red-500/40 text-red-400'
                        : factor.priority === 'High'
                        ? 'bg-yellow-500/20 border border-yellow-500/40 text-yellow-400'
                        : 'bg-blue-500/20 border border-blue-500/40 text-blue-400'
                    }`}
                  >
                    {factor.priority}
                  </Badge>
                </div>
                <p className="text-xs text-foreground/70">Difficulty: {factor.difficulty}</p>
              </div>
              <div className="text-right">
                <p className="text-accent font-semibold">{factor.impact}</p>
                <p className="text-xs text-foreground/70">placement boost</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recovery Plan Progress */}
      <Card className="glass-effect border border-border/40 p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-2">Your Recovery Plan Progress</h2>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-foreground/70">10-Week Intensive Training</span>
            <span className="text-sm font-semibold text-accent">{completionRate.toFixed(0)}%</span>
          </div>
          <Progress value={completionRate} className="h-3" />
        </div>
      </Card>

      {/* Weekly Plan */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-foreground">Week-by-Week Action Plan</h2>
        {recoveryPlan.map((week, idx) => (
          <Card
            key={idx}
            className="glass-effect border border-border/40 p-0 overflow-hidden transition-all"
          >
            <button
              onClick={() => setExpandedWeek(expandedWeek === week.task ? null : week.task)}
              className="w-full p-4 flex items-center justify-between hover:bg-background/30 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <div className="text-left flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">Week {week.week}: {week.task}</h3>
                    <Badge className="bg-accent/20 border border-accent/40 text-accent text-xs">
                      {week.impact}
                    </Badge>
                  </div>
                  <p className="text-xs text-foreground/60">{week.details}</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  toggleTask(week.task)
                }}
                className="ml-4"
              >
                {completedTasks.includes(week.task) ? (
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-border/40" />
                )}
              </button>
            </button>

            {expandedWeek === week.task && (
              <div className="border-t border-border/40 p-4 bg-background/30 space-y-4">
                <div>
                  <h4 className="text-sm font-semibold text-foreground mb-2">Key Resources:</h4>
                  <div className="flex flex-wrap gap-2">
                    {week.resources.map((resource, ridx) => (
                      <Badge key={ridx} className="bg-primary/20 border border-primary/40 text-primary text-xs cursor-pointer hover:border-primary/80">
                        {resource}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-primary to-accent text-background hover:shadow-lg hover:shadow-accent/20">
                  Start This Week's Learning
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Success Projection */}
      <Card className="glass-effect border border-emerald-500/30 p-6 bg-gradient-to-r from-emerald-500/5 to-transparent space-y-4">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          Success Projection
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <p className="text-xs text-foreground/70">Current Placement Probability</p>
            <p className="text-3xl font-bold text-foreground">58%</p>
            <Badge className="bg-red-500/20 border border-red-500/40 text-red-400 text-xs">High Risk</Badge>
          </div>
          <div className="flex items-center justify-center">
            <div className="text-center">
              <p className="text-3xl font-bold text-accent">→</p>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs text-foreground/70">After 10-Week Plan</p>
            <p className="text-3xl font-bold text-foreground">88%</p>
            <Badge className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs">Ready to Place</Badge>
          </div>
        </div>
      </Card>

      {/* Additional Support */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="glass-effect border border-border/40 p-4">
          <h3 className="font-semibold text-foreground mb-3">AI Career Mentor</h3>
          <p className="text-sm text-foreground/70 mb-4">Chat with AI for personalized guidance on any part of this plan</p>
          <Button className="w-full bg-primary/20 border border-primary/40 text-primary hover:border-primary/80">
            Chat with Mentor
          </Button>
        </Card>

        <Card className="glass-effect border border-border/40 p-4">
          <h3 className="font-semibold text-foreground mb-3">Mock Interviews</h3>
          <p className="text-sm text-foreground/70 mb-4">Practice with AI-powered mock interviews tailored to your role</p>
          <Button className="w-full bg-accent/20 border border-accent/40 text-accent hover:border-accent/80">
            Start Mock Interview
          </Button>
        </Card>
      </div>

      {/* Disclaimer */}
      <Card className="glass-effect border border-border/40 p-4 bg-background/50">
        <p className="text-xs text-foreground/70">
          This recovery plan is AI-generated and personalized to your profile. Success depends on consistent effort and implementation. Track your progress and adjust based on your pace.
        </p>
      </Card>
    </div>
  )
}
